/**
 * Reabre cada fonte citada em src/data e confere se o `trecho` literal aparece no texto da página
 * (comparação normalizada: sem acentos, minúsculas, espaços colapsados, sem pontuação).
 * Uso: npx tsx scripts/verify-trechos.ts [arquivo-relativo-a-src/data ...]
 * Saída: qa/trechos.json e resumo no terminal. Não altera dados.
 */
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DATA = join(ROOT, 'src', 'data');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

function listar(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? listar(p) : n.endsWith('.json') ? [p] : [];
  });
}

export function normalizar(s: string): string {
  return s
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/&nbsp;|&#160;/g, ' ')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

// Entidades HTML nomeadas comuns em páginas em português.
const ENTIDADES: Record<string, string> = Object.fromEntries(
  [
    ...['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U'].flatMap((v) =>
      (['acute', 'grave', 'circ', 'uml', 'tilde'] as const).map((k) => [`${v}${k}`, `${v}${{ acute: '́', grave: '̀', circ: '̂', uml: '̈', tilde: '̃' }[k]}`.normalize('NFC')]),
    ),
    ['ccedil', 'ç'], ['Ccedil', 'Ç'], ['ntilde', 'ñ'], ['Ntilde', 'Ñ'], ['ordm', 'º'], ['ordf', 'ª'], ['deg', '°'],
    ['ldquo', '"'], ['rdquo', '"'], ['lsquo', "'"], ['rsquo', "'"], ['ndash', '-'], ['mdash', '-'], ['hellip', '...'],
    ['nbsp', ' '], ['amp', '&'], ['quot', '"'], ['apos', "'"], ['lt', '<'], ['gt', '>'], ['sect', '§'], ['euro', '€'],
  ].map(([k, v]) => [k, v]),
);

function textoDeHtml(html: string): string {
  return html
    .replace(/<script[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style[\s\S]*?<\/style>/gi, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&#(\d+);/g, (_m, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_m, n) => String.fromCharCode(parseInt(n, 16)))
    .replace(/&([a-zA-Z]+);/g, (m, nome: string) => ENTIDADES[nome] ?? ' ');
}

type Item = { arquivo: string; caminho: string; url: string; trecho: string };
const itens: Item[] = [];
const iOut = process.argv.indexOf('--out');
const SAIDA = iOut >= 0 ? process.argv[iOut + 1]! : 'qa/trechos.json';
const alvo = process.argv.slice(2).filter((a, i, arr) => a !== '--out' && arr[i - 1] !== '--out');
function coletar(v: unknown, arquivo: string, path: string) {
  if (Array.isArray(v)) v.forEach((x, i) => coletar(x, arquivo, `${path}[${i}]`));
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    if (typeof o.url === 'string' && typeof o.trecho === 'string') itens.push({ arquivo, caminho: path, url: o.url, trecho: o.trecho });
    for (const [k, x] of Object.entries(o)) coletar(x, arquivo, path ? `${path}.${k}` : k);
  }
}
for (const f of listar(DATA)) {
  const rel = relative(DATA, f).split(sep).join('/');
  if (rel.startsWith('series/')) continue;
  if (alvo.length && !alvo.includes(rel)) continue;
  coletar(JSON.parse(readFileSync(f, 'utf8')), rel, '');
}

const cache = new Map<string, Promise<{ ok: boolean; texto: string; status: string }>>();
function baixar(url: string) {
  if (!cache.has(url))
    cache.set(
      url,
      (async () => {
        try {
          const ctl = new AbortController();
          const t = setTimeout(() => ctl.abort(), 30000);
          const r = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'text/html,application/json,*/*', 'Accept-Language': 'pt-BR,pt;q=0.9' }, signal: ctl.signal, redirect: 'follow' });
          clearTimeout(t);
          const ct = r.headers.get('content-type') ?? '';
          if (!r.ok) return { ok: false, texto: '', status: `HTTP ${r.status}` };
          if (/pdf|zip|octet-stream/.test(ct) || /\.(pdf|zip)(\?|$)/i.test(url)) return { ok: false, texto: '', status: 'binario' };
          const buf = new Uint8Array(await r.arrayBuffer());
          const head = new TextDecoder('latin1').decode(buf.slice(0, 4096));
          const declarado = ct.match(/charset=([\w-]+)/i)?.[1] ?? head.match(/<meta[^>]+charset=["']?([\w-]+)/i)?.[1];
          let body: string;
          if (buf[0] === 0xff && buf[1] === 0xfe) body = new TextDecoder('utf-16le').decode(buf);
          else if (buf[0] === 0xfe && buf[1] === 0xff) body = new TextDecoder('utf-16be').decode(buf);
          else try {
            body = new TextDecoder(declarado && !/utf-?8/i.test(declarado) ? 'windows-1252' : 'utf-8', { fatal: true }).decode(buf);
          } catch {
            body = new TextDecoder('windows-1252').decode(buf);
          }
          return { ok: true, texto: normalizar(/json/.test(ct) ? body : textoDeHtml(body)), status: `HTTP ${r.status}` };
        } catch (e) {
          return { ok: false, texto: '', status: (e as Error).name === 'AbortError' ? 'timeout' : 'erro de rede' };
        }
      })(),
    );
  return cache.get(url)!;
}

async function pool<T, R>(xs: T[], n: number, fn: (x: T) => Promise<R>) {
  const out: R[] = new Array(xs.length);
  let i = 0;
  await Promise.all(Array.from({ length: n }, async () => { while (i < xs.length) { const k = i++; out[k] = await fn(xs[k]!); } }));
  return out;
}

const res = await pool(itens, 8, async (it) => {
  const p = await baixar(it.url);
  if (!p.ok) return { ...it, resultado: 'inacessivel' as const, status: p.status };
  // trecho pode ter elipses: confere cada pedaço com 25+ caracteres
  const partes = it.trecho.split(/\[\.\.\.\]|\(\.\.\.\)|…|\.\.\./).map(normalizar).filter((x) => x.length >= 25);
  const pedacos = partes.length ? partes : [normalizar(it.trecho)];
  const achou = pedacos.every((q) => p.texto.includes(q) || p.texto.includes(q.slice(0, 120)));
  return { ...it, resultado: achou ? ('ok' as const) : ('nao_encontrado' as const), status: p.status };
});

mkdirSync(join(ROOT, 'qa'), { recursive: true });
writeFileSync(join(ROOT, SAIDA), JSON.stringify(res, null, 2));
const porArq = new Map<string, { ok: number; nao: number; inac: number }>();
for (const r of res) {
  const c = porArq.get(r.arquivo) ?? { ok: 0, nao: 0, inac: 0 };
  if (r.resultado === 'ok') c.ok++;
  else if (r.resultado === 'nao_encontrado') c.nao++;
  else c.inac++;
  porArq.set(r.arquivo, c);
}
console.table(Object.fromEntries(porArq));
const nao = res.filter((r) => r.resultado === 'nao_encontrado');
console.log(`\n${res.length} fontes · ok ${res.filter((r) => r.resultado === 'ok').length} · não encontrado ${nao.length} · inacessível ${res.filter((r) => r.resultado === 'inacessivel').length}`);
