/**
 * Séries anuais sem API simples (trilha T6): lê os arquivos brutos baixados em
 * research/raw/series/ e regenera src/data/series/<id>.json (formato SerieIndicador).
 * Não acessa a rede: os brutos foram baixados em 2026-10-07 (URLs exatas em cada spec
 * e em research/T6-series.md). Uso: npx tsx scripts/series-manual.ts [id1 id2 ...]
 */
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { inflateRawSync } from 'node:zlib';
import { SerieIndicador } from '../src/lib/schemas';

const RAIZ = join(import.meta.dirname, '..');
const RAW = join(RAIZ, 'research', 'raw', 'series');
const OUT = join(RAIZ, 'src', 'data', 'series');
const COLETA = '2026-10-07';
const ANO_MIN = 1995;

type Ponto = { periodo: string; valor: number | null };

// ---------------------------------------------------------------------------
// Leitor mínimo de .xlsx (zip + XML), sem dependências externas.
// ---------------------------------------------------------------------------
type Celula = string | number | null;
type Linha = { _r: number } & Record<string, Celula>;

function unzip(buf: Buffer): Map<string, Buffer> {
  let eocd = buf.length - 22;
  while (eocd >= 0 && buf.readUInt32LE(eocd) !== 0x06054b50) eocd--;
  if (eocd < 0) throw new Error('zip inválido');
  const n = buf.readUInt16LE(eocd + 10);
  let p = buf.readUInt32LE(eocd + 16);
  const out = new Map<string, Buffer>();
  for (let i = 0; i < n; i++) {
    const metodo = buf.readUInt16LE(p + 10);
    const csize = buf.readUInt32LE(p + 20);
    const nl = buf.readUInt16LE(p + 28);
    const el = buf.readUInt16LE(p + 30);
    const cl = buf.readUInt16LE(p + 32);
    const off = buf.readUInt32LE(p + 42);
    const nome = buf.subarray(p + 46, p + 46 + nl).toString('utf8');
    const lnl = buf.readUInt16LE(off + 26);
    const lel = buf.readUInt16LE(off + 28);
    const dados = buf.subarray(off + 30 + lnl + lel, off + 30 + lnl + lel + csize);
    out.set(nome, metodo === 0 ? dados : inflateRawSync(dados));
    p += 46 + nl + el + cl;
  }
  return out;
}

const decXml = (s: string) =>
  s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');

