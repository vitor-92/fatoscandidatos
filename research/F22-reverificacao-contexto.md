# F2.2 — Re-verificação independente: dados de contexto

Data: 2026-10-07 · Escopo: `src/data/fatos/governos.json`, `src/data/glossario.json`, `src/data/eleicao-2026.json`, `src/data/choques.json`.
Método: reabertura de cada URL com curl (cache local), extração de texto (HTML, PDF via pdftotext, ZIP/CSV, JSON, UTF-16), busca de substring normalizada (sem acento, minúsculas, sem pontuação) e leitura do contexto ao redor de cada número, data, nome e atribuição. WebSearch indisponível nesta sessão; nenhuma fonte foi adicionada sem ter sido aberta.
Amostra: `random.seed(2026)`; `random.sample(ids, ceil(0,2·n))` sobre os ids de cada arquivo.

## Resultado por arquivo

| Arquivo | Itens | Amostra 20% | Falhas na amostra | Taxa | Revisão 100%? | Falhas no total (graves / leves) |
|---|---|---|---|---|---|---|
| fatos/governos.json | 99 | 20 | 8 | 40% | Sim (obrigatória) | 47 (12 / 35) |
| glossario.json | 58 | 12 | 0 | 0% | Sim (por prudência: 3 falhas nos itens da Tarefa 1) | 17 (1 / 16) |
| eleicao-2026.json | 10 datas · 2 chapas · 12 resultados · 16 fontes | 100% | 1 | — | Sim (pedido) | 1 (0 / 1) |
| choques.json | 9 | 100% | 0 | 0% | Sim (pedido) | 0 |

Amostra de governos (ids): lula1-quitacao-fmi-2005, bolsonaro-autonomia-banco-central-2021, bolsonaro-lei-estado-democratico-2021, bolsonaro-casa-verde-amarela-2021, lula3-fundo-amazonia-reativado-2023, lula1-agricultura-familiar-2006, lula2-politica-clima-2009, lula3-mais-medicos-2023, lula3-limite-salario-minimo-2024, lula3-isencao-ir-5-mil-2025, bolsonaro-orcamento-secreto-2022, lula3-desenrola-2023, lula3-regulamentacao-reforma-tributaria-2025, lula3-tributacao-fundos-offshores-2023, lula3-acordo-mercosul-ue-2026, bolsonaro-leilao-5g-2021, lula3-enchentes-rs-2024, lula3-bolsa-familia-2023, bolsonaro-bem-manutencao-emprego-2020, lula2-terra-legal-2009.
Amostra do glossário: competencia, organizacao-criminosa, resultado-primario, federacao-partidaria, deflacionar, foro-privilegiado, anpp, carga-tributaria, risco-pais, balanca-comercial, ipca, idp.

A amostra de governos saiu desbalanceada (11 Lula III, 5 Bolsonaro, 2 Lula I, 2 Lula II). Como a falha passou de 5%, os 99 itens foram revistos com o mesmo critério para os dois lados. Depois das correções, todas as críticas têm autor identificado. Itens com crítica: Lula 27 de 70 (39%), Bolsonaro 13 de 29 (45%).

Critério de falha: **grave** = afirmação factual sem sustentação ou errada. **Leve** = atribuição ausente, excesso de interpretação, data imprecisa ou rótulo que não está na fonte.

## Tarefa 1: entradas `nao_encontrado` / `inacessivel` de qa/trechos-outros.json

Foram reabertas as 30 entradas. Em todas o trecho está literalmente na página. As falhas do verificador automático vinham de limites técnicos, não dos dados:

| Causa | Entradas |
|---|---|
| PDF tratado como binário (UN DESA, FGV/CODACE ×2, ANA ×2, ONU A/RES/ES-11/1) | choques [0]–[3], [5], [6] |
| ZIP do TSE (consulta_cand_2026.zip, baixado e extraído; 5 trechos conferidos no CSV) | eleicao fontes[2]–[6] |
| CSV da OMS servido como octet-stream | governos [48].fontes[1] |
| Página do Planalto em UTF-16 (Lei 11.340) | governos [9].fontes[0] |
| HTTP 403 só para o user-agent do script (curl abre) | governos [20], [21], [56], [87] |
| Escapes `ç` em JSON do Ipeadata | glossário [28], [39], [44], [45] |
| Diferença de normalização / página dinâmica (abre com curl) | choques [7]; governos [39], [50], [72], [73], [78], [79]; glossário [31] |

Conferência semântica dessas entradas: choques OK; eleição OK; glossário 28, 44 e 45 com falha leve (corrigidos); governos 9, 21, 48, 72, 78 e 79 com falha leve e 87 com falha grave (corrigidos, ver abaixo).

