import type { Mandato, SerieIndicador } from './schemas';

export type Ponto = { periodo: string; valor: number | null };

/** Ano de um período "AAAA", "AAAA-MM" ou "AAAA-Tn". */
export function anoDe(periodo: string): number {
  return Number(periodo.slice(0, 4));
}

/** Converte série mensal/trimestral em anual usando média, soma ou último valor do ano. */
export function anualizar(dados: Ponto[], metodo: 'media' | 'soma' | 'ultimo'): Ponto[] {
  const porAno = new Map<number, number[]>();
  for (const p of dados) {
    if (p.valor === null || !Number.isFinite(p.valor)) continue;
    const a = anoDe(p.periodo);
    const arr = porAno.get(a) ?? [];
    arr.push(p.valor);
    porAno.set(a, arr);
  }
  return [...porAno.entries()]
    .sort(([a], [b]) => a - b)
    .map(([ano, vals]) => {
      let valor: number;
      if (metodo === 'soma') valor = vals.reduce((s, v) => s + v, 0);
      else if (metodo === 'ultimo') valor = vals[vals.length - 1]!;
      else valor = vals.reduce((s, v) => s + v, 0) / vals.length;
      return { periodo: String(ano), valor };
    });
}

/** Série anual (se já anual, devolve como está). */
export function serieAnual(s: Pick<SerieIndicador, 'frequencia' | 'dados' | 'agregacao_mandato'>): Ponto[] {
  if (s.frequencia === 'anual') return s.dados.filter((d) => /^\d{4}$/.test(d.periodo));
  return anualizar(s.dados, s.agregacao_mandato === 'soma' ? 'soma' : s.agregacao_mandato === 'ultimo' ? 'ultimo' : 'media');
}

export interface ResumoMandato {
  mandato: string;
  rotulo: string;
  destaque: Mandato['destaque'];
  anos: [number, number];
  /** anos efetivamente com dado */
  anosComDado: number[];
  media: number | null;
  soma: number | null;
  /** último valor do mandato */
  final: number | null;
  /** valor no último ano do mandato anterior (herança) */
  inicial: number | null;
  /** variação ponta a ponta absoluta (final - inicial) */
  variacao: number | null;
  /** variação ponta a ponta percentual ((final/inicial)-1)*100, se fizer sentido */
  variacaoPct: number | null;
  parcial: boolean;
}

/** Calcula média do mandato e variação ponta a ponta sobre a série anual. */
export function resumoPorMandato(anual: Ponto[], mandatos: Mandato[], anoCorrente = 2026): ResumoMandato[] {
  const mapa = new Map(anual.filter((p) => p.valor !== null).map((p) => [anoDe(p.periodo), p.valor as number]));
  return mandatos.map((m) => {
    const [ini, fim] = m.anos_media;
    const anos: number[] = [];
    for (let a = ini; a <= fim; a++) if (mapa.has(a)) anos.push(a);
    const vals = anos.map((a) => mapa.get(a)!);
    const media = vals.length ? vals.reduce((s, v) => s + v, 0) / vals.length : null;
    const soma = vals.length ? vals.reduce((s, v) => s + v, 0) : null;
    const final = anos.length ? mapa.get(anos[anos.length - 1]!)! : null;
    const inicial = mapa.get(ini - 1) ?? null;
    const variacao = final !== null && inicial !== null ? final - inicial : null;
    const variacaoPct =
      final !== null && inicial !== null && inicial !== 0 && Math.sign(final) === Math.sign(inicial)
        ? (final / inicial - 1) * 100
        : null;
    const parcial = m.fim === null || anos.length < fim - ini + 1 || fim >= anoCorrente;
    return {
      mandato: m.id,
      rotulo: m.rotulo,
      destaque: m.destaque,
      anos: [ini, fim],
      anosComDado: anos,
      media,
      soma,
      final,
      inicial,
      variacao,
      variacaoPct,
      parcial,
    };
  });
}

/** Acumula taxas anuais (%) em taxa do período: prod(1+t/100)-1. */
export function acumularTaxas(taxasPct: number[]): number {
  return (taxasPct.reduce((acc, t) => acc * (1 + t / 100), 1) - 1) * 100;
}

/**
 * Constrói número-índice a partir de variações mensais do IPCA (%), base 100 no primeiro mês.
 * Retorna mapa "AAAA-MM" -> índice.
 */
export function indiceDeVariacoes(variacoes: Ponto[]): Map<string, number> {
  const out = new Map<string, number>();
  let idx = 100;
  for (const p of [...variacoes].sort((a, b) => a.periodo.localeCompare(b.periodo))) {
    if (p.valor === null) continue;
    idx = idx * (1 + p.valor / 100);
    out.set(p.periodo, idx);
  }
  return out;
}

/** Média anual de um índice mensal: mapa ano -> média do índice. */
export function mediaAnualIndice(indice: Map<string, number>): Map<number, number> {
  const acc = new Map<number, { s: number; n: number }>();
  for (const [per, v] of indice) {
    const a = anoDe(per);
    const cur = acc.get(a) ?? { s: 0, n: 0 };
    cur.s += v;
    cur.n += 1;
    acc.set(a, cur);
  }
  return new Map([...acc].map(([a, { s, n }]) => [a, s / n]));
}

/**
 * Deflaciona valor nominal do ano `ano` para reais do ano de referência, usando média anual do índice.
 * Se o ano de referência não estiver completo, usa a média dos meses disponíveis.
 */
export function deflacionar(valor: number, ano: number, anoRef: number, mediaAnual: Map<number, number>): number | null {
  const iAno = mediaAnual.get(ano);
  const iRef = mediaAnual.get(anoRef);
  if (iAno === undefined || iRef === undefined) return null;
  return (valor * iRef) / iAno;
}
