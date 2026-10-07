/**
 * Carrega e valida todos os dados de src/data no build. Dado inválido derruba o build.
 */
import { z } from 'zod';
import {
  CasoJuridico,
  Choque,
  Eleicao2026,
  Fato,
  GovernoFato,
  ImagemCandidato,
  Mandato,
  PlanoGoverno,
  Posicao,
  SerieIndicador,
  TermoGlossario,
  type Candidato,
} from './schemas';

type Mod = { default: unknown };

function parse<T extends z.ZodType>(schema: T, value: unknown, nome: string): z.infer<T> {
  const r = schema.safeParse(value);
  if (!r.success) {
    const msgs = r.error.issues.slice(0, 15).map((i) => `  - ${i.path.join('.')}: ${i.message}`);
    throw new Error(`Dado inválido em src/data/${nome}:\n${msgs.join('\n')}`);
  }
  return r.data;
}

const mods = import.meta.glob<Mod>('../data/**/*.json', { eager: true });

function arquivo(rel: string): unknown | undefined {
  return mods[`../data/${rel}`]?.default;
}

function arr<T extends z.ZodType>(schema: T, rel: string): z.infer<T>[] {
  const v = arquivo(rel);
  if (v === undefined) return [];
  return parse(z.array(schema), v, rel) as z.infer<T>[];
}

export const mandatos = arr(Mandato, 'mandatos.json');
export const choques = arr(Choque, 'choques.json');
export const imagens = arr(ImagemCandidato, 'imagens.json');
export const glossario = arr(TermoGlossario, 'glossario.json');

export const fatos: Record<Candidato, Fato[]> = {
  flavio: arr(Fato, 'fatos/flavio.json'),
  lula: arr(Fato, 'fatos/lula.json'),
};
export const governos = arr(GovernoFato, 'fatos/governos.json');

export const casos: Record<Candidato, CasoJuridico[]> = {
  flavio: arr(CasoJuridico, 'juridico/flavio.json'),
  lula: arr(CasoJuridico, 'juridico/lula.json'),
};

export const posicoes: Record<Candidato, Posicao[]> = {
  flavio: arr(Posicao, 'posicoes/flavio.json'),
  lula: arr(Posicao, 'posicoes/lula.json'),
};

function obj<T extends z.ZodType>(schema: T, rel: string): z.infer<T> | null {
  const v = arquivo(rel);
  return v === undefined ? null : (parse(schema, v, rel) as z.infer<T>);
}

export const planos: Record<Candidato, PlanoGoverno | null> = {
  flavio: obj(PlanoGoverno, 'planos/flavio.json'),
  lula: obj(PlanoGoverno, 'planos/lula.json'),
};

export const eleicao = obj(Eleicao2026, 'eleicao-2026.json');

export const series: SerieIndicador[] = Object.entries(mods)
  .filter(([k]) => k.startsWith('../data/series/'))
  .map(([k, m]) => parse(SerieIndicador, m.default, k.replace('../data/', '')))
  .sort((a, b) => a.id.localeCompare(b.id));

export function serie(id: string): SerieIndicador | undefined {
  return series.find((s) => s.id === id);
}

/** Agregados calculados por scripts/compute-aggregates.ts (opcional no build). */
export const agregados = arquivo('agregados.json') as AgregadosJuridicos | undefined;

export interface AgregadosJuridicos {
  gerado_em: string;
  ipca_ref: string;
  por_candidato: Record<
    Candidato,
    Record<
      string,
      Record<string, { nominal: number; corrigido: number | null; parcelas: { caso_id: string; descricao: string; brl_nominal: number; ano: number; corrigido: number | null }[] }>
    >
  >;
}

/** Data mais recente de verificação em todos os dados (para "dados atualizados em"). */
export const dataAtualizacao: string = (() => {
  const datas: string[] = [];
  const add = (d?: string) => d && datas.push(d);
  for (const c of ['flavio', 'lula'] as const) {
    fatos[c].forEach((f) => add(f.verificado_em));
    casos[c].forEach((f) => add(f.status_atualizado_em));
    posicoes[c].forEach((f) => add(f.verificado_em));
  }
  governos.forEach((f) => add(f.verificado_em));
  series.forEach((s) => add(s.fonte.coletado_em));
  return datas.sort().at(-1) ?? '2026-10-07';
})();
