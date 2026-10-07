# F5.3 — Correções da revisão editorial: dados de contexto

- Data: 07/10/2026
- Escopo: `src/data/fatos/governos.json`, `src/data/eleicao-2026.json`, `src/data/glossario.json`, `src/data/choques.json`, campos de texto (`nome`, `unidade`, `observacoes`, `quebras`) de `src/data/series/*.json` e os textos correspondentes em `scripts/series-specs.ts` e `scripts/series-manual.ts`.
- Regras aplicadas: `research/REGRAS-CORRECAO-F53.md`. Relatório de origem: `research/F53-revisao-editorial.md`.
- Validação: `npm run validate:data` → **55 arquivos · 0 erros · 7 avisos**. Os 7 avisos são trechos com mais de 300 caracteres (limite do schema: 600). Todos são recortes literais do arquivo de taxas do PRODES (ver item A18).
- Conferência de trechos: rodei `scripts/verify-trechos.ts` nos quatro arquivos JSON, com saída fora do repositório. Todas as fontes novas ou alteradas que são HTML ou JSON foram encontradas. As duas fontes em PDF (Anuário do FBSP) foram conferidas à mão com `pdftotext`. As demais falhas já existiam: PDFs e ZIPs que o script não lê, HTTP 403 em MEC, Bem Paraná e Band, e o metadado do Ipeadata.
- Não fiz commit.

## Itens ALTA

| Item | ID | O que foi feito |
|---|---|---|
| A19 | `lula3-decreto-armas-2023` | Conferi a fonte primária, o 19º Anuário Brasileiro de Segurança Pública (FBSP, `forumseguranca.org.br/wp-content/uploads/2025/07/anuario-2025.pdf`, Tabela 74 e artigo "Freio de arrumação"). Os CR concedidos a CACs foram **329.493 em 2022**, **272 em 2023** e **67.859 em 2024**, queda de 79,4% em relação a 2022 (67.859 ÷ 329.493 = 0,206). O número de 2023 é baixo porque as atividades do segmento ficaram suspensas pelo Decreto 11.366. O Poder360 é incoerente: o subtítulo fala em "78.143 novos CRs" em 2022 e o corpo, em 329.493. Por isso a matéria saiu das fontes, e o texto passou a citar o Anuário (2 trechos) e o Decreto 11.366 (Planalto, 2 trechos). O resumo deixou de depender do Poder360. |
| A20 | `lula3-fraude-inss-operacao-sem-desconto-2025` | Retirei "acusados de causar prejuízos de até R$ 6,3 bilhões". O texto agora diz: "Entidades investigadas descontaram cerca de R$ 6,3 bilhões entre 2019 e 2024 (...); a CGU ressalvou que nem todo o valor é necessariamente irregular". A fonte é a Agência Brasil de 23/04/2025, com a fala do ministro da CGU: "seria precipitado dizer que todo este montante é ilegal". Saiu a fonte da Band que falava em "prejuízos". Entrou um trecho da Agência Brasil sobre o afastamento cautelar de Stefanutto, igual ao termo usado em /justica (M36). A Agência Senado, que noticiava um depoimento na CPMI e não uma decisão do órgão, foi reclassificada de `primaria` para `secundaria` (regra 6). |
| A18 | `bolsonaro-desmatamento-amazonia-2019-2022` e `lula3-desmatamento-amazonia-2023-2025` | Os dois itens passaram a usar a mesma fonte e a mesma metodologia da série `prodes_amazonia.json`: o arquivo de taxas do painel TerraBrasilis/INPE (`rates2025.json`, atualizado em 07/08/2026), somando as 9 UFs. Bolsonaro: 10.129 km² (2019), 10.851 (2020), 13.038 (2021, maior desde 2006) e 11.594 (2022). Lula III: 9.064 (2023), 6.518 (2024) e 5.731 (2025, a 3ª menor da série). As variações foram calculadas a partir da série. **O Imazon saiu do resumo e do resultado.** A matéria da Agência Brasil sobre o Imazon ficou só como fonte da crítica "costumava desacreditar dados". O título de Bolsonaro mudou para "Desmatamento na Amazônia subiu até 2021 e caiu em 2022 (Prodes)". As estimativas de novembro (9.762, 11.088, 13.235, 6.288, 5.796) foram substituídas pelos valores do painel nos dois itens. Cada ano citado tem um trecho literal (recorte JSON do período, com as áreas por UF). No item de Lula, o Deter foi mantido com a ressalva "que não substitui a taxa do Prodes". |
| A16 | `bolsonaro-pec-kamikaze-2022` | Novo título: "EC 123/2022 reconheceu estado de emergência e ampliou benefícios sociais". A observação eleitoral continua em `critica`, atribuída à Agência Senado, como no item `lula1-bolsa-familia-2004`. |
| A17 | `bolsonaro-pandemia-covid-2020` | O item foi reformulado como "Resposta federal à pandemia de Covid-19 (2020–2022)". **Resumo:** mortes como contexto (691 mil até 12/12/2022, Ministério da Saúde via Agência Brasil). Medidas: Auxílio Emergencial e BEm (itens próprios), adesão ao Covax Facility (MP 1.003/2020 → Lei 14.121/2021), Lei 14.124/2021 (aquisição de vacinas) e Lei 14.125/2021 (responsabilidade civil); todas as leis com fonte no Planalto. **Resultado:** 495,4 milhões de doses aplicadas até 12/12/2022 (181,1 mi de 1ª dose, 163,6 mi de 2ª e 5 mi de dose única), segundo a mesma matéria da Agência Brasil já citada, mais a série da OMS. **Crítica:** a coluna do g1 (fonte única de colunista) foi trocada pelo depoimento de Carlos Murillo (Pfizer) à CPI da Pandemia em 13/05/2021, segundo a Agência Senado: ofertas a partir de 14/08/2020 ficaram sem resposta, e o contrato só foi assinado em 19/03/2021. A versão contrária, dos senadores Marcos Rogério e Ciro Nogueira (falta de base legal antes da Lei 14.125/2021), ficou em `versoes_conflitantes`, com `contestado: true`. Não consegui baixar o relatório final da CPI: o servidor do Senado responde com uma página de verificação anti-robô. Por isso a fonte é a Agência Senado (secundária) e não o relatório. |

