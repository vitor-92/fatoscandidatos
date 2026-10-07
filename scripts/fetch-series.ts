/**
 * Coleta séries de indicadores em APIs oficiais e grava src/data/series/<id>.json (formato SerieIndicador).
 * Idempotente. Uso: npm run fetch:series [-- id1 id2 ...]
 * Fontes: BCB SGS, Ipeadata (OData v4), IBGE SIDRA, Banco Mundial.
 */
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { SerieIndicador } from '../src/lib/schemas';
import { SPECS, type Ponto, type Spec, type Src } from './series-specs';

const OUT = join(import.meta.dirname, '..', 'src', 'data', 'series');
const HOJE = new Date().toISOString().slice(0, 10);
const MES_ATUAL = HOJE.slice(0, 7);
const ANO_ATUAL = Number(HOJE.slice(0, 4));

async function getJson(url: string, tentativas = 3): Promise<unknown> {
  let ultimo: unknown;
  for (let i = 0; i < tentativas; i++) {
    try {
      const r = await fetch(url, { headers: { 'User-Agent': 'fatoscandidatos/1.0 (+https://github.com/vitor-92/fatoscandidatos)', Accept: 'application/json' } });
      if (!r.ok) throw new Error(`HTTP ${r.status}`);
      return await r.json();
    } catch (e) {
      ultimo = e;
      await new Promise((res) => setTimeout(res, 1500 * (i + 1)));
    }
  }
  throw new Error(`falha ao buscar ${url}: ${(ultimo as Error)?.message}`);
}

function brDateToIso(d: string): string {
  const [dd, mm, aaaa] = d.split('/');
  return `${aaaa}-${mm}-${dd}`;
}

export function urlDe(src: Src): string {
  switch (src.kind) {
    case 'bcb':
      return `https://api.bcb.gov.br/dados/serie/bcdata.sgs.${src.code}/dados?formato=json&dataInicial=01/01/1994&dataFinal=31/12/${ANO_ATUAL}`;
    case 'ipea':
      return `http://www.ipeadata.gov.br/api/odata4/ValoresSerie(SERCODIGO='${src.code}')`;
    case 'sidra':
      return `https://apisidra.ibge.gov.br/values/${src.path}`;
    case 'wb':
      return `https://api.worldbank.org/v2/country/BR/indicator/${src.code}?format=json&per_page=200&date=1990:${ANO_ATUAL}`;
  }
}

/** Busca a série bruta normalizada em pontos com período "AAAA-MM-DD" (diária), "AAAA-MM", "AAAA-Tn" ou "AAAA". */
async function buscar(src: Src): Promise<Ponto[]> {
  const url = urlDe(src);
  if (src.kind === 'bcb') {
    const d = (await getJson(url)) as { data: string; valor: string }[];
    return d.map((x) => {
      const iso = brDateToIso(x.data);
      return { periodo: src.daily ? iso : iso.slice(0, 7), valor: x.valor === '' ? null : Number(x.valor) };
    });
  }
  if (src.kind === 'ipea') {
    const d = (await getJson(url)) as { value: { VALDATA: string; VALVALOR: number | null; NIVNOME?: string | null }[] };
    // Séries regionais trazem todos os níveis territoriais: manter só Brasil.
    const temBrasil = d.value.some((x) => x.NIVNOME === 'Brasil');
    const linhas = d.value.filter((x) => (temBrasil ? x.NIVNOME === 'Brasil' : !x.NIVNOME));
    return linhas.map((x) => {
      const iso = x.VALDATA.slice(0, 10);
      const per = src.freq === 'anual' ? iso.slice(0, 4) : src.freq === 'diaria' ? iso : iso.slice(0, 7);
      return { periodo: per, valor: x.VALVALOR };
    });
  }
  if (src.kind === 'sidra') {
    const d = (await getJson(url)) as Record<string, string>[];
    const header = d[0]!;
    const perKey = Object.keys(header).find((k) => /^D\dC$/.test(k) && /(Ano|Mês|Trimestre)/i.test(header[k]!))!;
    return d.slice(1).map((row) => {
      const code = row[perKey]!;
      let periodo = code;
      if (/^\d{6}$/.test(code)) {
        // AAAAMM (mensal) ou AAAA0T (trimestral)
        periodo = src.freq === 'trimestral' ? `${code.slice(0, 4)}-T${Number(code.slice(4))}` : `${code.slice(0, 4)}-${code.slice(4)}`;
      }
      const v = row.V;
      return { periodo, valor: v === undefined || v === '...' || v === '-' || v === 'X' || v === '..' ? null : Number(v) };
    });
  }
  const d = (await getJson(url)) as [unknown, { date: string; value: number | null }[] | null];
  return (d[1] ?? []).map((x) => ({ periodo: x.date, valor: x.value }));
}

