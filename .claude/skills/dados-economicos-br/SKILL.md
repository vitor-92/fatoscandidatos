---
name: dados-economicos-br
description: Use when collecting, transforming or citing Brazilian economic/social/environmental time series for Fatos Candidatos — API endpoints (BCB SGS, IBGE SIDRA, Ipeadata, World Bank, INPE), how to find series codes, SerieIndicador format, IPCA deflation, term averages, series breaks.
---

# Dados econômicos do Brasil

## Regras
- Dado só entra se baixado de API/arquivo oficial nesta execução. Gravar `url_api` exata usada e `coletado_em`.
- Série completa **1995–último disponível** sempre que existir.
- Código da série confirmado na página humana da fonte (`url_humana`), não de memória.
- Script de coleta idempotente: `scripts/fetch-series.ts` (rodar `npm run fetch:series`). Cache em `src/data/series/<id>.json`, versionado.
- Se API falhar 3×: fonte alternativa (World Bank, Ipeadata espelha BCB/IBGE) e registrar em `docs/LACUNAS.md`.

## APIs (exemplos em `references/apis.md`)
- **BCB SGS**: `https://api.bcb.gov.br/dados/serie/bcdata.sgs.{cod}/dados?formato=json&dataInicial=01/01/1995&dataFinal=31/12/2026` (máx. 10 anos por chamada em séries diárias: fatiar). Página humana: `https://www3.bcb.gov.br/sgspub/` (busca por código).
- **IBGE SIDRA**: `https://apisidra.ibge.gov.br/values/t/{tabela}/n1/all/v/{variavel}/p/all` (+ `/c{cls}/{cat}`). Metadados: `https://servicodados.ibge.gov.br/api/v3/agregados/{tabela}/metadados`.
- **Ipeadata OData**: `http://www.ipeadata.gov.br/api/odata4/ValoresSerie(SERCODIGO='{cod}')`; metadados `.../Metadados('{cod}')`; busca `.../Metadados?$filter=contains(SERNOME,'termo')`.
- **World Bank**: `https://api.worldbank.org/v2/country/BR/indicator/{id}?format=json&per_page=100&date=1995:2026`.
- **INPE TerraBrasilis/PRODES**: taxas anuais em terrabrasilis.dpi.inpe.br (download CSV/JSON da página de taxas); queimadas: terrabrasilis.dpi.inpe.br/queimadas/portal (estatísticas por país/ano).
- **Tesouro**: tesourotransparente.gov.br (RTN, resultado primário); BCB SGS também tem séries fiscais (% PIB).

## Formato `SerieIndicador`
Ver briefing §11. `dados[].periodo`: `"2003"` (anual), `"2003-T1"` (trimestral), `"2003-01"` (mensal). `valor: null` se ausente (nunca 0 como substituto).

## Transformações (implementar em `src/lib/stats.ts`)
- **Anualização**: mensal → anual por média (taxas, câmbio) ou soma (fluxos: balança, IDP) ou dez/dez (inflação acumulada a partir de índice), conforme a natureza; registrar o método em `observacoes`.
- **Deflação pelo IPCA**: `valor_real = valor_nominal × (IPCA_índice_ref / IPCA_índice_t)`; índice: SGS 433 (variação mensal) encadeado, ou SIDRA tabela 1737 (número-índice). Ano de referência = último ano completo ou último mês disponível; rotular unidade "R$ de AAAA".
- **Per capita**: dividir pela população (SIDRA 6579 estimativas / World Bank SP.POP.TOTL).
- **Média do mandato**: média simples dos anos de calendário do mandato (Lula I = 2003–2006 etc.). Mandatos parciais (Dilma II, Temer) por ano majoritário; documentar.
- **Variação ponta a ponta**: último ano do mandato vs último ano do mandato anterior (ex.: 2010 vs 2002). Para Lula III, usar último dado disponível e marcar "parcial".
- Inflação acumulada do mandato: produto de (1 + taxa anual) − 1.

## Quebras de série (sempre exibir aviso)
- Desemprego: PME (6 regiões metropolitanas, até 2016) ≠ PNAD Contínua (nacional, desde 2012). Não emendar; mostrar as duas com aviso.
- Caged → Novo Caged (2020): mudança de captação (eSocial); comparação direta é imprecisa.
- PIB: revisões do IBGE (referência 2010); usar a série atual.
- Pobreza: linhas diferentes (US$ 2,15 / 3,65 / 6,85 PPC 2017 do Banco Mundial; ou linhas de 2021 PPC) — fixar uma e documentar.
- IDEB: bienal (anos ímpares).
- PRODES: ano-prodes = ago/ano-1 a jul/ano.
