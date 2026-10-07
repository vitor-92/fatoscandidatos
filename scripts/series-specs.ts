/**
 * Especificação declarativa das séries coletadas por scripts/fetch-series.ts.
 * Cada série: fonte(s), transformação para série anual e metadados.
 * Códigos conferidos nos metadados das próprias APIs em 2026-10-07 (ver research/T5-series.md).
 */
export type Ponto = { periodo: string; valor: number | null };

export type Src =
  | { kind: 'bcb'; code: number; daily?: boolean }
  | { kind: 'ipea'; code: string; freq: 'diaria' | 'mensal' | 'trimestral' | 'anual' }
  | { kind: 'sidra'; path: string; freq: 'mensal' | 'trimestral' | 'anual' }
  | { kind: 'wb'; code: string };

export interface Ctx {
  cache: Map<string, Ponto[]>;
  buscar: (s: Src) => Promise<Ponto[]>;
}

export interface Spec {
  id: string;
  nome: string;
  grupo: 'A' | 'B' | 'C' | 'D';
  unidade: string;
  orgao: string;
  serie_id: string;
  url_humana: string;
  srcs: Src[];
  transform: (brutos: Ponto[][], ctx: Ctx) => Ponto[] | Promise<Ponto[]>;
  agregacao_mandato?: 'media' | 'soma' | 'ultimo';
  maior_melhor: boolean | null;
  casas?: number;
  quebras?: string[];
  observacoes?: string;
}

const ano = (p: string) => Number(p.slice(0, 4));

function porAno(p: Ponto[]): Map<number, Ponto[]> {
  const m = new Map<number, Ponto[]>();
  for (const x of p) {
    if (x.valor === null) continue;
    const a = ano(x.periodo);
    const arr = m.get(a) ?? [];
    arr.push(x);
    m.set(a, arr);
  }
  return m;
}

/** Média anual; inclui ano corrente incompleto (média dos meses disponíveis). */
export function mediaAnual(p: Ponto[]): Ponto[] {
  return [...porAno(p)].map(([a, xs]) => ({ periodo: String(a), valor: xs.reduce((s, x) => s + x.valor!, 0) / xs.length }));
}

/** Soma anual de série mensal; descarta anos com menos de 12 meses. */
export function somaAnual(p: Ponto[], escala = 1): Ponto[] {
  return [...porAno(p)]
    .filter(([, xs]) => xs.length >= 12)
    .map(([a, xs]) => ({ periodo: String(a), valor: xs.reduce((s, x) => s + x.valor!, 0) * escala }));
}

/** Último valor de cada ano (estoque no fim do ano; no ano corrente, último disponível). */
export function ultimoAnual(p: Ponto[], escala = 1): Ponto[] {
  return [...porAno(p)].map(([a, xs]) => {
    const ord = [...xs].sort((u, v) => u.periodo.localeCompare(v.periodo));
    return { periodo: String(a), valor: ord[ord.length - 1]!.valor! * escala };
  });
}

/** Valor do 4º trimestre de cada ano (para taxas acumuladas em 4 trimestres). */
export function quartoTrimestre(p: Ponto[]): Ponto[] {
  return p.filter((x) => x.periodo.endsWith('-T4')).map((x) => ({ periodo: x.periodo.slice(0, 4), valor: x.valor }));
}

/** Inflação dezembro/dezembro a partir de número-índice mensal; só anos completos. */
export function dezDez(indice: Ponto[]): Ponto[] {
  const dez = new Map(indice.filter((x) => x.periodo.endsWith('-12') && x.valor !== null).map((x) => [ano(x.periodo), x.valor!]));
  const out: Ponto[] = [];
  for (const [a, v] of dez) {
    const ant = dez.get(a - 1);
    if (ant) out.push({ periodo: String(a), valor: (v / ant - 1) * 100 });
  }
  return out;
}

const IPCA_INDICE: Src = { kind: 'sidra', path: 't/1737/n1/all/v/2266/p/all', freq: 'mensal' };

