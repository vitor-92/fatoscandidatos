# Contratos de componentes

| Componente | Props | Regras |
|---|---|---|
| `CandidateHeader` | `candidato`, `variant: 'full' \| 'compact'` | Foto licenciada (ou iniciais), nome de urna, partido, número, cargo atual; crédito da imagem. Mesma altura para os dois. |
| `ComparisonRow` | `tema`, `flavio`, `lula` (slots) | 2 colunas ≥ 768 px; empilha no mobile com rótulo do candidato visível em cada coluna. |
| `FactCard` | `fato` | Título, data, etiqueta de escopo e categoria, resumo, chamadas `[n]` ligadas às fontes do card; "contestado" com ícone e texto de versões. |
| `StatusBadge` | `status`, `data` | Ícone + rótulo pt-BR + "em DD/MM/AAAA"; `title`/tooltip com a definição da taxonomia. |
| `SourceFootnotes` | `fontes[]` | Lista numerada: veículo · título (link, `rel="noopener"`) · publicado em · acessado em · arquivo (Wayback) se houver; tipo (primária/secundária/checagem). |
| `SourceList` | agregado | Bibliografia completa com filtros simples (por página/candidato), sem JS obrigatório (agrupamento estático). |
| `TermShadedChart` | `series[]`, `mandatos`, `anotacoes`, `unidade`, `fonte` | Ilha React (`client:visible`). Ver skill `dataviz-eleitoral`. |
| `IndicatorBlock` | `serie`, `leitura` | Título, gráfico, tabela por mandato (média + ponta a ponta), leitura (fato/contexto/ressalva), fonte + código, quebras. |
| `SumPanel` | `agregados` | Somatórias por tipo × escopo, nominal e corrigido; cada linha clicável para os casos que a compõem; nota de metodologia. |
| `Timeline` | `eventos[]` | Lista vertical semântica (`<ol>`), data à esquerda, marcador colorido do candidato, filtro por candidato/categoria (ilha leve ou CSS `:has`). |
| `PositionGrid` | `posicoes[]` | Por pauta: duas colunas com resumo + evidências (tipo: voto/ato/declaração/plano). |
| `PlanComparison` | `planos` | Por tema: citação literal + "p. N" com link para o PDF do TSE. |
| `GlossaryTerm` | `termo` | `<abbr>`/botão com tooltip acessível (foco e hover), definição com fonte. |
| `UpdatedAt` | `data` | "Dados atualizados em 7 de outubro de 2026". |
| `ThemeToggle` | — | Botão com `aria-pressed`, ícone sol/lua, grava preferência. |
| `SkipLink` | — | "Pular para o conteúdo", primeiro elemento focável. |
