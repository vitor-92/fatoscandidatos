# T6 — Séries anuais sem API simples (grupos B, C, D)

Coleta em 2026-10-07. Todos os arquivos brutos estão em `research/raw/series/` e os JSON em `src/data/series/<id>.json` são regenerados, sem rede, por:

```
npx tsx scripts/series-manual.ts            # todas
npx tsx scripts/series-manual.ts idh ideb_anos_iniciais   # só algumas
```

O conversor tem um leitor mínimo de `.xlsx` embutido (zip + XML, sem dependências). Nenhum dado foi transcrito à mão de PDF/HTML: todos são lidos dos arquivos baixados.

## Séries gravadas

| id | anos | bruto | URL exata baixada | Observação |
|---|---|---|---|---|
| prodes_amazonia | 1995–2025 | prodes_amazonia.json | https://terrabrasilis.dpi.inpe.br/app/prodes/dashboard/deforestation/files/rates2025.json | Endpoint achado no JS do painel (`Constants.FILE_RATES`). Soma das taxas das 9 UFs. Ano PRODES = ago/ano−1 a jul/ano. Valores conferem com os números divulgados (ex.: 2024 = 6.518 km²). |
| prodes_cerrado | 2001–2025 | prodes_cerrado.json (+ prodes_cerrado_periods.json) | https://terrabrasilis.dpi.inpe.br/app/prodes/dashboard/deforestation/files/data/prodes_cerrado.json | Soma dos incrementos no recorte "uf" (loi 1). Bienal até 2012: incremento do biênio ÷ 2 atribuído aos dois anos (documentado em `quebras`). 2023 = 11.011,7 km², 2025 = 7.235 km². |
| queimadas_focos | 1999–2025 | queimadas_focos.json | https://data.inpe.br/queimadas/estatisticas/media/estatistica/paises/brasil.json | A página terrabrasilis.dpi.inpe.br/queimadas/situacao-atual/estatisticas/estatisticas_paises/ redireciona para data.inpe.br/queimadas/estatisticas/?tipo=paises&item=brasil; o JSON é o que a página carrega. A página descreve a série como focos "detectados pelo satélite de referência" (o nome do satélite não aparece no JSON nem na página). 1998 excluído (começa em junho); 2026 excluído (ano em curso; 74.386 focos até 05/10). |
| emissoes_gee | 1995–2024 | emissoes_gee.json (+ emissoes_gee.query.json) | POST https://api.plataforma.seeg.eco.br/graphql (corpo em emissoes_gee.query.json) | API GraphQL usada pela plataforma SEEG (achada no JS). Coleção 13.0. Tipo "Emissão" (id 1) + gás "CO2e (t) GWP-AR5" (id 8), soma dos 5 setores. 2024 = 2.145,2 Mt, igual ao total "brasil.emissions" da própria resposta. |
| ideb_anos_iniciais / ideb_anos_finais / ideb_ensino_medio | 2005–2025 (bienal) | ideb_brasil.xlsx | https://download.inep.gov.br/ideb/resultados/divulgacao_brasil_ideb_2025.zip (xlsx extraído do zip) | Linha Brasil/Total, valores observados. Ideb 2025 já divulgado. Na aba Anos Finais o código de coluna de 2023 está vazio no cabeçalho, mas o rótulo "IDEB 2023" e o valor (5,0) existem — o conversor usa o rótulo. |
| cobertura_vacinal | 1995–2022 | cobertura_vacinal.html (+ cobertura_vacinal.post.txt) | POST http://tabnet.datasus.gov.br/cgi/webtabx.exe?bd_pni/cpnibr.def (formulário em http://tabnet.datasus.gov.br/cgi/dhdat.exe?bd_pni/cpnibr.def) | Vacina escolhida: **poliomielite em menores de 1 ano** — única série contínua e estável 1994–2022 no TabNet. Tríplice viral D1 começa em 2000 (1999 tem valor espúrio de 6.692%); DTP tem 2002 = 44,7% e 2003 = 1,4% por causa da troca pela tetravalente. |
| mortes_intervencao_policial | 2014–2025 | fbsp_anuario_2026.xlsx, fbsp_anuario_2025.xlsx | https://forumseguranca.org.br/wp-content/uploads/2026/07/anuario-2026.xlsx e https://forumseguranca.org.br/wp-content/uploads/2025/09/anuario-2025.xlsx | 2016–2025: aba P03 do 20º Anuário (2026). 2014–2015: aba P03 do 19º Anuário (2025). Revisões entre edições anotadas em `quebras`. Conferido: 2025 = 6.602 também na Tabela 08 (Brasil). |
| populacao_carceraria | 2000–2025 | fbsp_anuario_2026.xlsx | idem (aba T75) | Tabela 75 do 20º Anuário, fonte SISDEPEN/MJSP; total = sistema penitenciário + custódia das polícias. 2025 = 964.668 pessoas. |
| ipc_transparencia | 2012–2025 | ipc_transparencia.xlsx | https://images.transparencycdn.org/images/CPI2025_Results.xlsx | Aba "CPI Timeseries 2012 - 2025". Anos < 2012 (escala 0–10) **não** incluídos. |
| idh | 1995–2023 | idh.csv | https://hdr.undp.org/sites/default/files/2025_HDR/HDR25_Composite_indices_complete_time_series.csv | HDR 2025 (dados até 2023); link obtido em https://hdr.undp.org/data-center/documentation-and-downloads. |
| homicidios | 1995–2024 | homicidios.html | http://www.ipeadata.gov.br/ExibeSerieR.aspx?stub=1&serid=1611149422&MINDATA=1979&MAXDATA=2025&TNIVID=0&TPAID=1&module=R | Ver "Fontes descartadas". Série AVIOL12_THOMIC (Atlas da Violência), nível Brasil, atualizada em 08/07/2026. |

