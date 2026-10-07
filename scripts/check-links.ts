/**
 * Testa todas as URLs citadas em src/data. Para as que falham, consulta snapshot no Wayback Machine.
 * Uso: npm run check:links [-- --sem-wayback]
 * Saída: qa/links.json (detalhe) e docs/LINKS.md (resumo). Sai com código 1 se < 95% ok ou arquivadas.
 */
import { readFileSync, readdirSync, statSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, sep } from 'node:path';

const ROOT = join(import.meta.dirname, '..');
const DATA = join(ROOT, 'src', 'data');
const semWayback = process.argv.includes('--sem-wayback');
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36';

function listar(dir: string): string[] {
  return readdirSync(dir).flatMap((n) => {
    const p = join(dir, n);
    return statSync(p).isDirectory() ? listar(p) : n.endsWith('.json') ? [p] : [];
  });
}

const usos = new Map<string, Set<string>>();
const arquivadas = new Map<string, string>();
function coletar(v: unknown, arquivo: string) {
  if (Array.isArray(v)) v.forEach((x) => coletar(x, arquivo));
  else if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>;
    for (const k of ['url', 'url_humana', 'url_pdf_tse', 'url_pagina_tse', 'url_origem', 'url_licenca']) {
      const u = o[k];
      if (typeof u === 'string' && /^https?:/.test(u)) {
        if (!usos.has(u)) usos.set(u, new Set());
        usos.get(u)!.add(arquivo);
        if (typeof o.arquivo_url === 'string') arquivadas.set(u, o.arquivo_url);
      }
    }
    Object.values(o).forEach((x) => coletar(x, arquivo));
  }
}
for (const f of listar(DATA)) coletar(JSON.parse(readFileSync(f, 'utf8')), relative(DATA, f).split(sep).join('/'));

interface Resultado { url: string; status: number | string; ok: boolean; wayback?: string; arquivos: string[] }

async function testar(url: string): Promise<{ status: number | string; ok: boolean }> {
  for (const method of ['HEAD', 'GET'] as const) {
    try {
      const ctl = new AbortController();
      const t = setTimeout(() => ctl.abort(), 25000);
      const r = await fetch(url, { method, redirect: 'follow', signal: ctl.signal, headers: { 'User-Agent': UA, Accept: 'text/html,application/json,*/*' } });
      clearTimeout(t);
      if (method === 'GET') r.body?.cancel().catch(() => {});
      if (r.ok) return { status: r.status, ok: true };
      if (method === 'GET' || ![403, 405, 400, 404, 501].includes(r.status)) return { status: r.status, ok: false };
    } catch (e) {
      if (method === 'GET') return { status: (e as Error).name === 'AbortError' ? 'timeout' : (e as Error).message.slice(0, 60), ok: false };
    }
  }
  return { status: 'erro', ok: false };
}

async function wayback(url: string): Promise<string | undefined> {
  if (arquivadas.has(url)) return arquivadas.get(url);
  try {
    const r = await fetch(`https://archive.org/wayback/available?url=${encodeURIComponent(url)}`, { headers: { 'User-Agent': UA } });
    if (!r.ok) return undefined;
    const j = (await r.json()) as { archived_snapshots?: { closest?: { available: boolean; url: string } } };
    const c = j.archived_snapshots?.closest;
    return c?.available ? c.url : undefined;
  } catch {
    return undefined;
  }
}

async function pool<T, R>(itens: T[], n: number, fn: (x: T) => Promise<R>): Promise<R[]> {
  const out: R[] = new Array(itens.length);
  let i = 0;
  await Promise.all(
    Array.from({ length: n }, async () => {
      while (i < itens.length) {
        const k = i++;
        out[k] = await fn(itens[k]!);
      }
    }),
  );
  return out;
}

const urls = [...usos.keys()];
console.log(`${urls.length} URLs distintas`);
const resultados: Resultado[] = await pool(urls, 10, async (url) => {
  const r = await testar(url);
  const res: Resultado = { url, ...r, arquivos: [...usos.get(url)!] };
  if (!r.ok && !semWayback) res.wayback = await wayback(url);
  process.stdout.write(r.ok ? '.' : res.wayback ? 'w' : 'x');
  return res;
});
console.log('');
const ok = resultados.filter((r) => r.ok).length;
const arq = resultados.filter((r) => !r.ok && r.wayback).length;
const falhas = resultados.filter((r) => !r.ok && !r.wayback);
const taxa = ((ok + arq) / resultados.length) * 100;
mkdirSync(join(ROOT, 'qa'), { recursive: true });
writeFileSync(join(ROOT, 'qa', 'links.json'), JSON.stringify(resultados, null, 2));
const md = [
  '# Verificação de links',
  '',
  `Executado em ${new Date().toISOString().slice(0, 16).replace('T', ' ')} UTC por \`npm run check:links\`.`,
  '',
  `| Resultado | Nº |`,
  `|---|---|`,
  `| URLs distintas | ${resultados.length} |`,
  `| Respondem com sucesso | ${ok} |`,
  `| Falham, mas têm cópia no Wayback | ${arq} |`,
  `| Falham sem cópia | ${falhas.length} |`,
  `| Taxa ok ou arquivada | ${taxa.toFixed(1)}% |`,
  '',
  'Observação: sites que bloqueiam acesso automatizado (HTTP 403) ou páginas do governo federal fora do ar no período eleitoral aparecem como falha mesmo funcionando em navegador.',
  '',
  '## Falhas sem cópia arquivada',
  '',
  ...falhas.map((f) => `- ${f.status} · ${f.url} · usada em ${f.arquivos.join(', ')}`),
  '',
  '## Falhas com cópia arquivada',
  '',
  ...resultados.filter((r) => !r.ok && r.wayback).map((f) => `- ${f.status} · ${f.url} → ${f.wayback}`),
];
writeFileSync(join(ROOT, 'docs', 'LINKS.md'), md.join('\n') + '\n', 'utf8');
console.log(`ok ${ok} · arquivadas ${arq} · falhas ${falhas.length} · taxa ${taxa.toFixed(1)}%`);
process.exit(taxa >= 95 ? 0 : 1);
