---
name: analise-comparativa-governos
description: Use when comparing indicators or actions across Brazilian presidential terms (FHC, Lula I/II/III, Dilma, Temer, Bolsonaro) for Fatos Candidatos — term periods, exogenous shocks, standard caveats, anti-cherry-picking rules, how to write the reading paragraph.
---

# Análise comparativa de governos

## Períodos (anos de calendário para médias)
| Mandato | Período | Anos usados na média |
|---|---|---|
| FHC I | 1995-01-01 a 1998-12-31 | 1995–1998 |
| FHC II | 1999-01-01 a 2002-12-31 | 1999–2002 |
| Lula I | 2003-01-01 a 2006-12-31 | 2003–2006 |
| Lula II | 2007-01-01 a 2010-12-31 | 2007–2010 |
| Dilma I | 2011-01-01 a 2014-12-31 | 2011–2014 |
| Dilma II | 2015-01-01 a 2016-08-31 | 2015–2016 |
| Temer | 2016-08-31 a 2018-12-31 | 2017–2018 |
| Bolsonaro | 2019-01-01 a 2022-12-31 | 2019–2022 |
| Lula III | 2023-01-01 a — | 2023–último ano disponível (marcar "parcial") |
2016 fica com Dilma II (8 meses). Decisão registrada em `docs/DECISOES.md`.

## Choques exógenos (anotar em todo gráfico em que caem)
Boom de commodities (≈2003–2011) · Crise financeira global (set/2008–2009) · Recessão brasileira (2014T2–2016T4, datação do CODACE/FGV) · Pandemia de Covid-19 (2020–2021) · Guerra na Ucrânia e choque de energia/alimentos (2022) · Seca/crise hídrica (2014–2015, 2021) · Enchentes no RS (2024). Cada choque com fonte em `src/data/choques.json`.

## Regras anti-cherry-picking
1. Sempre a série completa 1995–2026; nunca começar/terminar no ponto conveniente.
2. Mostrar **média do mandato** e **variação ponta a ponta** lado a lado.
3. Mesmo indicador, mesma fonte, mesma metodologia para todos os mandatos.
4. Valores monetários reais; per capita quando população importa.
5. Defasagem: indicadores com efeito retardado (desmatamento PRODES, IDEB, mortalidade) — mencionar.
6. Herança: informar o valor no ano anterior ao início do mandato.
7. Mandato incompleto (Lula III) marcado "parcial, até AAAA".
8. Se o indicador é favorável a um governo, procurar e incluir o indicador da mesma área que pode ser desfavorável (ex.: PIB e dívida; desemprego e informalidade). Balanço por área.

## Parágrafo de leitura (template, 3 frases, ≤ 90 palavras)
1. **Fato**: "No governo Bolsonaro (2019–2022), a média de X foi A; nos governos Lula I e II (2003–2010), B e C; em Lula III (2023–AAAA, parcial), D [n]."
2. **Contexto**: "O período de ... foi marcado por [choque] [n]."
3. **Ressalva**: "Indicadores macroeconômicos dependem de fatores externos e de decisões anteriores; a comparação não mede, isoladamente, o efeito de cada governo."

## Ressalvas-padrão (usar na página de Metodologia e quando aplicável)
- Correlação temporal não é causalidade.
- Ciclo internacional e preços de commodities afetam fortemente o Brasil.
- Banco Central autônomo desde 2021 (LC 179/2021): Selic não é decisão do Executivo desde então.
- Mudanças metodológicas (PNAD, Caged) impedem comparação direta em alguns indicadores.
- Revisões de dados: valores podem mudar após a coleta (data de coleta exibida).

## O que fizeram (T8)
Formato de fato de governo: ação (lei/decreto/programa com número e data), objetivo declarado, resultado medido com fonte, crítica/controvérsia documentada quando houver. Mesmo número de itens por governo, distribuídos pelas mesmas áreas.
