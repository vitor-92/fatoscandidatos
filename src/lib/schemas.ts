import { z } from 'zod';

/** Data ISO parcial: AAAA, AAAA-MM ou AAAA-MM-DD. */
export const isoDate = z
  .string()
  .regex(/^\d{4}(-\d{2}(-\d{2})?)?$/, 'data deve ser AAAA, AAAA-MM ou AAAA-MM-DD');
/** Data ISO completa AAAA-MM-DD. */
export const isoDay = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'data deve ser AAAA-MM-DD');

export const Candidato = z.enum(['flavio', 'lula']);
export type Candidato = z.infer<typeof Candidato>;

export const Escopo = z.enum(['pessoal', 'governo', 'partido', 'familia_entorno']);
export type Escopo = z.infer<typeof Escopo>;

export const Tema = z.enum([
  'economia',
  'social',
  'educacao',
  'saude',
  'seguranca',
  'ambiente',
  'infraestrutura',
  'politica_externa',
  'instituicoes',
  'costumes',
  'trabalho',
  'previdencia',
  'tributacao',
  'agro',
]);
export type Tema = z.infer<typeof Tema>;

export const Fonte = z.object({
  titulo: z.string().min(3),
  veiculo: z.string().min(2),
  url: z.url({ protocol: /^https?$/ }),
  tipo: z.enum(['primaria', 'secundaria', 'checagem']),
  data_publicacao: isoDate.optional(),
  data_acesso: isoDay,
  arquivo_url: z.url().optional(),
  trecho: z.string().min(10).max(600),
});
export type Fonte = z.infer<typeof Fonte>;

const contestacao = {
  contestado: z.boolean().optional(),
  versoes_conflitantes: z.string().optional(),
};

function requireConflictText<T extends { contestado?: boolean; versoes_conflitantes?: string }>(
  v: T,
  ctx: z.RefinementCtx,
) {
  if (v.contestado && !v.versoes_conflitantes?.trim()) {
    ctx.addIssue({ code: 'custom', message: 'contestado=true exige versoes_conflitantes', path: ['versoes_conflitantes'] });
  }
}

export const Fato = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    candidato: Candidato,
    escopo: Escopo,
    categoria: z.enum(['biografia', 'carreira', 'realizacao', 'posicao', 'controversia', 'eleicao_2026']),
    tema: Tema.optional(),
    titulo: z.string().min(3),
    resumo: z.string().min(10),
    detalhes: z.string().optional(),
    data_inicio: isoDate.optional(),
    data_fim: isoDate.optional(),
    ...contestacao,
    fontes: z.array(Fonte).min(1),
    verificado_em: isoDay,
  })
  .superRefine(requireConflictText);
export type Fato = z.infer<typeof Fato>;

export const Governo = z.enum(['lula_1', 'lula_2', 'lula_3', 'bolsonaro']);
export type Governo = z.infer<typeof Governo>;

export const GovernoFato = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    governo: Governo,
    area: Tema,
    tipo: z.enum(['lei', 'programa', 'politica', 'ato', 'evento', 'crise']),
    titulo: z.string().min(3),
    resumo: z.string().min(10),
    resultado: z.string().optional(),
    critica: z.string().optional(),
    data_inicio: isoDate.optional(),
    data_fim: isoDate.optional(),
    ...contestacao,
    fontes: z.array(Fonte).min(1),
    verificado_em: isoDay,
  })
  .superRefine(requireConflictText);
export type GovernoFato = z.infer<typeof GovernoFato>;

export const StatusJuridico = z.enum([
  'investigado',
  'denunciado',
  'reu',
  'condenado_1a_instancia',
  'condenado_2a_instancia',
  'condenado_transito_em_julgado',
  'condenacao_anulada',
  'absolvido',
  'arquivado',
  'prescrito',
  'acordo',
  'improcedente',
  'sem_envolvimento_pessoal',
]);
export type StatusJuridico = z.infer<typeof StatusJuridico>;

export const TipoValor = z.enum(['alegado', 'condenacao_vigente', 'condenacao_anulada', 'recuperado', 'bloqueado']);
export type TipoValor = z.infer<typeof TipoValor>;

