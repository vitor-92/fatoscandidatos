# T5 — Séries via API (grupo A e parte do B)

Coleta: `npm run fetch:series` (scripts/fetch-series.ts + scripts/series-specs.ts), executada em 2026-10-07.

## Como os códigos foram conferidos
- **BCB SGS**: nomes conferidos no catálogo CKAN `dadosabertos.bcb.gov.br/api/3/action/package_search` (13762 dívida bruta governo geral % PIB metodologia 2008; 5793 NFSP sem desvalorização cambial % PIB 12 meses resultado primário setor público consolidado; 22707 balança comercial BPM6 saldo mensal; 22885 IDP mensal líquido). 3546 (reservas) e 3698 (câmbio média mensal) conferidos pela resposta da API e unidade; registrar como revisão humana leve.
- **Ipeadata**: catálogo completo baixado de `http://www.ipeadata.gov.br/api/odata4/Metadados` (3.606 séries) e filtrado por nome; cada código usado tem `url_humana` apontando para `Metadados('<código>')` com nome, unidade e fonte original.
- **IBGE SIDRA**: metadados em `servicodados.ibge.gov.br/api/v3/agregados/<tabela>/metadados` (5932 v6562 PIB a preços de mercado c11255/90707; 1737 v2266 IPCA número-índice; 5436 v5933 rendimento real habitual todos os trabalhos; 8888 v12606 PIM-PF indústria geral c544/129314).
- **Banco Mundial**: IDs WDI padrão.

## Decisões
- Séries do BCB com datas futuras (vigência) são cortadas na data da coleta.
- Ipeadata: séries com níveis territoriais filtradas para `NIVNOME == "Brasil"`.
- Resultado primário: sinal invertido (NFSP positiva = déficit) para exibir superávit como positivo.
- Desemprego: PME (até 2015) e PNAD Contínua (desde 2012) em séries separadas; não emendadas.
- Caged: Caged antigo (até 2019) e Novo Caged (desde 2020) separados.
- Carga tributária: Banco Mundial cobre só governo central (2010–2024); carga bruta total (Tesouro/Receita) não tem API — lacuna.
- EMBI+: série inativa no Ipeadata desde 2024.

## Lacunas
- Carga tributária bruta do governo geral (Tesouro Nacional) sem API: usado indicador do governo central do Banco Mundial.
- EMBI+ após 2024.
- PIB anual 1995 (SIDRA 5932 começa em 1996).
- Homicídios: transferido para T6 (endpoint grande do Ipeadata falhou por tempo).
