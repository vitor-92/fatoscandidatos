const MESES = [
  'janeiro',
  'fevereiro',
  'março',
  'abril',
  'maio',
  'junho',
  'julho',
  'agosto',
  'setembro',
  'outubro',
  'novembro',
  'dezembro',
];

/** "2021-03-08" -> "8 de março de 2021"; "2021-03" -> "março de 2021"; "2021" -> "2021". */
export function dataExtenso(iso: string | undefined | null): string {
  if (!iso) return '';
  const [a, m, d] = iso.split('-');
  if (!m) return a ?? '';
  const mes = MESES[Number(m) - 1] ?? m;
  if (!d) return `${mes} de ${a}`;
  return `${Number(d) === 1 ? '1º' : Number(d)} de ${mes} de ${a}`;
}

/** Intervalo de datas por extenso, sem repetir mês/ano iguais: "10 a 22 de novembro de 2025". */
export function intervaloExtenso(ini: string | undefined, fim: string | undefined): string {
  if (!ini) return '';
  if (!fim) return dataExtenso(ini);
  const [a1, m1, d1] = ini.split('-');
  const [a2, m2, d2] = fim.split('-');
  if (d1 && d2 && a1 === a2 && m1 === m2) return `${Number(d1) === 1 ? '1º' : Number(d1)} a ${dataExtenso(fim)}`;
  return `${dataExtenso(ini)} a ${dataExtenso(fim)}`;
}

/** "2021-03-08" -> "08/03/2021"; parciais preservados ("03/2021", "2021"). */
export function dataCurta(iso: string | undefined | null): string {
  if (!iso) return '';
  const [a, m, d] = iso.split('-');
  if (!m) return a ?? '';
  if (!d) return `${m}/${a}`;
  return `${d}/${m}/${a}`;
}

export function numero(v: number | null | undefined, casas = 1): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  return v.toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas }).replace(/^-/, '−');
}

export function inteiro(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  return Math.round(v).toLocaleString('pt-BR');
}

export function sinal(v: number | null | undefined, casas = 1, sufixo = ''): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  const s = v > 0 ? '+' : v < 0 ? '−' : '';
  return `${s}${Math.abs(v).toLocaleString('pt-BR', { minimumFractionDigits: casas, maximumFractionDigits: casas })}${sufixo}`;
}

/** R$ compacto: 1.2e9 -> "R$ 1,2 bilhão"; 3.4e9 -> "R$ 3,4 bilhões". */
export function reais(v: number | null | undefined): string {
  if (v === null || v === undefined || !Number.isFinite(v)) return '—';
  const fmt = (n: number, c = 1) => n.toLocaleString('pt-BR', { minimumFractionDigits: 0, maximumFractionDigits: c });
  const arred = (n: number) => Math.round(n * 10) / 10;
  if (Math.abs(arred(v / 1e9)) >= 1) {
    const n = arred(v / 1e9);
    return `R$ ${fmt(n)} ${Math.abs(n) < 2 ? 'bilhão' : 'bilhões'}`;
  }
  if (Math.abs(arred(v / 1e6)) >= 1) {
    const n = arred(v / 1e6);
    return `R$ ${fmt(n)} ${Math.abs(n) < 2 ? 'milhão' : 'milhões'}`;
  }
  if (Math.abs(v) >= 1e3) return `R$ ${fmt(v / 1e3)} mil`;
  return `R$ ${fmt(v, 2)}`;
}

export const NOME_CANDIDATO = { flavio: 'Flávio Bolsonaro', lula: 'Lula' } as const;
export const NOME_COMPLETO = { flavio: 'Flávio Nantes Bolsonaro', lula: 'Luiz Inácio Lula da Silva' } as const;

export const ROTULO_ESCOPO = {
  pessoal: 'Pessoal',
  governo: 'Governo',
  partido: 'Partido',
  familia_entorno: 'Família e entorno',
} as const;

export const ROTULO_STATUS = {
  investigado: 'Investigado',
  denunciado: 'Denunciado',
  reu: 'Réu',
  condenado_1a_instancia: 'Condenado em 1ª instância',
  condenado_2a_instancia: 'Condenado em 2ª instância',
  condenado_transito_em_julgado: 'Condenado (trânsito em julgado)',
  condenacao_anulada: 'Condenação anulada',
  absolvido: 'Absolvido',
  arquivado: 'Arquivado',
  prescrito: 'Prescrito',
  acordo: 'Acordo',
  improcedente: 'Improcedente',
  sem_envolvimento_pessoal: 'Sem envolvimento pessoal',
} as const;

export const DEFINICAO_STATUS = {
  investigado: 'Inquérito em curso; sem denúncia até a data da fonte mais recente.',
  denunciado: 'O Ministério Público ofereceu denúncia; ainda não recebida pela Justiça.',
  reu: 'Denúncia recebida; ação penal em curso.',
  condenado_1a_instancia: 'Condenação em 1ª instância; cabe recurso.',
  condenado_2a_instancia: 'Condenação confirmada em 2ª instância; cabe recurso.',
  condenado_transito_em_julgado: 'Condenação definitiva, sem possibilidade de recurso.',
  condenacao_anulada: 'Condenação anulada por tribunal superior.',
  absolvido: 'Absolvição por decisão de mérito.',
  arquivado: 'Inquérito ou ação encerrada sem condenação nem absolvição de mérito: arquivamento, rejeição da denúncia ou trancamento da ação por decisão judicial (o motivo aparece em cada caso).',
  prescrito: 'Punibilidade extinta por prescrição.',
  acordo: 'Colaboração premiada, leniência ou acordo de não persecução.',
  improcedente: 'Ação cível ou eleitoral julgada improcedente.',
  sem_envolvimento_pessoal: 'Caso de governo, partido ou família em que o candidato não foi investigado nem réu.',
} as const;

export const ROTULO_TIPO_VALOR = {
  alegado: 'Valor alegado pela acusação ou investigação',
  condenacao_vigente: 'Valor em condenação vigente',
  condenacao_anulada: 'Valor em condenação anulada',
  recuperado: 'Valor recuperado',
  bloqueado: 'Valor bloqueado',
} as const;

export const ROTULO_TEMA: Record<string, string> = {
  economia: 'Economia',
  social: 'Social',
  educacao: 'Educação',
  saude: 'Saúde',
  seguranca: 'Segurança',
  ambiente: 'Meio ambiente',
  infraestrutura: 'Infraestrutura',
  politica_externa: 'Política externa',
  instituicoes: 'Instituições',
  costumes: 'Costumes',
  trabalho: 'Trabalho',
  previdencia: 'Previdência',
  tributacao: 'Tributação',
  agro: 'Agronegócio',
};

export const ROTULO_CATEGORIA = {
  biografia: 'Biografia',
  carreira: 'Carreira',
  realizacao: 'Realização',
  posicao: 'Posição',
  controversia: 'Controvérsia',
  eleicao_2026: 'Eleição 2026',
} as const;

/** Converte referências "[fonte 0]" (índice base 0 nos dados) para a numeração exibida "[1]". */
export function refsFonte(t: string | undefined): string {
  if (!t) return '';
  return t.replace(/\[fontes? (\d+)((?:\s*(?:,|e)\s*\d+)*)\]/gi, (_m, a: string, resto: string) => {
    const nums = [a, ...(resto.match(/\d+/g) ?? [])].map((n) => Number(n) + 1);
    return `[${nums.join(', ')}]`;
  });
}