export const ValorCaso = z.object({
  tipo: TipoValor,
  brl_nominal: z.number().nonnegative(),
  ano_referencia: z.number().int().min(1990).max(2026),
  descricao: z.string().min(5),
  fonte_idx: z.number().int().nonnegative(),
});
export type ValorCaso = z.infer<typeof ValorCaso>;

export const CasoJuridico = z
  .object({
    id: z.string().regex(/^[a-z0-9-]+$/),
    candidato: Candidato,
    escopo: Escopo,
    nome: z.string().min(3),
    orgao: z.string().min(2),
    crimes_imputados: z.array(z.string()).default([]),
    resumo: z.string().min(10),
    linha_do_tempo: z
      .array(z.object({ data: isoDate, evento: z.string().min(3), fonte_idx: z.number().int().nonnegative() }))
      .min(1),
    status: StatusJuridico,
    status_motivo: z.string().optional(),
    status_atualizado_em: isoDay,
    status_envolvidos: z.string().optional(),
    valores: z.array(ValorCaso).default([]),
    envolvidos_relevantes: z.array(z.string()).optional(),
    ...contestacao,
    fontes: z.array(Fonte).min(1),
    verificado_em: isoDay,
  })
  .superRefine((v, ctx) => {
    requireConflictText(v, ctx);
    const n = v.fontes.length;
    v.linha_do_tempo.forEach((e, i) => {
      if (e.fonte_idx >= n) ctx.addIssue({ code: 'custom', message: `fonte_idx ${e.fonte_idx} fora de fontes[]`, path: ['linha_do_tempo', i] });
    });
    v.valores.forEach((e, i) => {
      if (e.fonte_idx >= n) ctx.addIssue({ code: 'custom', message: `fonte_idx ${e.fonte_idx} fora de fontes[]`, path: ['valores', i] });
    });
    if (v.escopo === 'pessoal' && v.status === 'sem_envolvimento_pessoal') {
      ctx.addIssue({ code: 'custom', message: 'escopo pessoal não pode ter status sem_envolvimento_pessoal', path: ['status'] });
    }
  });
export type CasoJuridico = z.infer<typeof CasoJuridico>;

export const TEMAS_POSICAO = [
  ['economia-regra-fiscal', 'Economia e regra fiscal'],
  ['impostos-ir', 'Impostos e isenção do IR'],
  ['estatais-privatizacoes', 'Petrobras, estatais e privatizações'],
  ['banco-central', 'Autonomia do Banco Central'],
  ['salario-minimo-programas-sociais', 'Salário mínimo e programas sociais'],
  ['trabalho-clt', 'Trabalho e CLT'],
  ['seguranca-armas', 'Segurança pública e armas'],
  ['drogas', 'Drogas'],
  ['aborto', 'Aborto'],
  ['meio-ambiente-amazonia', 'Meio ambiente e Amazônia'],
  ['agro-marco-temporal', 'Agronegócio e marco temporal'],
  ['educacao', 'Educação'],
  ['saude-sus', 'Saúde e SUS'],
  ['politica-externa', 'Política externa'],
  ['stf-instituicoes', 'STF e instituições'],
  ['anistia-8-de-janeiro', 'Anistia a condenados pelo 8 de janeiro'],
  ['reforma-politica-voto', 'Reforma política e voto'],
  ['lgbtqia-costumes', 'Direitos LGBTQIA+ e pautas de costumes'],
  ['redes-sociais-big-techs', 'Regulação de redes sociais e big techs'],
  ['previdencia', 'Previdência'],
] as const;

export const TemaPosicaoId = z.enum(TEMAS_POSICAO.map(([id]) => id) as [string, ...string[]]);

export const Evidencia = Fonte.extend({
  tipo_evidencia: z.enum(['voto', 'ato_de_governo', 'proposicao', 'decisao_judicial', 'declaracao', 'plano_de_governo']),
});
export type Evidencia = z.infer<typeof Evidencia>;

export const Posicao = z.object({
  tema_id: TemaPosicaoId,
  tema: z.string(),
  candidato: Candidato,
  posicao_resumo: z.string().min(10),
  evidencias: z.array(Evidencia),
  verificado_em: isoDay,
});
export type Posicao = z.infer<typeof Posicao>;