async function ipcaIndice(ctx: Ctx): Promise<Ponto[]> {
  const k = JSON.stringify(IPCA_INDICE);
  if (!ctx.cache.has(k)) ctx.cache.set(k, await ctx.buscar(IPCA_INDICE));
  return ctx.cache.get(k)!.filter((p) => p.valor !== null);
}

/** Deflaciona valores anuais (fim de ano) para reais do último mês do IPCA. */
async function deflacionarFimDeAno(anual: Ponto[], ctx: Ctx): Promise<{ pontos: Ponto[]; ref: string }> {
  const idx = await ipcaIndice(ctx);
  const ultimo = idx[idx.length - 1]!;
  const porAnoUltimo = new Map<number, number>();
  for (const p of idx) porAnoUltimo.set(ano(p.periodo), p.valor!); // sobrescreve até o último mês do ano
  return {
    pontos: anual.map((p) => {
      const i = porAnoUltimo.get(ano(p.periodo));
      return { periodo: p.periodo, valor: p.valor === null || !i ? null : (p.valor * ultimo.valor!) / i };
    }),
    ref: ultimo.periodo,
  };
}

const ipeaMeta = (code: string) => `http://www.ipeadata.gov.br/api/odata4/Metadados('${code}')`;
const sidraHumana = (t: number) => `https://sidra.ibge.gov.br/tabela/${t}`;
const wbHumana = (c: string) => `https://data.worldbank.org/indicator/${c}?locations=BR`;
const bcbHumana = (c: number) =>
  `https://www3.bcb.gov.br/sgspub/consultarvalores/consultarValoresSeries.do?method=consultarValores&optSelecionaSerie=${c}`;

