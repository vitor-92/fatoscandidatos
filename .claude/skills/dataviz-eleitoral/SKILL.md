---
name: dataviz-eleitoral
description: Use when building any chart, stat tile or data table for the Fatos Candidatos site — time series with shaded presidential terms, shock annotations, same-scale comparisons, source footer, accessible table toggle, React islands with client:visible. Derived from the bundled dataviz skill; load that one too.
---

# Dataviz eleitoral

Carregue também o skill `dataviz` (método geral). Este skill fixa os parâmetros do projeto.

## Forma
| Dado | Forma |
|---|---|
| Série anual/mensal 1995–2026 | **Linha** 2 px, cor neutra de tinta (`--ink-2`), com **faixas de mandato** sombreadas atrás |
| Média por mandato | **Colunas** (≤ 24 px, ponta arredondada 4 px) — uma por mandato, Lula I/II/III em `--c-lula`, Bolsonaro em `--c-flavio`, demais mandatos em cinza `--axis` |
| Somatória de valores por tipo | Barras horizontais por tipo; **um gráfico por escopo**, nunca empilhar escopos; números com rótulo na ponta |
| Um número de destaque | Stat tile (rótulo, valor, período, fonte) — não gráfico |

## Faixas de mandato
- Fonte: `src/data/mandatos.json`. Faixa = retângulo do início ao fim do mandato.
- Lula I/II/III: `--c-lula-wash`; Bolsonaro: `--c-flavio-wash`; demais (FHC, Dilma, Temer): cinza muito claro alternado (`--line` com 40%).
- Rótulo do mandato no topo da faixa (texto `--ink-2`, 12 px), ex.: "Lula I", "Bolsonaro".
- Uma única escala Y; nunca eixo duplo.

## Anotações de choques (obrigatórias quando caem no período)
Linha vertical hairline + rótulo curto: "Crise global 2008", "Recessão 2015–16" (faixa), "Pandemia 2020", "Guerra na Ucrânia 2022", "Boom de commodities 2003–11" (faixa leve no topo). Fonte das datas em `src/data/choques.json`.

## Regras
- Mesma escala Y quando dois gráficos são comparados lado a lado.
- Eixo Y começa em zero para colunas; linhas podem não começar em zero, mas a escala é a mesma para todos os mandatos.
- Valores monetários sempre reais (deflacionados) com unidade "R$ de AAAA".
- Rodapé do gráfico (texto 12 px `--ink-2`): "Fonte: Órgão — série Código (coletado em DD/MM/AAAA)". Quebras de série como nota.
- Tooltip (crosshair) com período, valor formatado pt-BR, mandato.
- Botão "Ver tabela" (ou `<details>`) com tabela equivalente completa; a tabela é renderizada no HTML estático (SEO + sem JS).
- Ilha React com `client:visible`; o HTML estático já mostra a tabela-resumo por mandato, então a página é útil sem JS.
- Paleta: só os tokens do skill `design-sistema-site`. Novo par/categoria → rodar `node <dataviz>/scripts/validate_palette.js "<hex,...>" --mode light|dark`.
- Recharts: `ResponsiveContainer`, `ReferenceArea` para faixas, `ReferenceLine` para choques, `isAnimationActive={false}` se `prefers-reduced-motion`.
- Conferir no screenshot: rótulos que colidem, faixas ilegíveis em 390 px (no mobile, rótulos de mandato podem virar abreviação: "L1", "B" com legenda).