## Itens MÉDIA

| Item | ID / arquivo | O que foi feito |
|---|---|---|
| M31 | `lula2-reducao-ipi-crise-2008` | O dado atual já não traz o "Resultado" com o PIB de 2010. Nada a fazer. |
| M32 (regra 9) | `lula2-fundo-amazonia-2008` | O resultado agora diz que as fontes consultadas não medem o efeito do fundo e que a queda começou antes dele: a taxa já era de 12.911 km² no ciclo encerrado em julho de 2008 (TerraBrasilis, trecho novo). O dado da Fapesp de 2004–2012 foi mantido. |
| Regra 9 (outros) | `lula2-reuni-2007`; `bolsonaro-bem-manutencao-emprego-2020` | Reuni: incluí a frase "O período começa antes do Reuni, criado em 2007", porque a base é 2003. BEm: "10 milhões de empregos preservados" passou a ser atribuído como estimativa do Ministério da Economia. Os demais resultados dos dois lados já atribuem a avaliação à fonte. |
| M33 (regra 5) | `lula1-mensalao-2005` | "O detalhamento jurídico fica na trilha de casos jurídicos" foi trocado por "O caso jurídico é detalhado na página Justiça". A crítica de `bolsonaro-cpi-covid-2021` já tinha sido corrigida por outro agente. |
| M34 | `lula3-g20-rio-2024` | Agora diz "147 membros fundadores, entre eles 81 países (InfoMoney); a Argentina aderiu no mesmo dia, e a Agência Brasil passou a registrar 82 países". Essa é a mesma formulação do perfil. Entrou a fonte do InfoMoney, reaberta nesta execução. |
| M36 | `lula3-fraude-inss-...` | O texto usa "afastamento", como em /justica (ver A20). |
| M37 | `lula3-acordo-mercosul-ue-2026` | "O Congresso brasileiro promulgou o acordo" passou a "O Congresso Nacional aprovou o acordo provisório de comércio pelo Decreto Legislativo 14/2026, publicado em 17 de março". A fonte é a ficha do PDL 41/2026 na Câmara: "Transformado no Decreto Legislativo 14/2026. DOU 17/03/2026". Não localizei o número do decreto presidencial de promulgação e não incluí. |
| M20 | `glossario.json` | Três termos novos, com fonte primária: "Rejeição da denúncia" (CPP, art. 395), "Trancamento (de inquérito ou ação penal)" (CPP, art. 648, I; o termo aparece no art. 3º-B, IX) e "Reclamação (Rcl)" (CF, art. 102, I, l). O verbete "Arquivamento" agora explica que, no site, o status "Arquivado" também reúne denúncia rejeitada e ação trancada. O verbete "Habeas corpus" agora explica a concessão "de ofício", com trecho do Glossário Legislativo do Senado. |
| M40 | `choques.json` → `pandemia-covid-19` | **Mantive as datas da OMS** (30/01/2020 a 05/05/2023). Nenhuma fonte primária aberta sustenta o recorte "2020–2021" do briefing e da skill. As alternativas oficiais também não dão esse recorte: a ESPIN nacional vai de fev/2020 a mai/2022, e a calamidade pública do DL 6/2020 vale até dez/2020. A divergência com o briefing precisa ser registrada em `docs/DECISOES.md`, que está fora do meu escopo, e a página de Metodologia precisa ser alinhada. |
| M41 | séries `cobertura_vacinal`, `homicidios`, `emissoes_gee` (+ `series-manual.ts`) | Tirei do texto público os caminhos de arquivo em `research/raw/...` e as notas de apuração. As notas foram movidas para a seção "Notas técnicas" abaixo. |
| M42 | séries `ideb_*` (+ `series-manual.ts`) | Nova quebra: "Defasagem: o Ideb de um ano reflete a trajetória escolar dos alunos em anos anteriores, não apenas as políticas do ano da prova." |
| A15 | séries reais (+ `series-specs.ts`) | Li o último período nas APIs em 07/10/2026 e conferi com os valores gravados: a média de 2026 bate. IPCA (SIDRA 1737): último mês ago/2026. Salário mínimo real (Ipeadata GAC12_SALMINRE12): último mês ago/2026, com valor = R$ 1.621, o nominal. Rendimento (SIDRA 5436): último trimestre 2º tri/2026. Novas unidades: `R$ de ago/2026 (deflator Ipea)`, `R$ do 2º tri/2026 (valores reais, IBGE)`, `pontos, em valores de ago/2026 (IPCA)` e `R$ bilhões de ago/2026 (IPCA)`. As observações citam o mês e a data da coleta. Em `series-specs.ts` há um comentário pedindo para atualizar o mês a cada recoleta (o texto é fixo). |
| Regra 6/7 | `glossario.json`, `eleicao-2026.json`, `choques.json`, `governos.json` | Veículos padronizados: "Planalto" → "Presidência da República (Planalto)"; "Senado Federal (Senado Notícias)" e "Senado Federal – Legislação Federal" → "Senado Federal"; "TSE (resultados.tse.jus.br)" e "TSE (Portal de Dados Abertos)" → "TSE". Em `governos.json`, uma Agência Senado `primaria` passou a `secundaria` (INSS). As outras duas fontes do Senado com `primaria` (rejeição da CPMF pelo Senado e aprovação do relatório pela CPI) são notícias do órgão que decidiu e continuam `primaria`. |