function lerXlsx(arquivo: string, abas: string[]): Record<string, Linha[]> {
  const z = unzip(readFileSync(arquivo));
  const ss: string[] = [];
  const sst = z.get('xl/sharedStrings.xml')?.toString('utf8') ?? '';
  for (const m of sst.matchAll(/<si>([\s\S]*?)<\/si>/g)) {
    ss.push(decXml([...m[1]!.matchAll(/<t[^>]*>([\s\S]*?)<\/t>/g)].map((x) => x[1]).join('')));
  }
  const wb = z.get('xl/workbook.xml')!.toString('utf8');
  const rels = z.get('xl/_rels/workbook.xml.rels')!.toString('utf8');
  const res: Record<string, Linha[]> = {};
  for (const m of wb.matchAll(/<sheet [^>]*name="([^"]*)"[^>]*r:id="([^"]*)"/g)) {
    const nome = decXml(m[1]!);
    if (!abas.includes(nome)) continue;
    const alvo = new RegExp(`Id="${m[2]}"[^>]*Target="([^"]*)"|Target="([^"]*)"[^>]*Id="${m[2]}"`).exec(rels)!;
    const caminho = 'xl/' + (alvo[1] ?? alvo[2])!.replace(/^\/?xl\//, '');
    const xml = z.get(caminho)!.toString('utf8');
    const linhas: Linha[] = [];
    for (const r of xml.matchAll(/<row [^>]*>([\s\S]*?)<\/row>/g)) {
      const linha = { _r: 0 } as Linha;
      for (const c of r[1]!.matchAll(/<c r="([A-Z]+)(\d+)"([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)) {
        const tipo = /t="([^"]*)"/.exec(c[3]!)?.[1];
        const v = /<v>([\s\S]*?)<\/v>/.exec(c[4] ?? '')?.[1];
        const is = /<t[^>]*>([\s\S]*?)<\/t>/.exec(c[4] ?? '')?.[1];
        let val: Celula;
        if (v === undefined) val = is !== undefined ? decXml(is) : null;
        else if (tipo === 's') val = ss[Number(v)] ?? null;
        else if (tipo === 'str' || tipo === 'inlineStr') val = decXml(v);
        else val = Number(v);
        linha[c[1]!] = val;
        linha._r = Number(c[2]);
      }
      linhas.push(linha);
    }
    res[nome] = linhas;
  }
  for (const a of abas) if (!res[a]) throw new Error(`aba "${a}" não encontrada em ${arquivo}`);
  return res;
}

const raw = (f: string) => join(RAW, f);
const json = (f: string) => JSON.parse(readFileSync(raw(f), 'utf8'));
const num = (x: Celula | undefined): number | null => (typeof x === 'number' && Number.isFinite(x) ? x : null);

// ---------------------------------------------------------------------------
// Especificações
// ---------------------------------------------------------------------------
interface Spec {
  id: string;
  nome: string;
  grupo: 'A' | 'B' | 'C' | 'D';
  unidade: string;
  agregacao_mandato: 'media' | 'soma' | 'ultimo';
  maior_melhor: boolean | null;
  casas: number;
  orgao: string;
  url_api: string;
  serie_id: string;
  url_humana: string;
  quebras?: string[];
  observacoes?: string;
  ler: () => Ponto[];
}

/** PRODES: soma das áreas (km²) de todas as feições de um período. */
function somaPeriodo(p: { features: { loi: number; areas: { area: number }[] }[] }, loi?: number): number {
  let s = 0;
  for (const f of p.features) if (loi === undefined || f.loi === loi) for (const a of f.areas) s += a.area;
  return s;
}

type PeriodoProdes = {
  startDate: { year: number; month: number };
  endDate: { year: number; month: number };
  features: { loi: number; areas: { area: number }[] }[];
};

function idebAba(aba: string): () => Ponto[] {
  return () => {
    const s = lerXlsx(raw('ideb_brasil.xlsx'), [aba])[aba]!;
    const cab = s.find((r) => r.B === 'Rede');
    if (!cab) throw new Error('cabeçalho não encontrado');
    const cols = Object.entries(cab)
      .filter(([, v]) => typeof v === 'string' && /^IDEB\s/.test(v))
      .map(([c, v]) => ({ c, ano: Number(/(\d{4})/.exec(String(v))![1]) }));
    const total = s.find((r) => r.A === 'Brasil' && r.B === 'Total');
    if (!total) throw new Error('linha Brasil/Total não encontrada');
    return cols.map(({ c, ano }) => ({ periodo: String(ano), valor: num(total[c]) }));
  };
}

const IDEB_COMUM = {
  grupo: 'B' as const,
  unidade: 'índice (0 a 10)',
  agregacao_mandato: 'media' as const,
  maior_melhor: true,
  casas: 1,
  orgao: 'Inep/MEC',
  url_api: 'https://download.inep.gov.br/ideb/resultados/divulgacao_brasil_ideb_2025.zip',
  url_humana: 'https://www.gov.br/inep/pt-br/areas-de-atuacao/pesquisas-estatisticas-e-indicadores/ideb/resultados',
  quebras: [
    'IDEB é bienal (anos ímpares, 2005–2025); anos pares não têm dado.',
    'Ideb 2021 afetado pela pandemia de Covid-19 (taxas de aprovação e participação no Saeb atípicas); o Inep recomenda cautela — ver nota informativa do Ideb 2021.',
  ],
  observacoes:
    'Valor observado, Brasil, rede Total (pública + privada), da planilha divulgacao_brasil_ideb_2025.xlsx (dentro do .zip). Os resultados de 2025 foram os mais recentes disponíveis em 2026-10-07. IDEB = nota padronizada do Saeb × indicador de rendimento (aprovação).',
};

function fbspAnuario(arquivo: string, aba: string) {
  return lerXlsx(raw(arquivo), [aba])[aba]!;
}

const SPECS: Spec[] = [
  {
    id: 'prodes_amazonia',
    nome: 'Taxa anual de desmatamento na Amazônia Legal (PRODES)',
    grupo: 'C',
    unidade: 'km² por ano',
    agregacao_mandato: 'media',
    maior_melhor: false,
    casas: 0,
    orgao: 'INPE — PRODES (TerraBrasilis)',
    url_api: 'https://terrabrasilis.dpi.inpe.br/app/prodes/dashboard/deforestation/files/rates2025.json',
    serie_id: 'PRODES Amazônia Legal — taxas anuais (rates2025.json, soma das 9 UFs)',
    url_humana: 'https://terrabrasilis.dpi.inpe.br/app/dashboard/deforestation/biomes/legal_amazon/rates',
    observacoes:
      'Ano PRODES: o valor rotulado AAAA corresponde ao período de 1º de agosto de AAAA−1 a 31 de julho de AAAA (ex.: 2003 = ago/2002–jul/2003), portanto cerca de 5 meses de cada ano-PRODES caem no ano civil anterior. Taxa = soma das taxas por UF publicadas no arquivo do painel TerraBrasilis (última atualização do painel: 2026-08-07). O INPE divulga uma taxa estimada no fim de cada ano e a consolida no ano seguinte; o valor de 2025 é o constante no arquivo em 2026-10-07. A taxa de 2026 (ago/2025–jul/2026) ainda não havia sido publicada.',
    ler: () => {
      const j = json('prodes_amazonia.json') as { periods: PeriodoProdes[] };
      return j.periods.map((p) => ({ periodo: String(p.endDate.year), valor: Math.round(somaPeriodo(p)) }));
    },
  },
  {
    id: 'prodes_cerrado',
    nome: 'Desmatamento anual no Cerrado (PRODES Cerrado)',
    grupo: 'C',
    unidade: 'km² por ano',
    agregacao_mandato: 'media',
    maior_melhor: false,
    casas: 0,
    orgao: 'INPE — PRODES Cerrado (TerraBrasilis)',
    url_api: 'https://terrabrasilis.dpi.inpe.br/app/prodes/dashboard/deforestation/files/data/prodes_cerrado.json',
    serie_id: 'PRODES Cerrado — incrementos de desmatamento por período (data/prodes_cerrado.json, soma por UF)',
    url_humana: 'https://terrabrasilis.dpi.inpe.br/app/dashboard/deforestation/biomes/cerrado/increments',
    quebras: [
      'Até 2012 o PRODES Cerrado é bienal (ago/2000–jul/2002, …, ago/2010–jul/2012). Para obter série anual, o incremento de cada biênio foi dividido por 2 e atribuído aos dois anos do biênio (ex.: ago/2000–jul/2002 → 2001 e 2002). Os valores de 2001–2012 são, portanto, médias anuais do biênio, não medições anuais. A partir de 2013 o mapeamento é anual.',
    ],
    observacoes:
      'Ano PRODES: o valor rotulado AAAA cobre 1º de agosto de AAAA−1 a 31 de julho de AAAA. Série começa em 2001 (o primeiro mapeamento acumula o desmatamento até jul/2000 e não é taxa anual). Valores = soma dos incrementos por UF (recorte "uf") no arquivo de dados do painel TerraBrasilis.',
    ler: () => {
      const j = json('prodes_cerrado.json') as { periods: PeriodoProdes[] };
      const out: Ponto[] = [];
      for (const p of j.periods) {
        const ini = p.startDate.year;
        const fim = p.endDate.year;
        if (ini < 2000) continue; // estoque acumulado até 2000
        const anos = fim - ini; // 1 = anual, 2 = bienal
        const total = somaPeriodo(p, 1);
        for (let a = ini + 1; a <= fim; a++) out.push({ periodo: String(a), valor: Math.round(total / anos) });
      }
      return out;
    },
  },
  {
    id: 'queimadas_focos',
    nome: 'Focos de calor (queimadas) detectados no Brasil',
    grupo: 'C',
    unidade: 'número de focos ativos por ano (satélite de referência)',
    agregacao_mandato: 'media',
    maior_melhor: false,
    casas: 0,
    orgao: 'INPE — Programa Queimadas',
    url_api: 'https://data.inpe.br/queimadas/estatisticas/media/estatistica/paises/brasil.json',
    serie_id: 'BDQueimadas — estatísticas por país, Brasil, satélite de referência (historico_mensal somado por ano)',
    url_humana: 'https://data.inpe.br/queimadas/estatisticas/?tipo=paises&item=brasil',
    observacoes:
      'Total anual de focos ativos detectados pelo satélite de referência do INPE (série usada nas estatísticas oficiais do Programa Queimadas). Soma dos 12 meses de todos os estados/biomas no arquivo brasil.json (snapshot 2026-10-06). 1998 excluído por estar incompleto (dados só a partir de junho/1998); 2026 excluído por ser ano em curso. Focos de calor não equivalem a área queimada: um incêndio pode gerar vários focos e queimadas pequenas ou sob nuvens podem não ser detectadas.',
    ler: () => {
      const j = json('queimadas_focos.json') as {
        meta: { ano_corrente: number };
        historico_mensal: { ano: number; meses: Record<string, number | null> }[];
      };
      const tot = new Map<number, number>();
      for (const r of j.historico_mensal) {
        let s = 0;
        for (const v of Object.values(r.meses)) if (v !== null) s += v;
        tot.set(r.ano, (tot.get(r.ano) ?? 0) + s);
      }
      return [...tot]
        .filter(([a]) => a > 1998 && a < j.meta.ano_corrente)
        .map(([a, v]) => ({ periodo: String(a), valor: v }));
    },
  },
  {
    id: 'emissoes_gee',
    nome: 'Emissões brutas de gases de efeito estufa do Brasil',
    grupo: 'C',
    unidade: 'milhões de t CO2e (GWP-AR5)',
    agregacao_mandato: 'media',
    maior_melhor: false,
    casas: 0,
    orgao: 'SEEG — Observatório do Clima',
    url_api: 'https://api.plataforma.seeg.eco.br/graphql',
    serie_id:
      'SEEG coleção 13.0 — emissionsSummary(emissionTypeId: [1] "Emissão", gasId: [8] "CO2e (t) GWP-AR5", grouping: Sector, ranking: Country); soma dos 5 setores',
    url_humana: 'https://plataforma.seeg.eco.br/',
    quebras: [
      'Cada coleção do SEEG recalcula toda a série histórica; valores podem diferir de coleções anteriores (ex.: coleção 12).',
    ],
    observacoes:
      'Emissões brutas = tipo de emissão "Emissão" (exclui remoções, emissões/remoções "NCI" e bunker), somadas nos setores Agropecuária, Energia, Mudança de Uso da Terra e Floresta, Processos Industriais e Resíduos. Consulta GraphQL (POST) gravada em research/raw/series/emissoes_gee.query.json; resposta em emissoes_gee.json. Coleção 13.0 cobre 1990–2024.',
    ler: () => {
      const j = json('emissoes_gee.json') as {
        data: { emissionsSummary: { data: { name: string; data: { year: number; value: number }[] }[] } };
      };
      const tot = new Map<number, number>();
      for (const s of j.data.emissionsSummary.data) for (const d of s.data) tot.set(d.year, (tot.get(d.year) ?? 0) + d.value);
      return [...tot].map(([a, v]) => ({ periodo: String(a), valor: Math.round((v / 1e6) * 10) / 10 }));
    },
  },
  {
    ...IDEB_COMUM,
    id: 'ideb_anos_iniciais',
    nome: 'IDEB — anos iniciais do ensino fundamental (Brasil, rede total)',
    serie_id: 'Inep — divulgacao_brasil_ideb_2025.xlsx, aba "Brasil (Anos Iniciais)", linha Brasil/Total, VL_OBSERVADO',
    ler: idebAba('Brasil (Anos Iniciais)'),
  },
  {
    ...IDEB_COMUM,
    id: 'ideb_anos_finais',
    nome: 'IDEB — anos finais do ensino fundamental (Brasil, rede total)',
    serie_id: 'Inep — divulgacao_brasil_ideb_2025.xlsx, aba "Brasil (Anos Finais)", linha Brasil/Total, VL_OBSERVADO',
    ler: idebAba('Brasil (Anos Finais)'),
  },
  {
    ...IDEB_COMUM,
    id: 'ideb_ensino_medio',
    nome: 'IDEB — ensino médio (Brasil, rede total)',
    serie_id: 'Inep — divulgacao_brasil_ideb_2025.xlsx, aba "Brasil (EM)", linha Brasil/Total, VL_OBSERVADO',
    ler: idebAba('Brasil (EM)'),
  },
  {
    id: 'cobertura_vacinal',
    nome: 'Cobertura vacinal contra poliomielite em menores de 1 ano',
    grupo: 'B',
    unidade: '% da população-alvo',
    agregacao_mandato: 'media',
    maior_melhor: true,
    casas: 1,
    orgao: 'Ministério da Saúde — SI-PNI (DataSUS/TabNet)',
    url_api: 'http://tabnet.datasus.gov.br/cgi/webtabx.exe?bd_pni/cpnibr.def',
    serie_id: 'TabNet "Imunizações - Cobertura - Brasil" (bd_pni/cpnibr.def), Linha=Ano, Incremento=Poliomielite (CO_IMUNO 074), todos os anos e UFs',
    url_humana: 'http://tabnet.datasus.gov.br/cgi/dhdat.exe?bd_pni/cpnibr.def',
    quebras: [
      'A base do TabNet cobre 1994–2022 (última atualização: maio/2023). Os dados a partir de 2023 estão apenas nos painéis de cobertura vacinal do Ministério da Saúde, com outra base de cálculo (SI-PNI novo/RNDS), e não foram incluídos aqui.',
      'Em 2016 o esquema da poliomielite passou a usar a vacina inativada (VIP) nas doses do 1º ano; o indicador continua sendo a cobertura da vacinação contra pólio em menores de 1 ano.',
    ],
    observacoes:
      'Escolha da vacina: poliomielite em menores de 1 ano é o imunobiológico com série contínua desde 1994 no TabNet e meta nacional estável (95%); a tríplice viral só tem série coerente a partir de 2000 e a DTP foi substituída pela tetravalente/pentavalente (2002–2003 sem dado comparável). Cobertura = doses aplicadas ÷ população-alvo × 100; pode passar de 100% por erro de denominador (estimativas populacionais) ou vacinação de residentes de outras áreas. Consulta POST gravada em research/raw/series/cobertura_vacinal.post.txt; resposta HTML em cobertura_vacinal.html.',
    ler: () => {
      const h = readFileSync(raw('cobertura_vacinal.html'), 'latin1');
      return [...h.matchAll(/\["(\d{4})" ,\{v: ([0-9.]+)/g)].map((m) => ({ periodo: m[1]!, valor: Number(m[2]) }));
    },
  },
  {
    id: 'mortes_intervencao_policial',
    nome: 'Mortes decorrentes de intervenções policiais',
    grupo: 'D',
    unidade: 'número de vítimas por ano',
    agregacao_mandato: 'media',
    maior_melhor: false,
    casas: 0,
    orgao: 'Fórum Brasileiro de Segurança Pública — Anuário Brasileiro de Segurança Pública',
    url_api: 'https://forumseguranca.org.br/wp-content/uploads/2026/07/anuario-2026.xlsx',
    serie_id: '20º Anuário (2026), planilha, aba "P03" (Painel 03 — Letalidade policial), série 2016–2025; 2014–2015 do 19º Anuário (2025), aba "P03", linha MDIP',
    url_humana: 'https://forumseguranca.org.br/publicacoes/anuario-brasileiro-de-seguranca-publica/',
    quebras: [
      '2014–2015 vêm do 19º Anuário (2025, https://forumseguranca.org.br/wp-content/uploads/2025/09/anuario-2025.xlsx); 2016–2025 do 20º Anuário (2026). O FBSP revisa anos anteriores a cada edição (ex.: 2016 = 4.252 na edição 2025 e 4.240 na edição 2026; 2024 = 6.243 e 6.237).',
    ],
    observacoes:
      'Inclui mortes por intervenção de policiais civis e militares, em serviço e fora de serviço (Tabela 08 do 20º Anuário detalha 2024–2025). 2013 não incluído: não consta nas planilhas das duas últimas edições.',
    ler: () => {
      const p26 = fbspAnuario('fbsp_anuario_2026.xlsx', 'P03');
      const out = new Map<number, number>();
      for (const r of p26) if (r._r >= 5 && r._r <= 20 && typeof r.B === 'number' && r.B > 2000 && typeof r.C === 'number') out.set(r.B, r.C);
      const p25 = fbspAnuario('fbsp_anuario_2025.xlsx', 'P03');
      const cab = p25.find((r) => r.M === 2014);
      const mdip = p25.find((r) => r.L === 'MDIP');
      if (!cab || !mdip) throw new Error('bloco MDIP não encontrado no Anuário 2025');
      for (const [c, v] of Object.entries(cab)) {
        if (c === '_r' || typeof v !== 'number' || out.has(v)) continue;
        const val = num(mdip[c]);
        if (val !== null) out.set(v, val);
      }
      return [...out].map(([a, v]) => ({ periodo: String(a), valor: v }));
    },
  },
  {
    id: 'populacao_carceraria',
    nome: 'População prisional (sistema penitenciário + custódia das polícias)',
    grupo: 'D',
    unidade: 'mil pessoas',
    agregacao_mandato: 'ultimo',
    maior_melhor: null,
    casas: 1,
    orgao: 'MJSP/Senappen — SISDEPEN, compilado pelo Fórum Brasileiro de Segurança Pública',
    url_api: 'https://forumseguranca.org.br/wp-content/uploads/2026/07/anuario-2026.xlsx',
    serie_id: '20º Anuário Brasileiro de Segurança Pública (2026), Tabela 75 "Evolução da população prisional, Brasil 2000-2025", linha "Total de pessoas encarceradas"',
    url_humana: 'https://forumseguranca.org.br/publicacoes/anuario-brasileiro-de-seguranca-publica/',
    quebras: [
      'Até 2019 uma parcela relevante dos presos estava em carceragens de delegacias ("sob custódia das polícias"); a partir daí quase todos estão no sistema penitenciário. O total soma as duas parcelas.',
    ],
    observacoes:
      'Fonte primária citada pelo FBSP: MJSP/SISDEPEN (antigo Infopen). Estoque de pessoas presas em cada ano (por isso agregação por mandato = último ano). Inclui presos nos sistemas penitenciários estaduais e federal e presos sob custódia das polícias.',
    ler: () => {
      const t = fbspAnuario('fbsp_anuario_2026.xlsx', 'T75');
      const cab = t.find((r) => r.B === 2000);
      const tot = t.find((r) => typeof r.A === 'string' && r.A.startsWith('Total de pessoas encarceradas'));
      if (!cab || !tot) throw new Error('Tabela 75 com formato inesperado');
      const out: Ponto[] = [];
      for (const [c, v] of Object.entries(cab)) {
        if (c === '_r' || typeof v !== 'number') continue;
        const val = num(tot[c]);
        out.push({ periodo: String(v), valor: val === null ? null : Math.round(val / 100) / 10 });
      }
      return out;
    },
  },
  {
    id: 'ipc_transparencia',
    nome: 'Índice de Percepção da Corrupção (Brasil)',
    grupo: 'D',
    unidade: 'pontos (0 = muito corrupto, 100 = muito íntegro)',
    agregacao_mandato: 'media',
    maior_melhor: true,
    casas: 0,
    orgao: 'Transparência Internacional',
    url_api: 'https://images.transparencycdn.org/images/CPI2025_Results.xlsx',
    serie_id: 'CPI2025_Results.xlsx, aba "CPI Timeseries 2012 - 2025", linha Brazil, colunas "CPI score AAAA"',
    url_humana: 'https://www.transparency.org/en/cpi/2025',
    quebras: [
      'Antes de 2012 o IPC usava escala 0–10 e metodologia não comparável; a própria Transparência Internacional só considera comparáveis os escores a partir de 2012. Os anos 1995–2011 não foram incluídos (não convertidos).',
    ],
    observacoes:
      'O IPC de um ano é publicado no início do ano seguinte (ex.: IPC 2025 divulgado em fev/2026) e agrega avaliações de especialistas e executivos de várias fontes (8 fontes para o Brasil em 2025); reflete percepção, não medição direta de corrupção. Mudanças de 1–3 pontos podem não ser estatisticamente significativas (erro-padrão na planilha).',
    ler: () => {
      const aba = 'CPI Timeseries 2012 - 2025';
      const s = lerXlsx(raw('ipc_transparencia.xlsx'), [aba])[aba]!;
      const cab = s.find((r) => r.A === 'Country / Territory');
      const br = s.find((r) => r.A === 'Brazil');
      if (!cab || !br) throw new Error('linha Brazil não encontrada');
      return Object.entries(cab)
        .filter(([, v]) => typeof v === 'string' && /^CPI score \d{4}$/i.test(v))
        .map(([c, v]) => ({ periodo: String(v).slice(-4), valor: num(br[c]) }));
    },
  },
  {
    id: 'idh',
    nome: 'Índice de Desenvolvimento Humano (IDH) do Brasil',
    grupo: 'B',
    unidade: 'índice (0 a 1)',
    agregacao_mandato: 'media',
    maior_melhor: true,
    casas: 3,
    orgao: 'PNUD — Human Development Report Office',
    url_api: 'https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_complete_time_series.csv',
    serie_id: 'HDR 2025 — Composite indices complete time series, iso3 = BRA, colunas hdi_AAAA',
    url_humana: 'https://hdr.undp.org/data-center/documentation-and-downloads',
    quebras: [
      'Cada Relatório de Desenvolvimento Humano recalcula toda a série com dados e métodos atualizados; os valores não são comparáveis com os publicados em relatórios anteriores.',
    ],
    observacoes:
      'Série do Relatório de Desenvolvimento Humano 2025 (dados até 2023), a mais recente disponível em 2026-10-07. O IDH combina expectativa de vida, escolaridade (anos esperados e médios) e renda nacional bruta per capita (PPC).',
    ler: () => {
      const linhas = readFileSync(raw('idh.csv'), 'latin1').split(/\r?\n/);
      const cab = linhas[0]!.split(',');
      const br = linhas.find((l) => l.startsWith('BRA,'))!.split(',');
      return cab
        .map((c, i) => ({ c, i }))
        .filter(({ c }) => /^hdi_\d{4}$/.test(c))
        .map(({ c, i }) => ({ periodo: c.slice(4), valor: br[i] === '' || br[i] === undefined ? null : Number(br[i]) }));
    },
  },
  {
    id: 'homicidios',
    nome: 'Taxa de homicídios por 100 mil habitantes',
    grupo: 'D',
    unidade: 'homicídios por 100 mil habitantes',
    agregacao_mandato: 'media',
    maior_melhor: false,
    casas: 1,
    orgao: 'Ipea — Atlas da Violência (a partir do SIM/Ministério da Saúde)',
    url_api: 'http://www.ipeadata.gov.br/ExibeSerieR.aspx?stub=1&serid=1611149422&MINDATA=1979&MAXDATA=2025&TNIVID=0&TPAID=1&module=R',
    serie_id: 'Ipeadata AVIOL12_THOMIC — Taxa de homicídios (100.000 habitantes), nível Brasil',
    url_humana: "http://www.ipeadata.gov.br/api/odata4/Metadados('AVIOL12_THOMIC')",
    quebras: [
      'Mudança de classificação de causas de morte de CID-9 para CID-10 em 1996.',
      'Os valores de 2016 em diante vêm publicados com uma casa decimal; os anteriores, com duas.',
    ],
    observacoes:
      'Óbitos por homicídio registrados no SIM/Ministério da Saúde (critério: residência), por 100 mil habitantes, com população das tabelas 6407 e 6706 do IBGE, segundo os metadados; série do Atlas da Violência no Ipeadata, atualizada em 08/07/2026, cobrindo 1980–2024. O endpoint OData (ValoresSerie) não respondeu em 15 min; usou-se a visualização oficial do Ipeadata filtrada para o nível Brasil (HTML gravado em research/raw/series/homicidios.html). Atenção: o campo de comentário dos metadados do Ipeadata para esta série reproduz por engano códigos CID de suicídio (X60–X84); o nome e os valores correspondem à taxa de homicídios. Diferente da série de MVI do FBSP (registros policiais).',
    ler: () => {
      const h = readFileSync(raw('homicidios.html'), 'utf8');
      const txt = h.replace(/<[^>]*>/g, ' ').replace(/&nbsp;/g, ' ').replace(/\s+/g, ' ');
      const m = /Sigla Brasil ((?:\d{4} )+)BR Brasil ((?:[\d.]+,\d+ ?)+)/.exec(txt);
      if (!m) throw new Error('tabela não encontrada no HTML do Ipeadata');
      const anos = m[1]!.trim().split(' ');
      const vals = m[2]!.trim().split(' ').map((v) => Number(v.replace(/\./g, '').replace(',', '.')));
      if (anos.length !== vals.length) throw new Error(`anos (${anos.length}) ≠ valores (${vals.length})`);
      return anos.map((a, i) => ({ periodo: a, valor: vals[i]! }));
    },
  },
];

function main() {
  const filtro = process.argv.slice(2).filter((a) => !a.startsWith('-'));
  let falhas = 0;
  for (const s of SPECS) {
    if (filtro.length && !filtro.includes(s.id)) continue;
    try {
      const dados = s
        .ler()
        .filter((p) => Number(p.periodo) >= ANO_MIN)
        .sort((a, b) => a.periodo.localeCompare(b.periodo));
      const serie = SerieIndicador.parse({
        id: s.id,
        nome: s.nome,
        grupo: s.grupo,
        unidade: s.unidade,
        frequencia: 'anual',
        agregacao_mandato: s.agregacao_mandato,
        maior_melhor: s.maior_melhor,
        casas_decimais: s.casas,
        fonte: { orgao: s.orgao, url_api: s.url_api, serie_id: s.serie_id, url_humana: s.url_humana, coletado_em: COLETA },
        dados: dados.map((p) => ({ periodo: p.periodo, valor: p.valor === null ? null : Number(p.valor.toFixed(4)) })),
        quebras: s.quebras,
        observacoes: s.observacoes,
      });
      writeFileSync(join(OUT, `${s.id}.json`), JSON.stringify(serie, null, 2) + '\n', 'utf8');
      const ult = serie.dados.at(-1);
      console.log(`ok   ${s.id.padEnd(28)} ${serie.dados[0]?.periodo}–${ult?.periodo} (${serie.dados.length} pts) último=${ult?.valor}`);
    } catch (e) {
      falhas++;
      console.error(`FALHA ${s.id}: ${(e as Error).message}`);
    }
  }
  if (falhas) process.exit(1);
}

main();