function ordenar(p: Ponto[]) {
  return [...p].sort((a, b) => a.periodo.localeCompare(b.periodo));
}

async function coletar(spec: Spec, cache: Map<string, Ponto[]>): Promise<SerieIndicador> {
  const brutos: Ponto[][] = [];
  for (const s of spec.srcs) {
    const k = JSON.stringify(s);
    if (!cache.has(k)) cache.set(k, await buscar(s));
    brutos.push(
      cache.get(k)!.filter((p) => {
        if (p.valor === null || !Number.isFinite(p.valor)) return false;
        // descarta períodos futuros (algumas séries do BCB trazem vigência adiante)
        const ini = p.periodo.length >= 10 ? p.periodo.slice(0, 10) : p.periodo.length === 7 ? p.periodo : p.periodo;
        if (ini.length === 10) return ini <= HOJE;
        if (ini.length === 7 && !ini.includes('T')) return ini <= MES_ATUAL;
        return true;
      }),
    );
  }
  const dados = ordenar(await spec.transform(brutos, { cache, buscar })).filter((p) => Number(p.periodo.slice(0, 4)) >= 1994);
  const src0 = spec.srcs[0]!;
  const serie = {
    id: spec.id,
    nome: spec.nome,
    grupo: spec.grupo,
    unidade: spec.unidade,
    frequencia: 'anual' as const,
    agregacao_mandato: spec.agregacao_mandato ?? 'media',
    maior_melhor: spec.maior_melhor,
    casas_decimais: spec.casas ?? 1,
    fonte: {
      orgao: spec.orgao,
      url_api: urlDe(src0),
      serie_id: spec.serie_id,
      url_humana: spec.url_humana,
      coletado_em: HOJE,
    },
    dados: dados.map((p) => ({ periodo: p.periodo, valor: p.valor === null ? null : Number(p.valor.toFixed(4)) })),
    quebras: spec.quebras,
    observacoes: spec.observacoes,
  };
  return SerieIndicador.parse(serie);
}

async function main() {
  mkdirSync(OUT, { recursive: true });
  const filtro = process.argv.slice(2).filter((a) => !a.startsWith('-'));
  const cache = new Map<string, Ponto[]>();
  const falhas: string[] = [];
  for (const spec of SPECS) {
    if (filtro.length && !filtro.includes(spec.id)) continue;
    try {
      const s = await coletar(spec, cache);
      writeFileSync(join(OUT, `${s.id}.json`), JSON.stringify(s, null, 2) + '\n', 'utf8');
      const ult = s.dados.at(-1);
      console.log(`ok   ${s.id.padEnd(28)} ${s.dados[0]?.periodo}–${ult?.periodo} (${s.dados.length} pts) último=${ult?.valor}`);
    } catch (e) {
      falhas.push(spec.id);
      console.error(`FALHA ${spec.id}: ${(e as Error).message}`);
    }
  }
  if (falhas.length) {
    console.error(`\n${falhas.length} séries falharam: ${falhas.join(', ')}`);
    process.exitCode = 1;
  }
}

main();