## Itens BAIXA

- B11 `bolsonaro-leilao-5g-2021`: o título agora diz "R$ 47,2 bilhões", igual ao resultado.
- B20 `bolsonaro-cpi-covid-2021`: o título agora diz "CPI da Pandemia aprovou relatório que pede indiciamento de Bolsonaro". O item da pandemia também usa "CPI da Pandemia".
- B6 `eleicao-2026.json`: "Federação PSOL Rede" → "Federação PSOL REDE", grafia do TSE (`consulta_cand_2026`: "FEDERAÇÃO PSOL REDE (50-PSOL / 18-REDE)"). **Pendente:** o perfil (`fatos/lula.json`, "Psol-Rede") está fora do meu escopo.
- B22 `eleicao-2026.json`: siglas que não são acrônimos foram para caixa normal: Avante, Missão, Novo e Democrata. Acrônimos continuam em maiúsculas.
- B23 `eleicao-2026.json`: retirei a repetição "em 5 de janeiro" no evento da posse.
- B16 séries: datas ISO no texto passaram a dd/mm/aaaa (`ideb_*`, `idh`, `prodes_amazonia`, `queimadas_focos`). Saíram o "snapshot" e o nome de arquivo `brasil.json` do texto de queimadas. A URL do .xlsx saiu da quebra de `mortes_intervencao_policial`.
- B17 `emissoes_gee`: "CO2e" → "CO₂e" na unidade.