## Fontes consultadas e descartadas
- **Ipeadata OData `ValoresSerie(SERCODIGO='AVIOL12_THOMIC')`**: download completo com `curl --max-time 900` terminou com erro 56 (conexão encerrada pelo servidor); consultas com `$filter`/`$top` não responderam em 120 s. Os metadados (`Metadados('AVIOL12_THOMIC')`) responderam e trazem os links de desagregação; usou-se o link oficial "Brasil" (ExibeSerieR, TNIVID=0), que é a mesma série.
- **Metadados do Ipeadata para AVIOL12_THOMIC**: o comentário cita códigos CID de suicídio (E950–E959; X60–X84), aparentemente copiados de outra série; o nome ("Taxa de homicídios (100.000 Habitantes)") e os valores (ex.: 1980 = 11,69; 2017 = 32,1) são de homicídios. Registrado em `observacoes`.
- **ipea.gov.br/atlasviolencia/dados-series**: retorna 404 (site reescrito em Next.js); a API `https://www.ipea.gov.br/dados-api` só expõe `/chart/home` sem documentação pública.
- **TabNet `pni/cnv/cpniuf.def`**: "Arquivo DEF não encontrado"; usada a base `bd_pni/cpnibr.def`.
- **Sinopses do Censo da Educação Superior (Inep)**: ver Lacunas.

## Decisões
- `coletado_em` = 2026-10-07 em todas (data do download dos brutos; o conversor não baixa nada).
- Corte inicial 1995 (`ANO_MIN`) aplicado a todas; séries que começam depois (Cerrado 2001, IDEB 2005, IPC 2012, FBSP 2014) ficam com o início da fonte.
- Agregação por mandato: `ultimo` para população carcerária (estoque); `media` para as demais (taxas, fluxos anuais, índices).
- `maior_melhor`: `null` para população carcerária (neutro); `false` para desmatamento, focos, emissões, homicídios e mortes por intervenção policial; `true` para IDEB, IDH, IPC e cobertura vacinal.
- Cerrado bienal (2001–2012): média anual do biênio (÷ 2), documentada em `quebras`, em vez de deixar anos vazios — permite média por mandato, mas os valores não são medições anuais.

## Lacunas
- **matriculas_superior — não gravada.** As sinopses do Censo da Educação Superior estão em formatos heterogêneos por ano (`.xls` 1995–1996, PDFs 1997–2000, zips 2001–2024) e cada zip recente tem ~400 MB (o de 2024 tem 397 MB e contém apenas o próprio ano). O Ipeadata não respondeu à busca de metadados. Não houve tempo/orçamento para baixar e extrair ~30 arquivos. Caminho sugerido: baixar os zips 2009–2024 de https://www.gov.br/inep/pt-br/acesso-a-informacao/dados-abertos/sinopses-estatisticas/educacao-superior (tabela 1.1, total de matrículas de graduação) e os .xls/.pdf de 1995–2008.
- **cobertura_vacinal 2023+**: não está no TabNet (nota do próprio TabNet: "Os dados a partir de 2023 encontram-se disponíveis nos painéis de COBERTURA VACINAL"); o painel do Ministério da Saúde não tem endpoint de download simples. Série gravada termina em 2022.
- **mortes_intervencao_policial 2013**: não consta nas planilhas das edições 2025 e 2026 do Anuário; exigiria edições antigas (PDF), com risco de mistura de revisões.
- **prodes_amazonia 2025**: o arquivo não informa se 2025 é taxa estimada ou consolidada; a busca na web para confirmar não estava disponível nesta sessão (limite de buscas atingido).
- **queimadas_focos**: o nome do satélite de referência (AQUA_M-T) não foi confirmado em página aberta nesta sessão; a página só diz "satélite de referência".
- **idh 2024**: HDR 2025 vai até 2023; nenhum relatório mais recente na página de downloads em 2026-10-07.

## Itens com fonte única / contestados
- mortes_intervencao_policial e populacao_carceraria: fonte única (FBSP), mas é a compilação de referência a partir de dados oficiais (secretarias estaduais; SISDEPEN/MJSP).
