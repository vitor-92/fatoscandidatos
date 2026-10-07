import type { Candidato, CasoJuridico, Escopo, SerieIndicador, TipoValor } from './schemas';

export interface Parcela {
  caso_id: string;
  caso_nome: string;
  descricao: string;
  brl_nominal: number;
  ano: number;
  corrigido: number | null;
  fonte_url: string;
  fonte_veiculo: string;
}

export interface Celula {
  nominal: number;
  corrigido: number | null;
  parcelas: Parcela[];
}

export type Agregados = Record<Escopo, Partial<Record<TipoValor, Celula>>>;

export const ORDEM_TIPOS: TipoValor[] = ['alegado', 'condenacao_vigente', 'condenacao_anulada', 'recuperado', 'bloqueado'];
export const ORDEM_ESCOPOS: Escopo[] = ['pessoal', 'governo', 'partido', 'familia_entorno'];

/**
 * Fator de correção pelo IPCA (dez/dez) de valores do ano `ano` para dezembro do último ano completo da série.
 * Aproximação documentada: trata o valor como expresso em preços de dezembro do ano de referência.
 */
export function taxasIpca(ipca: SerieIndicador | undefined): Map<number, number> {
  return new Map((ipca?.dados ?? []).filter((d) => d.valor !== null).map((d) => [Number(d.periodo), d.valor as number]));
}

export function fatorIpca(taxas: Map<number, number>, ano: number): { fator: number | null; anoRef: number | null } {
  if (taxas.size === 0) return { fator: null, anoRef: null };
  const anoRef = Math.max(...taxas.keys());
  if (ano >= anoRef) return { fator: 1, anoRef };
  let f = 1;
  for (let t = ano + 1; t <= anoRef; t++) {
    const i = taxas.get(t);
    if (i === undefined) return { fator: null, anoRef };
    f *= 1 + i / 100;
  }
  return { fator: f, anoRef };
}

/**
 * Soma os valores dos casos por escopo e tipo. Valor repetido no mesmo caso (mesmo tipo, valor, ano e descrição) conta uma vez.
 * Regra: nunca soma tipos diferentes; nunca mistura escopos.
 */
export function agregar(casos: CasoJuridico[], ipca: SerieIndicador | undefined): { agregados: Agregados; anoRef: number | null } {
  const ag = Object.fromEntries(ORDEM_ESCOPOS.map((e) => [e, {}])) as Agregados;
  const taxas = taxasIpca(ipca);
  let anoRef: number | null = null;
  for (const c of casos) {
    const vistos = new Set<string>();
    for (const v of c.valores) {
      const chave = `${v.tipo}|${v.brl_nominal}|${v.ano_referencia}|${v.descricao}`;
      if (vistos.has(chave)) continue;
      vistos.add(chave);
      const { fator, anoRef: ref } = fatorIpca(taxas, v.ano_referencia);
      anoRef = ref;
      const cel = (ag[c.escopo][v.tipo] ??= { nominal: 0, corrigido: 0, parcelas: [] });
      const corrigido = fator === null ? null : v.brl_nominal * fator;
      cel.nominal += v.brl_nominal;
      cel.corrigido = cel.corrigido === null || corrigido === null ? null : cel.corrigido + corrigido;
      const fonte = c.fontes[v.fonte_idx];
      cel.parcelas.push({
        caso_id: c.id,
        caso_nome: c.nome,
        descricao: v.descricao,
        brl_nominal: v.brl_nominal,
        ano: v.ano_referencia,
        corrigido,
        fonte_url: fonte?.url ?? '',
        fonte_veiculo: fonte?.veiculo ?? '',
      });
    }
  }
  return { agregados: ag, anoRef };
}

/** Contagem de casos por status, só escopo pessoal. */
export function contarStatus(casos: CasoJuridico[]) {
  const out: Record<string, number> = {};
  for (const c of casos.filter((x) => x.escopo === 'pessoal')) out[c.status] = (out[c.status] ?? 0) + 1;
  return out;
}

export type PorCandidato = Record<Candidato, ReturnType<typeof agregar>>;