## Consistência entre os arquivos gerados e os scripts

- Séries manuais: rodei `npx tsx scripts/series-manual.ts` depois da edição. Os 13 JSON regenerados ficaram **idênticos byte a byte** aos editados. Os `dados` não mudaram.
- Séries de API: editei o JSON e o texto em `series-specs.ts`. Não rodei `fetch-series`, porque recoletar alteraria os `dados`. O script de edição conferiu que `dados` ficou igual antes e depois em todas as séries tocadas.

## Pendências fora do escopo (para outros agentes ou para o editor)

1. A21 (Desenrola): `governos.json` usa o número oficial do Ministério da Fazenda (15,06 milhões de pessoas, via Agência Brasil). O perfil `fatos/lula.json` usa 15,5 milhões (Poder360) e precisa ser alinhado.
2. M40: registrar em `docs/DECISOES.md` que o choque da pandemia segue as datas da OMS (2020–2023) e alinhar `metodologia.astro`, a skill e o briefing ("2020–2021").
3. M2: o rótulo "parcial (jan–ago)" do ano corrente nas médias é gerado em `src/lib/indicador.ts`/templates e não foi alterado.
4. Os trechos do PRODES (JSON) geram 7 avisos de "trecho > 300 caracteres". Mantive assim de propósito: o trecho precisa ter as áreas das 9 UFs para que a soma possa ser conferida.
5. A Agência Senado (secundária) sustenta a crítica de A17. Se o relatório final da CPI ficar acessível (o `legis.senado.leg.br/sdleg-getter` bloqueia acesso automatizado), vale acrescentá-lo como fonte primária.

## Notas técnicas removidas do texto público (regra 5)

- `homicidios`: o endpoint OData `ValoresSerie` do Ipeadata não respondeu em 15 min. A coleta usou a visualização oficial do Ipeadata filtrada para o nível Brasil (HTML em `research/raw/series/homicidios.html`). O campo de comentário dos metadados do Ipeadata para AVIOL12_THOMIC reproduz por engano códigos CID de suicídio (X60–X84); o nome e os valores correspondem à taxa de homicídios.
- `cobertura_vacinal`: consulta POST do TabNet gravada em `research/raw/series/cobertura_vacinal.post.txt`; resposta em `cobertura_vacinal.html`.
- `emissoes_gee`: consulta GraphQL (POST) ao SEEG gravada em `research/raw/series/emissoes_gee.query.json`; resposta em `emissoes_gee.json`.
- `queimadas_focos`: arquivo `brasil.json` do Programa Queimadas, baixado em 06/10/2026.
- `mortes_intervencao_policial`: 2014–2015 vêm de `https://forumseguranca.org.br/wp-content/uploads/2025/09/anuario-2025.xlsx`.