export const PlanoGoverno = z.object({
  candidato: Candidato,
  titulo_documento: z.string().optional(),
  url_pdf_tse: z.url(),
  url_pagina_tse: z.url().optional(),
  arquivo_local: z.string().optional(),
  paginas: z.number().int().positive(),
  temas: z.array(
    z.object({
      tema_id: z.string(),
      tema: z.string(),
      propostas: z.array(z.object({ texto: z.string().min(5), pagina: z.number().int().positive() })).min(1),
    }),
  ),
  verificado_em: isoDay,
});
export type PlanoGoverno = z.infer<typeof PlanoGoverno>;

export const SerieIndicador = z.object({
  id: z.string().regex(/^[a-z0-9_]+$/),
  nome: z.string(),
  grupo: z.enum(['A', 'B', 'C', 'D']),
  unidade: z.string(),
  frequencia: z.enum(['mensal', 'trimestral', 'anual']),
  /** Como agregar para comparação por mandato. */
  agregacao_mandato: z.enum(['media', 'soma', 'ultimo']).default('media'),
  /** true se valor maior é desejável (ex.: PIB); false se menor é desejável (ex.: desemprego); null se neutro. */
  maior_melhor: z.boolean().nullable().default(null),
  casas_decimais: z.number().int().min(0).max(4).default(1),
  fonte: z.object({
    orgao: z.string(),
    url_api: z.url(),
    serie_id: z.string(),
    url_humana: z.url(),
    coletado_em: isoDay,
  }),
  dados: z.array(z.object({ periodo: z.string().regex(/^\d{4}(-T[1-4]|-\d{2})?$/), valor: z.number().nullable() })).min(2),
  quebras: z.array(z.string()).optional(),
  observacoes: z.string().optional(),
  leitura: z.string().optional(),
});
export type SerieIndicador = z.infer<typeof SerieIndicador>;

export const Mandato = z.object({
  id: z.string(),
  presidente: z.string(),
  rotulo: z.string(),
  rotulo_curto: z.string(),
  inicio: isoDay,
  fim: isoDay.nullable(),
  anos_media: z.tuple([z.number().int(), z.number().int()]),
  destaque: z.enum(['lula', 'flavio', 'neutro']),
});
export type Mandato = z.infer<typeof Mandato>;

export const Choque = z.object({
  id: z.string(),
  rotulo: z.string(),
  inicio: z.string(),
  fim: z.string().optional(),
  descricao: z.string(),
  fonte: Fonte,
});
export type Choque = z.infer<typeof Choque>;

export const ImagemCandidato = z.object({
  candidato: Candidato,
  arquivo: z.string(),
  autor: z.string(),
  licenca: z.string(),
  url_licenca: z.url(),
  url_origem: z.url(),
  descricao: z.string(),
});

export const TermoGlossario = z.object({
  id: z.string(),
  termo: z.string(),
  definicao: z.string(),
  fonte: Fonte.optional(),
});

export const Eleicao2026 = z.object({
  calendario: z.array(z.object({ data: isoDay, evento: z.string(), fonte_idx: z.number().int().nonnegative() })),
  chapas: z.array(
    z.object({
      candidato: Candidato,
      nome_urna: z.string(),
      nome_completo: z.string(),
      numero: z.number().int(),
      partido: z.string(),
      coligacao: z.string().optional(),
      vice: z.string(),
      vice_partido: z.string().optional(),
      fonte_idx: z.number().int().nonnegative(),
    }),
  ),
  primeiro_turno: z
    .object({
      data: isoDay,
      resultados: z.array(
        z.object({
          nome_urna: z.string(),
          candidato: Candidato.optional(),
          partido: z.string(),
          votos: z.number().int().nonnegative(),
          percentual_validos: z.number(),
        }),
      ),
      comparecimento: z.number().optional(),
      abstencao: z.number().optional(),
      votos_brancos: z.number().optional(),
      votos_nulos: z.number().optional(),
      fonte_idx: z.number().int().nonnegative(),
    })
    .optional(),
  fontes: z.array(Fonte).min(1),
  verificado_em: isoDay,
});
export type Eleicao2026 = z.infer<typeof Eleicao2026>;
