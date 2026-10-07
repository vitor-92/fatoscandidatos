/** Ordem de exibição das séries por página (ids ausentes são ignorados). */
export const ORDEM_ECONOMIA = [
  'pib_crescimento', 'pib_per_capita', 'ipca_anual', 'selic', 'desocupacao_pnadc', 'desocupacao_pme',
  'rendimento_real', 'salario_minimo_real', 'caged_saldo', 'caged_antigo_saldo', 'divida_bruta',
  'resultado_primario', 'carga_tributaria', 'carga_tributaria_bruta', 'cambio', 'reservas', 'balanca_comercial', 'idp', 'fbcf',
  'producao_industrial', 'risco_pais', 'ibovespa_real',
];
export const ORDEM_DESENVOLVIMENTO = [
  // B
  'extrema_pobreza', 'pobreza', 'gini', 'bolsa_familia_beneficios', 'bolsa_familia_valor_real',
  'mortalidade_infantil', 'expectativa_vida', 'cobertura_vacinal', 'ideb_anos_iniciais', 'ideb_anos_finais',
  'ideb_ensino_medio', 'matriculas_superior', 'idh',
  // C
  'prodes_amazonia', 'prodes_cerrado', 'queimadas_focos', 'emissoes_gee',
  // D
  'homicidios', 'mortes_intervencao_policial', 'populacao_carceraria', 'ipc_transparencia',
];
export const GRUPO_NOME = { A: 'Economia', B: 'Social, saúde e educação', C: 'Meio ambiente', D: 'Segurança e instituições' } as const;

/** Rótulos curtos para navegação. */
export const ROTULO_CURTO: Record<string, string> = {
  pib_crescimento: 'PIB', pib_per_capita: 'PIB per capita', ipca_anual: 'Inflação', selic: 'Selic',
  desocupacao_pnadc: 'Desemprego (PNAD)', desocupacao_pme: 'Desemprego (PME)', rendimento_real: 'Rendimento real do trabalho',
  salario_minimo_real: 'Salário mínimo', caged_saldo: 'Emprego formal (Novo Caged)', caged_antigo_saldo: 'Emprego formal (Caged antigo)',
  divida_bruta: 'Dívida bruta', resultado_primario: 'Resultado primário', carga_tributaria: 'Receita tributária', carga_tributaria_bruta: 'Carga tributária bruta',
  cambio: 'Câmbio', reservas: 'Reservas', balanca_comercial: 'Balança comercial', idp: 'Investimento direto no país',
  fbcf: 'Investimento (FBCF)', producao_industrial: 'Indústria', risco_pais: 'Risco-país', ibovespa_real: 'Ibovespa',
  extrema_pobreza: 'Extrema pobreza', pobreza: 'Pobreza', gini: 'Desigualdade (Gini)', bolsa_familia_beneficios: 'Bolsa Família (famílias)',
  bolsa_familia_valor_real: 'Bolsa Família (valor)', mortalidade_infantil: 'Mortalidade infantil', expectativa_vida: 'Expectativa de vida',
  cobertura_vacinal: 'Vacinação', ideb_anos_iniciais: 'IDEB anos iniciais', ideb_anos_finais: 'IDEB anos finais', ideb_ensino_medio: 'IDEB ensino médio',
  matriculas_superior: 'Ensino superior', idh: 'IDH', prodes_amazonia: 'Desmatamento na Amazônia', prodes_cerrado: 'Desmatamento no Cerrado',
  queimadas_focos: 'Queimadas', emissoes_gee: 'Emissões', homicidios: 'Homicídios', mortes_intervencao_policial: 'Mortes por intervenção policial',
  populacao_carceraria: 'População carcerária', ipc_transparencia: 'Percepção da corrupção',
};