## Correções aplicadas

### fatos/governos.json (47 itens alterados)
Graves:
- **bolsonaro-leilao-5g-2021**: o valor estava errado. A Agência Brasil corrigiu R$ 46,79 bi para **R$ 47,2 bi** (errata na própria página). O resultado foi corrigido, o trecho da errata foi adicionado e o título da fonte foi atualizado.
- **lula3-fundo-amazonia-reativado-2023**: "comitês extintos em 2019" não tinha fonte. O texto foi reescrito com base no Decreto 11.368 (CTFA/COFA), e uma fonte do Migalhas foi adicionada.
- **bolsonaro-fundo-amazonia-paralisado-2019**: nenhuma fonte ligava o Decreto 9.759 aos comitês do fundo. Título e resumo foram reescritos, separando os dois fatos. A mesma fonte do Migalhas foi adicionada.
- **lula1-reforma-previdencia-servidores-2003**: "Babá" e "todos fundaram o PSOL" não estão em O Globo. Segundo o jornal, só Heloísa Helena e Luciana Genro fundaram o PSOL.
- **lula2-pac-2007**: os 82% eram dos projetos previstos para 2010, não do período 2007–2010 (cujo total era R$ 657,4 bi). "Habitação e saneamento" não está no decreto. A crítica não tinha autor.
- **lula2-veto-fator-previdenciario-2010**: "criado em 1999" e "para desestimular aposentadorias precoces" não estão nas fontes. A crítica foi refeita com base no Congresso em Foco, e 2 trechos foram adicionados.
- **lula2-reducao-ipi-crise-2008**: "reduziu", "em resposta à crise" e "prorrogada" não têm fonte. O resultado (PIB de 2010) sugeria causalidade e foi removido junto com a fonte correspondente. O título agora diz "alterou alíquotas".
- **bolsonaro-decretos-armas-2019**: "o governo seguinte revogou os decretos" era inexato. O Decreto 11.615 revogou dispositivos dos Decretos 9.847 e 10.030 e a íntegra do 9.981. Foi adicionada fonte do Planalto.
- **bolsonaro-novo-fundeb-2020**: "permanente" não está na fonte. O texto foi reescrito com base na EC 108, que foi adicionada como fonte.
- **lula3-arcabouco-fiscal-2023**: "substituiu o teto" não está na LC 200, e o déficit de 2023 aparecia como resultado de uma lei cujos limites valem a partir de 2024. O texto foi reescrito.
- **lula3-nova-industria-brasil-2024**: "BNDES, Finep e Embrapii" não está na fonte. A fonte fala em R$ 300 bi em financiamentos e subsídios.
- **lula3-fraude-inss-operacao-sem-desconto-2025**: o presidente do INSS foi **afastado**, não "demitido". Foram adicionados a data (23/4/2025) e o nome da operação, com trecho da Band, e a diretora da CGU foi nomeada.

Leves (atribuição, rótulo ou excesso menor): lula1-luz-para-todos, lula1-credito-consignado, lula1-lei-falencias, lula1-lei-maria-da-penha, lula1-farmacia-popular (+Decreto 5.090), lula1-mensalao, lula1-minustah, lula2-minha-casa-minha-vida, lula2-institutos-federais, lula2-licenca-compulsoria-efavirenz, lula2-fundo-amazonia, lula2-estatuto-igualdade-racial, lula2-fundo-soberano, lula2-declaracao-teera (data_inicio → 2010-05), bolsonaro-casa-verde-amarela ("sucedeu o MCMV" sem fonte), bolsonaro-pandemia-covid, bolsonaro-cpi-covid, bolsonaro-pec-kamikaze (lista completa dos R$ 41,25 bi), bolsonaro-saida-celac (+fonte para data_fim), bolsonaro-lei-ferrovias (autorizações anteriores à lei), bolsonaro-acordo-mercosul-ue-2019, lula3-limite-salario-minimo (crítica com autor + 3 trechos), lula3-isencao-ir (estimativas "segundo o governo" + 2 trechos), lula3-bolsa-familia (nota do Ipea: o efeito das transferências perdeu força em 2023–2024 + 2 trechos), lula3-tributacao-fundos-offshores ("fundos exclusivos/offshores" não estão na lei), lula3-acordo-mercosul-ue-2026 (+Politico para Assunção), lula3-reforma-tributaria, lula3-novo-pac, lula3-pe-de-meia, lula3-farmacia-popular-gratuita, lula3-valorizacao-salario-minimo (ganho real limitado a 2,5%), lula3-cop30, lula3-intervencao-df, lula3-decreto-armas, lula3-reforma-ensino-medio.

