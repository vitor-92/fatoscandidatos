export const SITE = {
  nome: 'Fatos Candidatos',
  descricao:
    'Comparação factual e com fontes entre Flávio Bolsonaro e Lula, candidatos ao 2º turno da eleição presidencial de 2026: trajetória, processos, indicadores, planos e posições.',
  responsavel: '{{PREENCHER — nome completo do mantenedor}}',
  contato: '{{PREENCHER — e-mail para correções}}',
  repositorio: 'https://github.com/vitor-92/fatoscandidatos',
  dataSegundoTurno: '2026-10-25',
  locale: 'pt_BR',
} as const;

export const NAV: { href: string; label: string }[] = [
  { href: '/flavio-bolsonaro', label: 'Flávio Bolsonaro' },
  { href: '/lula', label: 'Lula' },
  { href: '/comparar', label: 'Comparar' },
  { href: '/economia', label: 'Economia' },
  { href: '/desenvolvimento', label: 'Desenvolvimento' },
  { href: '/justica', label: 'Justiça' },
  { href: '/planos-de-governo', label: 'Planos' },
  { href: '/posicoes', label: 'Posições' },
  { href: '/linha-do-tempo', label: 'Linha do tempo' },
  { href: '/eleicao-2026', label: 'Eleição 2026' },
];

export const FOOTER_NAV: { href: string; label: string }[] = [
  { href: '/fontes', label: 'Fontes' },
  { href: '/metodologia', label: 'Metodologia' },
  { href: '/sobre', label: 'Sobre e correções' },
];