export const SPECS: Spec[] = [
  // ───────────── Grupo A — Economia ─────────────
  {
    id: 'pib_crescimento',
    nome: 'PIB — crescimento real anual',
    grupo: 'A',
    unidade: '% ao ano',
    orgao: 'IBGE — Contas Nacionais Trimestrais',
    serie_id: 'SIDRA 5932, variável 6562 (taxa acumulada em 4 trimestres), PIB a preços de mercado',
    url_humana: sidraHumana(5932),
    srcs: [{ kind: 'sidra', path: 't/5932/n1/all/v/6562/p/all/c11255/90707', freq: 'trimestral' }],
    transform: ([p]) => quartoTrimestre(p!),
    maior_melhor: true,
    observacoes: 'Valor anual = taxa acumulada em quatro trimestres no 4º trimestre. Ano corrente omitido até a divulgação do 4º trimestre.',
  },
  {
    id: 'pib_per_capita',
    nome: 'PIB per capita (US$ constantes de 2015)',
    grupo: 'A',
    unidade: 'US$ de 2015',
    orgao: 'Banco Mundial — World Development Indicators',
    serie_id: 'NY.GDP.PCAP.KD',
    url_humana: wbHumana('NY.GDP.PCAP.KD'),
    srcs: [{ kind: 'wb', code: 'NY.GDP.PCAP.KD' }],
    transform: ([p]) => p!,
    maior_melhor: true,
    casas: 0,
    observacoes: 'Série anual do Banco Mundial em dólares constantes; elimina efeito de câmbio e inflação.',
  },
  {
    id: 'ipca_anual',
    nome: 'Inflação (IPCA) no ano',
    grupo: 'A',
    unidade: '% no ano (dez/dez)',
    orgao: 'IBGE — Sistema Nacional de Índices de Preços',
    serie_id: 'SIDRA 1737, variável 2266 (número-índice dez/1993=100)',
    url_humana: sidraHumana(1737),
    srcs: [IPCA_INDICE],
    transform: ([p]) => dezDez(p!),
    maior_melhor: false,
    observacoes: 'Variação dezembro/dezembro calculada a partir do número-índice. Ano corrente omitido até dezembro. Na tabela por mandato, a coluna "acumulado" multiplica os anos do mandato.',
  },
  {
    id: 'selic',
    nome: 'Taxa de juros Selic (Over) — média do ano',
    grupo: 'A',
    unidade: '% ao ano',
    orgao: 'Banco Central do Brasil (via Ipeadata)',
    serie_id: 'Ipeadata PAN12_TJOVER12 (Taxa de juros nominal — Over/Selic, mensal)',
    url_humana: ipeaMeta('PAN12_TJOVER12'),
    srcs: [{ kind: 'ipea', code: 'PAN12_TJOVER12', freq: 'mensal' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: null,
    observacoes: 'Média anual da taxa Over/Selic anualizada. Desde a Lei Complementar 179/2021 o Banco Central tem autonomia formal; a taxa é decidida pelo Copom.',
  },
  {
    id: 'desocupacao_pnadc',
    nome: 'Taxa de desocupação (PNAD Contínua)',
    grupo: 'A',
    unidade: '% da força de trabalho',
    orgao: 'IBGE — PNAD Contínua (via Ipeadata)',
    serie_id: 'Ipeadata PNADC12_TDESOC12',
    url_humana: ipeaMeta('PNADC12_TDESOC12'),
    srcs: [{ kind: 'ipea', code: 'PNADC12_TDESOC12', freq: 'mensal' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: false,
    quebras: ['PNAD Contínua começa em 2012. Antes disso, só há a PME (seis regiões metropolitanas), com metodologia diferente; ver série "Taxa de desemprego (PME)".'],
    observacoes: 'Média anual dos trimestres móveis mensais. Ano corrente = média dos meses disponíveis.',
  },
  {
    id: 'desocupacao_pme',
    nome: 'Taxa de desemprego (PME, seis regiões metropolitanas)',
    grupo: 'A',
    unidade: '% da população economicamente ativa',
    orgao: 'IBGE — Pesquisa Mensal de Emprego (via Ipeadata)',
    serie_id: 'Ipeadata PAN12_TD12 (série encerrada)',
    url_humana: ipeaMeta('PAN12_TD12'),
    srcs: [{ kind: 'ipea', code: 'PAN12_TD12', freq: 'mensal' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: false,
    quebras: ['A PME cobria só seis regiões metropolitanas e foi encerrada em 2016. Não é comparável diretamente com a PNAD Contínua.'],
    observacoes: 'Média anual das taxas mensais.',
  },
  {
    id: 'rendimento_real',
    nome: 'Rendimento médio real habitual de todos os trabalhos',
    grupo: 'A',
    unidade: 'R$ (valores reais do último trimestre, IBGE)',
    orgao: 'IBGE — PNAD Contínua',
    serie_id: 'SIDRA 5436, variável 5933, total',
    url_humana: sidraHumana(5436),
    srcs: [{ kind: 'sidra', path: 't/5436/n1/all/v/5933/p/all/c2/6794', freq: 'trimestral' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: true,
    casas: 0,
    quebras: ['Disponível a partir de 2012 (PNAD Contínua).'],
    observacoes: 'Média anual dos trimestres; o IBGE deflaciona a série para o último trimestre divulgado.',
  },
  {
    id: 'salario_minimo_real',
    nome: 'Salário mínimo real',
    grupo: 'A',
    unidade: 'R$ do último mês da série (deflator Ipea)',
    orgao: 'Ipea (Ipeadata)',
    serie_id: 'Ipeadata GAC12_SALMINRE12',
    url_humana: ipeaMeta('GAC12_SALMINRE12'),
    srcs: [{ kind: 'ipea', code: 'GAC12_SALMINRE12', freq: 'mensal' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: true,
    casas: 0,
    observacoes: 'Média anual do salário mínimo mensal deflacionado pelo Ipea.',
  },
  {
    id: 'divida_bruta',
    nome: 'Dívida bruta do governo geral',
    grupo: 'A',
    unidade: '% do PIB',
    orgao: 'Banco Central do Brasil — SGS',
    serie_id: 'SGS 13762 (metodologia a partir de 2008)',
    url_humana: bcbHumana(13762),
    srcs: [{ kind: 'bcb', code: 13762 }],
    transform: ([p]) => ultimoAnual(p!),
    agregacao_mandato: 'ultimo',
    maior_melhor: false,
    quebras: ['Série com metodologia de 2008, disponível desde dezembro de 2006. Antes disso o BCB usava outra metodologia (SGS 4537), não comparável.'],
    observacoes: 'Valor de dezembro de cada ano; no ano corrente, último mês disponível.',
  },
  {
    id: 'resultado_primario',
    nome: 'Resultado primário do setor público consolidado',
    grupo: 'A',
    unidade: '% do PIB (positivo = superávit)',
    orgao: 'Banco Central do Brasil — SGS',
    serie_id: 'SGS 5793 (NFSP sem desvalorização cambial, % PIB, acumulado em 12 meses, resultado primário)',
    url_humana: bcbHumana(5793),
    srcs: [{ kind: 'bcb', code: 5793 }],
    transform: ([p]) => ultimoAnual(p!, -1),
    maior_melhor: true,
    casas: 2,
    observacoes: 'Sinal invertido em relação ao BCB: nas NFSP, valor positivo é déficit; aqui, positivo é superávit. Valor de dezembro (12 meses); no ano corrente, últimos 12 meses disponíveis.',
  },
  {
    id: 'cambio',
    nome: 'Taxa de câmbio R$/US$ — média do ano',
    grupo: 'A',
    unidade: 'R$ por US$',
    orgao: 'Banco Central do Brasil — SGS',
    serie_id: 'SGS 3698 (câmbio livre, venda, média mensal)',
    url_humana: bcbHumana(3698),
    srcs: [{ kind: 'bcb', code: 3698 }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: null,
    casas: 2,
    observacoes: 'Valores nominais. Câmbio mais alto (real mais desvalorizado) não é, por si, bom ou ruim.',
  },
  {
    id: 'reservas',
    nome: 'Reservas internacionais',
    grupo: 'A',
    unidade: 'US$ bilhões',
    orgao: 'Banco Central do Brasil — SGS',
    serie_id: 'SGS 3546 (reservas internacionais, conceito liquidez, mensal)',
    url_humana: bcbHumana(3546),
    srcs: [{ kind: 'bcb', code: 3546 }],
    transform: ([p]) => ultimoAnual(p!, 1 / 1000),
    agregacao_mandato: 'ultimo',
    maior_melhor: true,
    casas: 0,
    observacoes: 'Estoque no fim de cada ano (milhões de US$ ÷ 1.000).',
  },
  {
    id: 'balanca_comercial',
    nome: 'Balança comercial — saldo anual',
    grupo: 'A',
    unidade: 'US$ bilhões',
    orgao: 'Banco Central do Brasil — Balanço de Pagamentos',
    serie_id: 'SGS 22707 (balança comercial, BPM6, saldo mensal)',
    url_humana: bcbHumana(22707),
    srcs: [{ kind: 'bcb', code: 22707 }],
    transform: ([p]) => somaAnual(p!, 1 / 1000),
    maior_melhor: null,
    casas: 1,
    observacoes: 'Soma dos saldos mensais (US$ milhões ÷ 1.000). Ano corrente omitido até completar 12 meses.',
  },
  {
    id: 'idp',
    nome: 'Investimento direto no país (IDP) — líquido',
    grupo: 'A',
    unidade: 'US$ bilhões',
    orgao: 'Banco Central do Brasil — Balanço de Pagamentos',
    serie_id: 'SGS 22885 (IDP, mensal, líquido)',
    url_humana: bcbHumana(22885),
    srcs: [{ kind: 'bcb', code: 22885 }],
    transform: ([p]) => somaAnual(p!, 1 / 1000),
    maior_melhor: true,
    casas: 1,
    observacoes: 'Soma dos fluxos mensais. Ano corrente omitido até completar 12 meses.',
  },
  {
    id: 'fbcf',
    nome: 'Formação bruta de capital fixo (investimento)',
    grupo: 'A',
    unidade: '% do PIB',
    orgao: 'Banco Mundial — World Development Indicators',
    serie_id: 'NE.GDI.FTOT.ZS',
    url_humana: wbHumana('NE.GDI.FTOT.ZS'),
    srcs: [{ kind: 'wb', code: 'NE.GDI.FTOT.ZS' }],
    transform: ([p]) => p!,
    maior_melhor: true,
  },
  {
    id: 'producao_industrial',
    nome: 'Produção industrial — indústria geral',
    grupo: 'A',
    unidade: 'número-índice (2022 = 100)',
    orgao: 'IBGE — Pesquisa Industrial Mensal (PIM-PF)',
    serie_id: 'SIDRA 8888, variável 12606, indústria geral',
    url_humana: sidraHumana(8888),
    srcs: [{ kind: 'sidra', path: 't/8888/n1/all/v/12606/p/all/c544/129314', freq: 'mensal' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: true,
    quebras: ['Série atual começa em 2002.'],
    observacoes: 'Média anual do índice mensal sem ajuste sazonal.',
  },
  {
    id: 'carga_tributaria',
    nome: 'Receita tributária do governo central',
    grupo: 'A',
    unidade: '% do PIB',
    orgao: 'Banco Mundial — World Development Indicators (dados do FMI)',
    serie_id: 'GC.TAX.TOTL.GD.ZS',
    url_humana: wbHumana('GC.TAX.TOTL.GD.ZS'),
    srcs: [{ kind: 'wb', code: 'GC.TAX.TOTL.GD.ZS' }],
    transform: ([p]) => p!,
    maior_melhor: null,
    quebras: ['Cobre só o governo central, sem estados e municípios; menor que a carga tributária bruta total.'],
  },
  {
    id: 'risco_pais',
    nome: 'Risco-país (EMBI+ Brasil) — média do ano',
    grupo: 'A',
    unidade: 'pontos-base',
    orgao: 'JP Morgan (via Ipeadata)',
    serie_id: 'Ipeadata JPM366_EMBI366 (série encerrada em 2024)',
    url_humana: ipeaMeta('JPM366_EMBI366'),
    srcs: [{ kind: 'ipea', code: 'JPM366_EMBI366', freq: 'diaria' }],
    transform: ([p]) => mediaAnual(p!),
    maior_melhor: false,
    casas: 0,
    quebras: ['O Ipeadata marca a série como inativa desde 2024; anos seguintes não disponíveis nesta fonte.'],
  },
  {
    id: 'ibovespa_real',
    nome: 'Ibovespa no fim do ano, em valores reais',
    grupo: 'A',
    unidade: 'pontos, corrigidos pelo IPCA',
    orgao: 'B3 (via Ipeadata) e IBGE (IPCA)',
    serie_id: 'Ipeadata GM366_IBVSP366 deflacionado por SIDRA 1737',
    url_humana: ipeaMeta('GM366_IBVSP366'),
    srcs: [{ kind: 'ipea', code: 'GM366_IBVSP366', freq: 'diaria' }],
    transform: async ([p], ctx) => {
      const { pontos } = await deflacionarFimDeAno(ultimoAnual(p!), ctx);
      return pontos;
    },
    agregacao_mandato: 'ultimo',
    maior_melhor: true,
    casas: 0,
    observacoes: 'Fechamento do último pregão de cada ano, multiplicado pela razão entre o IPCA do último mês disponível e o IPCA de dezembro do ano.',
  },
  {
    id: 'caged_saldo',
    nome: 'Emprego formal — saldo do Novo Caged',
    grupo: 'A',
    unidade: 'mil vagas no ano',
    orgao: 'Ministério do Trabalho — Novo Caged (via Ipeadata)',
    serie_id: 'Ipeadata CAGED12_SALDON12',
    url_humana: ipeaMeta('CAGED12_SALDON12'),
    srcs: [{ kind: 'ipea', code: 'CAGED12_SALDON12', freq: 'mensal' }],
    transform: ([p]) => somaAnual(p!, 1 / 1000),
    maior_melhor: true,
    casas: 0,
    quebras: ['O Novo Caged (desde 2020) usa o eSocial e não é diretamente comparável ao Caged anterior.'],
    observacoes: 'Soma dos saldos mensais sem ajuste. Ano corrente omitido até completar 12 meses.',
  },

  {
    id: 'caged_antigo_saldo',
    nome: 'Emprego formal — saldo do Caged (metodologia anterior a 2020)',
    grupo: 'A',
    unidade: 'mil vagas no ano',
    orgao: 'Ministério do Trabalho — Caged (via Ipeadata)',
    serie_id: 'Ipeadata CAGED12_SALDO12 (série encerrada)',
    url_humana: ipeaMeta('CAGED12_SALDO12'),
    srcs: [{ kind: 'ipea', code: 'CAGED12_SALDO12', freq: 'mensal' }],
    transform: ([p]) => somaAnual(p!, 1 / 1000).filter((x) => Number(x.periodo) <= 2019),
    maior_melhor: true,
    casas: 0,
    quebras: ['Caged anterior ao eSocial, encerrado em 2019. Não comparável diretamente com o Novo Caged (desde 2020).'],
    observacoes: 'Soma dos saldos mensais (admissões menos desligamentos) declarados pelas empresas.',
  },

  // ───────────── Grupo B — Social ─────────────
  {
    id: 'gini',
    nome: 'Índice de Gini da renda domiciliar per capita',
    grupo: 'B',
    unidade: 'índice de Gini × 100 (0 = igualdade total)',
    orgao: 'Ipea, a partir da PNAD/PNAD Contínua (IBGE)',
    serie_id: 'Ipeadata PNADS_GINI',
    url_humana: ipeaMeta('PNADS_GINI'),
    srcs: [{ kind: 'ipea', code: 'PNADS_GINI', freq: 'anual' }],
    transform: ([p]) => p!,
    maior_melhor: false,
    casas: 1,
    quebras: ['Combina PNAD anual (até 2015) e PNAD Contínua (desde 2012); anos sem pesquisa (censos) ficam vazios.'],
  },
  {
    id: 'extrema_pobreza',
    nome: 'Extrema pobreza (abaixo de US$ 3,00 PPC por dia)',
    grupo: 'B',
    unidade: '% da população',
    orgao: 'Ipea, a partir da PNAD/PNAD Contínua (IBGE)',
    serie_id: 'Ipeadata PNADS_PERCPOBRE300',
    url_humana: ipeaMeta('PNADS_PERCPOBRE300'),
    srcs: [{ kind: 'ipea', code: 'PNADS_PERCPOBRE300', freq: 'anual' }],
    transform: ([p]) => p!,
    maior_melhor: false,
    quebras: ['Linha internacional de pobreza extrema do Banco Mundial (PPC 2021). PNAD anual até 2015; PNAD Contínua desde 2012.'],
  },
  {
    id: 'pobreza',
    nome: 'Pobreza (abaixo de US$ 8,30 PPC por dia)',
    grupo: 'B',
    unidade: '% da população',
    orgao: 'Ipea, a partir da PNAD/PNAD Contínua (IBGE)',
    serie_id: 'Ipeadata PNADS_PERCPOBRE830',
    url_humana: ipeaMeta('PNADS_PERCPOBRE830'),
    srcs: [{ kind: 'ipea', code: 'PNADS_PERCPOBRE830', freq: 'anual' }],
    transform: ([p]) => p!,
    maior_melhor: false,
    quebras: ['Linha de pobreza do Banco Mundial para países de renda média-alta (PPC 2021). PNAD anual até 2015; PNAD Contínua desde 2012.'],
  },
  {
    id: 'bolsa_familia_beneficios',
    nome: 'Bolsa Família (e Auxílio Brasil) — benefícios em dezembro',
    grupo: 'B',
    unidade: 'milhões de famílias',
    orgao: 'Ministério do Desenvolvimento e Assistência Social (via Ipeadata)',
    serie_id: 'Ipeadata FAM_PBF',
    url_humana: ipeaMeta('FAM_PBF'),
    srcs: [{ kind: 'ipea', code: 'FAM_PBF', freq: 'anual' }],
    transform: ([p]) => p!.map((x) => ({ ...x, valor: x.valor === null ? null : x.valor / 1e6 })),
    agregacao_mandato: 'ultimo',
    maior_melhor: null,
    casas: 1,
    quebras: ['Entre novembro de 2021 e fevereiro de 2023 o programa se chamou Auxílio Brasil (Lei 14.284/2021).'],
    observacoes: 'Número de benefícios pagos em dezembro de cada ano. Mais famílias atendidas pode refletir ampliação do programa ou aumento da pobreza.',
  },
  {
    id: 'bolsa_familia_valor_real',
    nome: 'Bolsa Família (e Auxílio Brasil) — valor total pago em dezembro, em valores reais',
    grupo: 'B',
    unidade: 'R$ bilhões, corrigidos pelo IPCA',
    orgao: 'Ministério do Desenvolvimento e Assistência Social (via Ipeadata) e IBGE (IPCA)',
    serie_id: 'Ipeadata VAL_PBF deflacionado por SIDRA 1737',
    url_humana: ipeaMeta('VAL_PBF'),
    srcs: [{ kind: 'ipea', code: 'VAL_PBF', freq: 'anual' }],
    transform: async ([p], ctx) => {
      const bi = p!.map((x) => ({ ...x, valor: x.valor === null ? null : (x.valor * 1000) / 1e9 }));
      return (await deflacionarFimDeAno(bi, ctx)).pontos;
    },
    agregacao_mandato: 'ultimo',
    maior_melhor: null,
    casas: 2,
    quebras: ['Entre novembro de 2021 e fevereiro de 2023 o programa se chamou Auxílio Brasil.'],
    observacoes: 'Valor total dos benefícios no mês de dezembro (R$ mil na fonte), corrigido pelo IPCA até o último mês disponível.',
  },
  {
    id: 'mortalidade_infantil',
    nome: 'Mortalidade infantil',
    grupo: 'B',
    unidade: 'óbitos por mil nascidos vivos',
    orgao: 'Banco Mundial (estimativas UN IGME)',
    serie_id: 'SP.DYN.IMRT.IN',
    url_humana: wbHumana('SP.DYN.IMRT.IN'),
    srcs: [{ kind: 'wb', code: 'SP.DYN.IMRT.IN' }],
    transform: ([p]) => p!,
    maior_melhor: false,
    observacoes: 'Estimativas modeladas do grupo interagências da ONU; tendência de longo prazo, pouco sensível a um único governo.',
  },
  {
    id: 'expectativa_vida',
    nome: 'Expectativa de vida ao nascer',
    grupo: 'B',
    unidade: 'anos',
    orgao: 'Banco Mundial (Divisão de População da ONU)',
    serie_id: 'SP.DYN.LE00.IN',
    url_humana: wbHumana('SP.DYN.LE00.IN'),
    srcs: [{ kind: 'wb', code: 'SP.DYN.LE00.IN' }],
    transform: ([p]) => p!,
    maior_melhor: true,
    observacoes: 'A queda em 2020–2021 reflete a mortalidade da pandemia de Covid-19.',
  },

  // ───────────── Grupo D — Segurança ─────────────
  {
    id: 'homicidios',
    nome: 'Taxa de homicídios',
    grupo: 'D',
    unidade: 'por 100 mil habitantes',
    orgao: 'Atlas da Violência (Ipea/FBSP), com dados do SIM/DataSUS',
    serie_id: 'Ipeadata AVIOL12_THOMIC',
    url_humana: ipeaMeta('AVIOL12_THOMIC'),
    srcs: [{ kind: 'ipea', code: 'AVIOL12_THOMIC', freq: 'anual' }],
    transform: ([p]) => p!,
    maior_melhor: false,
    observacoes: 'Homicídios registrados no Sistema de Informações sobre Mortalidade (SIM) do Ministério da Saúde, com defasagem de cerca de dois anos.',
  },
];
