# Pontos de partida para códigos de séries

ATENÇÃO: códigos abaixo são **candidatos a verificar**. Antes de usar, confirmar nome/unidade nos metadados da própria API e registrar a URL de metadados em `fonte.url_humana`. Se o nome não bater, procurar o código correto.

## BCB SGS (verificar)
| Indicador | Código candidato |
|---|---|
| IPCA variação mensal | 433 |
| Meta Selic (definida pelo Copom) | 432 |
| Selic acumulada no mês anualizada | 4189 |
| Câmbio R$/US$ venda (diário) / média mensal | 1 / 3698 |
| Reservas internacionais (US$ mi, mensal) | 3546 |
| Dívida bruta do governo geral % PIB (metodologia 2008) | 13762 |
| Resultado primário setor público consolidado % PIB (12 meses) | 5793 |
| PIB acumulado 12 meses em R$ | 4382 |
| Balança comercial | 22707 (saldo) |
| IDP (investimento direto no país) | 22885 |
| Produção industrial (índice) | 21859 |
| Salário mínimo nominal | 1619 |
| IBC-Br | 24363 |

Exemplo:
```
curl -s "https://api.bcb.gov.br/dados/serie/bcdata.sgs.433/dados?formato=json&dataInicial=01/01/1995&dataFinal=31/12/2026"
```
Metadados: não há endpoint JSON simples; confirmar o nome em `https://www3.bcb.gov.br/sgspub/localizarseries/localizarSeries.do?method=prepararTelaLocalizarSeries` ou via Ipeadata (que espelha várias séries BCB com nome e unidade: `.../Metadados?$filter=contains(SERNOME,'Selic')`).

## IBGE SIDRA (verificar)
| Indicador | Tabela/variável candidata |
|---|---|
| PIB variação real anual | t/6784 (v/9810? conferir) ou t/5932 trimestral |
| PIB per capita | t/6784 |
| IPCA número-índice / variação | t/1737 |
| Desocupação PNAD Contínua trimestral | t/4099 (v/4099) |
| Rendimento médio real habitual | t/5436 ou t/6390 |
| FBCF % PIB | Contas Nacionais t/1846 (investimento) |
| Gini (renda domiciliar per capita) | t/7435 |
| Pobreza (síntese indicadores sociais) | t/7864 / 8066 (SIS) |
| População estimada | t/6579 |

Metadados: `https://servicodados.ibge.gov.br/api/v3/agregados/6784/metadados`.

## World Bank (verificar)
| Indicador | ID |
|---|---|
| PIB crescimento real % | NY.GDP.MKTP.KD.ZG |
| PIB per capita US$ constantes | NY.GDP.PCAP.KD |
| Inflação (deflator/CPI) | FP.CPI.TOTL.ZG |
| FBCF % PIB | NE.GDI.FTOT.ZS |
| Gini | SI.POV.GINI |
| Pobreza US$ 2,15/dia (PPC 2017) | SI.POV.DDAY |
| Mortalidade infantil por mil | SP.DYN.IMRT.IN |
| Homicídios por 100 mil | VC.IHR.PSRC.P5 |
| Carga tributária % PIB (gov central) | GC.TAX.TOTL.GD.ZS |
| IDP entradas líquidas % PIB | BX.KLT.DINV.WD.GD.ZS |

Exemplo:
```
curl -s "https://api.worldbank.org/v2/country/BR/indicator/NY.GDP.MKTP.KD.ZG?format=json&per_page=100&date=1995:2026"
```

## Outras
- **PRODES Amazônia**: tabela de taxas em terrabrasilis.dpi.inpe.br/app/dashboard/deforestation/biomes/legal_amazon/rates (verificar endpoint de download).
- **Queimadas**: terrabrasilis.dpi.inpe.br/queimadas/situacao-atual/estatisticas/estatisticas_paises/.
- **SEEG** emissões: plataforma.seeg.eco.br (download).
- **IDH**: hdr.undp.org/data-center (API: `https://hdrdata.org/api/` — verificar) ou CSV.
- **IPC Transparência Internacional**: transparency.org/en/cpi (CSV anual).
- **Atlas da Violência**: ipea.gov.br/atlasviolencia/dados-series.
- **Bolsa Família**: aplicacoes.cidadania.gov.br/vis/data3 (VIS DATA) — séries mensais de famílias e valor.
- **IDEB**: inep.gov.br (planilhas por ano, Brasil total).