Todas as 16 fontes novas foram conferidas por substring na página aberta e estão OK.

### glossario.json (17 termos)
- Grave: **coligacao**. "Desde 2021" estava errado: a vedação nas proporcionais vem da EC 97/2017.
- Leves: inquerito, prescricao (pena máxima × pena aplicada), improbidade-administrativa (faltava "doloso"), rachadinha, selic, rendimento-medio-real, cambio, fbcf, caged (fonte trocada para metadados do Ipeadata), arcabouco-fiscal, teto-de-gastos, ideb, prodes, taxa-de-desocupacao ("medida oficial" não está na fonte), linha-de-pobreza e extrema-pobreza ("Banco Mundial" e "extrema pobreza" não estavam na fonte do Ipea; fonte trocada para o factsheet do Banco Mundial de 5/6/2025, aberto).

### eleicao-2026.json
- Os 12 resultados do 1º turno (votos, % de válidos e partido) conferem com `br-c0001-e006257-u.json` de resultados.tse.jus.br (totalização finalizada em 05/10/2026). Comparecimento, abstenção, brancos e nulos também conferem.
- Chapas, números, vices, partidos e a coligação "Brasil Pronto pra Mais" conferem com o mesmo JSON e com consulta_cand_2026.zip.
- Calendário: todas as datas conferem com Lei 9.504, CF, EC 111 e Agência Brasil.
- Corrigido (leve): fontes[10] (CF art. 77) citava a redação original de 1988 ("noventa dias antes"), que está riscada no Planalto. Foi trocada pela redação vigente (EC 16/1997, primeiro e último domingo de outubro).

### choques.json
Os 9 choques conferem, inclusive as afirmações fora do trecho: retomada dos preços de commodities (UN DESA), queda de 3,8% do PIB em 2008–09 e de 8,6% em 2014–16 (CODACE), ESPII em 30/1/2020 (OPAS), número e data da EO 14323, prazo de 7 dias e Anexo I. Nada foi alterado.

## Itens para revisão humana
1. **Fundo Amazônia (bolsonaro-…-paralisado-2019 e lula3-…-reativado-2023)**: a ligação explícita entre o Decreto 9.759/2019 e a extinção de COFA/CTFA só foi encontrada na Wikipédia. Uma fonte primária (BNDES/MMA ou a decisão da ADO 59 no STF) permitiria restaurá-la.
2. **lula2-reducao-ipi-crise-2008**: falta fonte de dez/2008 que diga que o decreto *reduziu* o IPI como resposta à crise. Sem ela, o item ficou só descritivo.
3. **lula3-tributacao-fundos-offshores-2023**: os rótulos "fundos exclusivos" e "offshores" saíram por não estarem na lei. Podem voltar com fonte jornalística ou da Receita.
4. **Glossário selic, cambio e rendimento-medio-real**: as definições ficaram fiéis às fontes, mas menos didáticas ("taxa básica de juros", "preço da moeda estrangeira", "corrigido pela inflação" não estão nas fontes abertas). Convém buscar páginas do BCB/IBGE que digam isso.
5. **teto-de-gastos / arcabouco-fiscal**: se quiserem dizer que um substituiu o outro, a fonte é o art. 9º da EC 126/2022 (Planalto, aberto pelo revisor).
6. **lula1-luz-para-todos-2003**: não foi encontrado em fonte aberta o total de beneficiados até 2010. O número atual vai até 2017.
7. **bolsonaro-escolas-civico-militares-2019**: o Planalto registra "Revogado pelo Decreto nº 10.611, de 2023". O número parece inconsistente com 2023 e vale conferir no DOU.
8. **data_publicacao incompletas** (só o ano) em fontes de lula3-pe-de-meia (CUT), lula3-marco-temporal (Poder360) e lula3-cop30 (ONU News). Datas prováveis indicadas por um revisor: 2025-02-13, 2023-12-14 e 2025-11-22. Não foram aplicadas.
9. **qa/trechos-outros.json** está desatualizado em relação a esta revisão (não foi sobrescrito, por instrução). O verificador automático (`scripts/verify-trechos.ts`) não trata PDF, ZIP, UTF-16 nem escapes JSON, o que gera falsos negativos.
10. **Profundidade**: governos têm 70 itens Lula (I+II+III) e 29 Bolsonaro, conforme já registrado em `docs/DECISOES.md`. A proporção de críticas por item é parecida (39% × 45%).

## Validação
`npm run validate:data`: 55 arquivos · 0 erros · 0 avisos.
