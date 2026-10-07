ALTA pendentes: 0

# F5.3 — Revisão editorial de confirmação (2ª rodada)

- Data: 07/10/2026
- Base revisada: `dist/` gerado às 06:56 de 07/10/2026, já com as correções de `research/F53-correcoes-flavio.md`, `research/F53-correcoes-lula.md` e `research/F53-correcoes-contexto.md`. O texto visível foi extraído com `python -I` e `html.parser`, sem `<script>`, `<style>` e `<template>`.
- Critérios: os mesmos da 1ª rodada (`research/F53-revisao-editorial.md`), `research/REGRAS-CORRECAO-F53.md`, `.claude/skills/redacao-editorial` e `.claude/skills/checagem-fatos`.
- Modo somente leitura. Só este relatório foi criado. Não houve commit.

## Resumo

| Situação | Itens |
|---|---|
| ALTA da 1ª rodada resolvidos | 21 de 21. Em 4 deles (A9, A17, A20 e A2/M2) sobrou um resíduo, que este relatório classifica como MÉDIA. |
| ALTA da 1ª rodada não resolvidos | 0 |
| ALTA novos na varredura | 0 |
| MÉDIA novos relevantes | 17 (seção 3) |

O critério "zero itens ALTA" (briefing §9.3) está cumprido para o texto de `dist/` de 06:56.

---

## 1. Verificação dos 21 itens ALTA da 1ª rodada

| # | Página | Situação | Trecho atual (dist/) | Observação |
|---|---|---|---|---|
| A1 | index | **Resolvido** | `Caso "rachadinha" no gabinete da AlerjArquivado· fonte mais recente: 06/03/2026` … `Inquérito sobre repasse da Portugal Telecom…Investigado· fonte mais recente: 10/08/2017` | Todos os status da home, dos perfis e de /justica trazem a data (`StatusBadge.astro:36`). |
| A2 | index | **Resolvido** | `Os oito indicadores formam pares por área: crescimento e dívida, inflação e contas públicas, emprego e pobreza, ambiente e segurança.` Os blocos "Dívida bruta" (82,9) e "Resultado primário" (−0,9) estão presentes. | Resíduo MÉDIA: falta "parcial" em Lula III na home (N1). |
| A3 | index | **Resolvido** | `Partido, número, vice e votação do 1º turno: Tribunal Superior Eleitoral (resultados oficiais com 100% das seções). Detalhes e fontes em Eleição 2026.` | — |
| A4 | flavio-bolsonaro | **Resolvido** | `### Financiamento do BRB para compra de casa em Brasília (2021)` · `Em outubro de 2026, veículos informaram que a PF apura a operação…` | Sem "mansão" na voz do site, que só aparece em títulos de fontes. O item continua em Controvérsia, com contestação documentada (MPDFT e imprensa) e versão do candidato. |
| A5 | flavio-bolsonaro | **Resolvido** | `Posição· Política externa· 26 de maio de 2026 ### Reuniu-se com Donald Trump na Casa Branca em maio de 2026`; o item do USTR também virou `Posição`. | Controvérsias: Flávio 4 × Lula 3, pelo mesmo critério (regra 8). |
| A6 | flavio-bolsonaro / justica | **Resolvido** | Perfil e /justica: `O Intercept publicou que o pedido foi de US$ 24 milhões (cerca de R$ 134 milhões, segundo a BBC News Brasil); a TV Brasil, citando relatórios da PF, informou R$ 131 milhões.` | Os dois valores aparecem com atribuição nas duas páginas e na linha do tempo. |
| A7 | lula / flavio-bolsonaro | **Resolvido** | Os dois perfis e /posicoes trazem a mesma descrição: `projeto que reduz penas de condenados pelos atos de 8 de janeiro de 2023 e por crimes contra o Estado Democrático de Direito julgados pelo STF` | "golpista" só aparece em título de fonte (g1, CNN) e na citação do plano ("tentativa golpista"), entre aspas. |
| A8 | justica / index / lula | **Resolvido** | `Investigado· fonte mais recente: 10/08/2017` · `As fontes divergem sobre o valor citado: R$ 7 milhões, segundo a Agência Brasil, e US$ 7 milhões, segundo o Jornal do Brasil.` · `Não foi localizada informação pública posterior sobre arquivamento, denúncia ou outra decisão.` | A home e o perfil exibem a data de 2017. Nenhum valor entra na soma. "requer revisão" saiu do texto. |
| A9 | justica | **Resolvido em /justica (resíduo MÉDIA)** | `Status não confirmado em fonte primária: não foram localizadas a decisão de arquivamento, a data nem uma segunda fonte independente.` | Na home e no perfil, o caso aparece como `Arquivado· fonte mais recente: 21/06/2021`, sem a ressalva. Também entra na contagem "Arquivado 9" (N2). |
| A10 | justica | **Resolvido** | `#### Ricardo Salles: ação penal sobre exportação de madeira (Operação Akuanduba)` · `Segundo a PF e o MPF, houve organização criminosa…` | — |
| A11 | justica | **Resolvido** | `#### Abin: investigação sobre monitoramento de autoridades no governo Bolsonaro ("Abin paralela")` · `Segundo o relatório final da Polícia Federal…` | — |
| A12 | justica | **Resolvido** | `#### Jair Bolsonaro: inquérito sobre dados do cartão de vacinação` · `Segundo a Polícia Federal, que concluiu a investigação em 2024, Jair Bolsonaro cometeu…` · `03/2024 — Segundo a conclusão da PF, o ex-presidente cometeu…` | A conclusão é atribuída, e o arquivamento aparece no status. Opcional: trocar "cometeu" por "indiciou … por". Os casos de contexto não vão para /linha-do-tempo. |
| A13 | justica / metodologia | **Resolvido** | Metodologia: `…e o total de um esquema que a acusação diz que ele liderou.` / `O valor total de um esquema em que o candidato não foi acusado nunca é atribuído a ele…` Rachadinha: `Segundo a denúncia do MP-RJ, valor total desviado da Alerj pelo esquema que, segundo a acusação, Flávio Bolsonaro liderou` | A regra escrita é única e vale para os dois. Lula: Gripen, Frei Chico e MP 471 têm descrição atribuída. Angola (US$) e Janus (sem parcela de Lula) ficam fora. Quadrilhão (fonte: "teve participação", não "liderou") fica fora. Conferi no JSON (trecho da A Gazeta). |
| A14 | comparar | **Resolvido** | `Fonte: IBGE — Contas Nacionais Trimestrais: SIDRA 5932, variável 6562 … · coletado em 07/10/2026`. A tabela "Indicadores-chave" tem a coluna "Fonte". | — |
| A15 | comparar / economia / desenvolvimento | **Resolvido** | `R$ de ago/2026 (deflator Ipea)` · `R$ do 2º tri/2026 (valores reais, IBGE)` · `R$ bilhões de ago/2026 (IPCA)` · `pontos, em valores de ago/2026 (IPCA)` | — |
| A16 | comparar | **Resolvido** | `EC 123/2022 reconheceu estado de emergência e ampliou benefícios sociais`; a observação eleitoral ficou em "Críticas", atribuída à Agência Senado. | Mesmo tratamento do Bolsa Família de 2006 e da Lei 12.254/2010 ("ano eleitoral" em Críticas). |
| A17 | comparar | **Resolvido (resíduo MÉDIA)** | `Resposta federal à pandemia de Covid-19 (2020–2022)`, com as medidas (Covax, Leis 14.124 e 14.125), o resultado medido (495,4 milhões de doses) e a crítica do depoimento da Pfizer à CPI (Agência Senado). | Saiu o colunista. A versão contrária, gravada em `versoes_conflitantes` com `contestado: true`, **não aparece** em /comparar (N6). |
| A18 | comparar | **Resolvido** | `10.129 km² em 2019 … 13.038 km² em 2021 (alta de 20,2%), maior valor desde 2006, e 11.594 km² em 2022` / `9.064 km² em 2023 … 5.731 km² em 2025` | Mesma fonte (TerraBrasilis/PRODES) nos dois itens. Conferi as médias: 11.403 e 7.104 batem com a série. O Imazon saiu. |
| A19 | comparar | **Resolvido** | `329.493 certificados de registro (CR) de CACs em 2022, 272 em 2023, quando as atividades do segmento estavam em grande parte suspensas, e 67.859 em 2024, número 79,4% inferior ao de 2022.` | A conta confere (67.859 ÷ 329.493 = 0,206). |
| A20 | comparar / justica | **Resolvido (resíduo MÉDIA)** | Comparar: `Entidades investigadas descontaram cerca de R$ 6,3 bilhões … a CGU ressalvou que nem todo o valor é necessariamente irregular.` /justica (os dois lados): `…segundo os investigadores, só parte desse valor pode ter sido descontada ilegalmente.` | O valor tem agora a mesma natureza nas duas páginas ("descontado", e não "prejuízo"). A ressalva é atribuída à CGU numa página e aos "investigadores" na outra (N7). |
| A21 | lula / comparar | **Resolvido** | Perfil e comparar: `15,06 milhões de pessoas e renegociou R$ 53,07 bilhões em dívidas` (Fazenda, via Agência Brasil). | — |

---

## 2. ALTA novos na varredura

**Nenhum.** A varredura passou por todas as páginas de `dist/` (index, perfis, comparar, economia, desenvolvimento, justica, planos-de-governo, posicoes, linha-do-tempo, eleicao-2026, fontes, metodologia e sobre). Usei os mesmos critérios de ALTA e buscas dirigidas: "golpista", "mansão", "cometeu", "suposta", "prejuízo", "fraude", "propina", "ilegal", enums crus, datas ISO, notas internas ("trilha", "requer revisão", "HTTP", "research/") e placeholders.

Resultado da busca:
- Não sobrou nenhum termo valorativo na voz do site. "golpista" e "mansão" só aparecem em títulos de fontes ou em citações entre aspas.
- Não há acusação apresentada como condenação. As conclusões da PF e do MP estão atribuídas.
- Não há enum cru, data ISO nem nota interna no texto público.
- Os números conferidos estão coerentes: votos do 1º turno (soma dos válidos = 119.300.788; percentuais e comparecimento batem), PRODES, CACs, reajuste do salário mínimo de 2026 (1.621/1.518 = 6,79%) e somatória pessoal de Lula (R$ 32,1 milhões em 9 parcelas).
- Todos os indicadores têm fonte e data de coleta.

Três casos ficaram perto do limite e foram classificados como MÉDIA, pelo mesmo critério da 1ª rodada (fonte única → MÉDIA, salvo se combinada com status sem data):
- o caso MTST (N3);
- itens com fonte única sem selo fora dos perfis (N4);
- a versão contestada da pandemia, que não aparece em /comparar (N6).

---

## 3. MÉDIA novos relevantes (17)

| # | Página | Trecho (≤ 200 caracteres) | Motivo | Correção sugerida | Origem |
|---|---|---|---|---|---|
| N1 | index | `Dívida bruta % do PIB · fim do mandato … Lula III (até 2026) 82,9` (o mesmo vale para resultado primário e desemprego) | /comparar diz "(até 2026, parcial)" e explica a média com o ano corrente. A home não diz. A dívida "no fim do mandato" de Lula III é o valor de ago/2026. Resíduo de A2/M2. | Aplicar na home a mesma regra de `comparar.astro:64` ("até 2026, parcial") e a nota de rodapé. Na dívida, indicar o mês de referência. | `src/pages/index.astro:73` |
| N2 | index / lula | `Inquérito sobre palestras de LulaArquivado· fonte mais recente: 21/06/2021` | A ressalva "status não confirmado em fonte primária" só aparece em /justica. Na home e no perfil, o status vem como fato e entra no "Arquivado 9" do resumo. Resíduo de A9. | Criar um sinal visível no `StatusBadge` (por exemplo, o campo `status_confirmado: false` → "não confirmado") ou retirar o caso até haver a decisão (`docs/LACUNAS.md`). | `src/data/juridico/lula.json` → `lula-palestras-inquerito`; `src/components/StatusBadge.astro`; `src/pages/index.astro`; `src/components/CandidatePage.astro` |
| N3 | justica (também index, lula) | `Ocupação do triplex do Guarujá pelo MTST (2018)Arquivado· fonte mais recente: 01/09/2020` | As 3 fontes são do mesmo veículo (Consultor Jurídico), abaixo do limiar, e não há marcação. A data do badge (01/09/2020) vem de uma nota da defesa sobre o TRF1/Janus. A decisão de rejeição é de 03/02/2020. | Acrescentar a decisão da 6ª Vara Federal de Santos (primária) ou uma segunda fonte independente. Usar como `status_atualizado_em` a data da fonte que confirma este status. | `src/data/juridico/lula.json` → `lula-invasao-triplex-2018` |
| N4 | justica / comparar / linha-do-tempo | /justica: `Jair Bolsonaro: inelegibilidade decretada pelo TSE` (3 fontes, todas da Agência Brasil), MTST, Palestras. /comparar: `Leilão do 5G movimentou R$ 47,2 bilhões` (só Agência Brasil), `Plano Safra 2025/26…` (só Poder360) | O selo "Fonte única" só é renderizado nos cartões de fato dos perfis (Flávio 6, Lula 9). Os cartões de caso, os itens de governo e a linha do tempo não o exibem. A mesma condição recebe tratamento diferente conforme a página. | Aplicar a mesma regra do `FactCard` em `CaseCard.astro`, na lista de /comparar e em /linha-do-tempo, ou completar as fontes. | `src/components/CaseCard.astro`; `src/pages/comparar.astro:104,108`; `src/pages/linha-do-tempo.astro`; `fatos/governos.json` → `bolsonaro-leilao-5g-2021`, `lula3-plano-safra-2025`; `juridico/flavio.json` → `flavio-familia-jair-inelegibilidade-tse` |
| N5 | metodologia (também perfis) | `Limiar. Um fato entra com ao menos uma fonte primária ou duas fontes secundárias independentes. Itens apoiados em um único veículo … aparecem com o selo "Fonte única".` | A segunda frase contradiz a primeira e a skill ("Na dúvida, não publicar"). Há 15 fatos publicados abaixo do limiar. Alguns sustentam afirmações fortes: o "preço" da candidatura (Controvérsia), a "sabotagem" do Missão atribuída ao TSE, Gaza/"vitimismo" e a reação ao 1º turno. | Registrar a exceção em `docs/DECISOES.md` e reescrever a frase como exceção explícita ("Exceção: declarações datadas…"). Ou completar as fontes / mover para LACUNAS os itens de Controvérsia e Eleição 2026. | `src/pages/metodologia.astro`; `fatos/flavio.json` (`flavio-preco-candidatura-2025-12`, `flavio-filiacao-missao-incidente-2026`, `flavio-convencao-pl-2026` etc.); `fatos/lula.json` (`lula-reacao-primeiro-turno-2026` etc.) |
| N6 | comparar | `Críticas: Em depoimento à CPI da Pandemia em 13 de maio de 2021, o presidente da Pfizer … afirmou que o governo não aceitou nem rejeitou ofertas…` | O item tem `contestado: true` e a versão contrária (senadores Marcos Rogério e Ciro Nogueira, Agência Senado), mas `comparar.astro` não renderiza `versoes_conflitantes`. O `GovernoCard`, que renderiza, não é usado. A crítica aparece sem contraponto. | Renderizar "Informação contestada" nas listas de /comparar (reaproveitar `GovernoCard.astro:20-21`). | `src/pages/comparar.astro:104,108`; `fatos/governos.json` → `bolsonaro-pandemia-covid-2020` |
| N7 | comparar × justica | Comparar: `a CGU ressalvou que nem todo o valor é necessariamente irregular` × /justica: `segundo os investigadores, só parte desse valor pode ter sido descontada ilegalmente` | O mesmo número tem a ressalva atribuída a autores diferentes em cada página. Resíduo de A20. | Escolher uma formulação e uma atribuição (a fala do ministro da CGU, Agência Brasil de 23/04/2025, é a mais precisa) e repetir nos três registros. | `fatos/governos.json` → `lula3-fraude-inss-operacao-sem-desconto-2025`; `juridico/lula.json` → `lula-governo-inss-descontos-associativos`; `juridico/flavio.json` → `flavio-governo-inss-descontos-associativos-2019-2022` |
| N8 | justica | `Valor alegado pela acusação · Jair Bolsonaro: joias e presentes do acervo presidencial (Pet 11.645): R$ 6,8 milhões (2024). Valor somado dos itens que, segundo o relatório da PF…` | O tipo está errado. Não houve acusação (denúncia): é o valor do indiciamento da PF, e a PGR, titular da ação, pediu o arquivamento. Mesmo assim entra no total "alegado pela acusação" do escopo Família. Análogo a M25. | Não somar como "alegado pela acusação". Deixar o valor no texto ("valor apontado pela PF no indiciamento") ou criar um tipo próprio. | `juridico/flavio.json` → `flavio-familia-jair-joias-sauditas` |
| N9 | comparar | `Lula III · Lei 14.601/2023 recriou o Bolsa Família — Resultado: Segundo o IBGE … 8,6 milhões de pessoas saíram da pobreza em 2024…` | Usa como "resultado" do ato a queda agregada da pobreza (regra 9). A frase do Ipea, que relativiza, vem depois. | Abrir com "No período, …" e apresentar primeiro a avaliação atribuída do Ipea, ou usar um resultado do próprio programa (famílias e valor médio). | `fatos/governos.json` → `lula3-bolsa-familia-2023` |
| N10 | comparar | `Lula I · Estatuto do Desarmamento — Resultado: … homicídios por arma de fogo caíram de 39.325 em 2003 para 37.113 em 2004` · `Lula I · … FMI — Resultado: … reservas … US$ 288,6 bilhões em dezembro de 2010` | Resultados que sugerem causalidade favorável sem que a fonte a afirme (regra 9). As reservas de 2010 não são efeito da quitação de 2005. | Atribuir a relação, se o Mapa da Violência a fizer ("segundo o Mapa da Violência, a queda coincide com…"), ou usar "No período". No item do FMI, deixar só o dado de dez/2005 ou mover a série para contexto. | `fatos/governos.json` → `lula1-estatuto-desarmamento-2003`, `lula1-quitacao-fmi-2005` |
| N11 | comparar | `Críticas: Segundo reportagem do ABC do ABC (jul/2023) sobre o Anuário Brasileiro de Segurança Pública, os números refletem a série de flexibilizações normativas e o incentivo sistemático do governo anterior.` | Avaliação forte ("incentivo sistemático") apoiada em um veículo regional que reproduz o Anuário. O Anuário (primária) já é fonte do resultado. | Citar o trecho do próprio Anuário (FBSP) ou de veículo nacional, mantendo a atribuição. | `fatos/governos.json` → `bolsonaro-decretos-armas-2019` |
| N12 | lula / linha-do-tempo | `Carreira· Instituições· 2018 ### TSE rejeitou a candidatura de 2018 com base na Ficha Limpa` · linha do tempo: `2018 · Lula · Carreira` antes de `24/01/2018` | M11 continua pendente. O evento não tem data e fica fora de ordem na cronologia. | Data da decisão do TSE (sessão de 31/08/2018, concluída na madrugada de 01/09/2018), com fonte (TSE responde 403; usar Agência Brasil ou cópia arquivada). | `fatos/lula.json` → `lula-candidatura-2018-barrada` |
| N13 | economia / desenvolvimento | `Números: Taxa de juros Selic … Lula III (2023–2026; mandato em curso): 12,8` (o mesmo em desemprego, salário mínimo, câmbio, indústria e rendimento) | A linha "Números" omite que 2026 é parcial, embora a tabela do bloco marque "(parcial)". | Incluir "2026 parcial" no rótulo gerado. | `src/lib/indicador.ts:89-90` |
| N14 | justica | `Situação: Absolvição sumária … A defesa afirma que a decisão transitou em julgado.` ("Quadrilhão do PT") | O caráter definitivo do status depende só da afirmação da defesa. As três fontes são secundárias. | Confirmar o trânsito em fonte primária (JF-DF/TRF1) ou retirar a frase e manter só a absolvição datada. | `juridico/lula.json` → `lula-quadrilhao-pt` |
| N15 | justica | `Juscelino Filho: … Até 7 de outubro de 2026, não foi localizada decisão do STF…` com badge `fonte mais recente: 08/04/2025` · `Milton Ribeiro: investigado. Não foi localizada informação pública sobre a situação processual posterior a 5 de julho de 2022.` | Casos de contexto (um de cada lado) com status de 2022 e 2025. O de Juscelino diz ter sido checado em 2026 sem fonte de 2026, e lista entre as fontes a CNN com a previsão vencida ("deve ser julgada … até junho"). Resíduo de M27, nos dois lados. | Atualizar com o andamento público do STF (Inq/Pet) ou deixar só a data da última fonte, sem afirmar checagem em 2026. | `juridico/lula.json` → `lula-governo-juscelino-filho`; `juridico/flavio.json` → `flavio-governo-mec-pastores-milton-ribeiro` |
| N16 | flavio-bolsonaro | `### Formou-se em Direito, segundo a Agência Senado` | O curso específico se apoia em uma única fonte secundária. O TSE (primária) só informa "superior completo", por isso o item escapa do selo "Fonte única". | Acrescentar uma fonte independente para o curso (instituição, currículo oficial) ou reduzir a "declarou ao TSE ensino superior completo". | `fatos/flavio.json` → `flavio-formacao-direito` |
| N17 | comparar / justica | /comparar: `Lula III · Operação Sem Desconto … Resultado: … ressarcido R$ 2,82 bilhões … até 26 de dezembro de 2025` × /justica: `20/06/2026 — … cerca de R$ 2,83 bilhões em devoluções tiveram saque confirmado` | Dois balanços de datas diferentes, com números quase iguais e sem explicação. O leitor não sabe se o ressarcimento parou em 2025. | Usar o balanço mais recente nas duas páginas ou explicar a diferença (ressarcido × sacado). | `fatos/governos.json` → `lula3-fraude-inss-operacao-sem-desconto-2025`; `juridico/lula.json` → `lula-governo-inss-descontos-associativos` |

---

## 4. Observações

- **Bloqueio de publicação (B28, ainda pendente):** /sobre exibe `Responsável: {{PREENCHER — nome completo do mantenedor}}.` e `Contato para correções: {{PREENCHER — e-mail para correções}}.` A severidade é BAIXA pelo critério editorial, mas precisa ser preenchido antes do lançamento.
- **Lacunas já registradas pelos agentes de correção e confirmadas no texto atual (MÉDIA da 1ª rodada, sem mudança de severidade):**
  - M6: "preço", fonte única Al Jazeera;
  - M7: Missão, só Gazeta do Povo;
  - M16: PAC, só balanço do governo;
  - M30: defesa ausente em Palestras, Quadrilhão e CPI da Pandemia;
  - M37: número do decreto de promulgação do acordo Mercosul–UE;
  - M38: em "STF e instituições", a evidência de Lula continua sendo a fala sobre maconha, a mesma da pauta Drogas.
- **M40:** a Metodologia agora diz "pandemia de Covid-19 conforme as datas da OMS". Falta registrar a decisão em `docs/DECISOES.md` e alinhar a skill e o briefing ("2020–2021").
- Os IDs e templates citados foram localizados por grep no estado atual de `src/`. Depois de qualquer correção, rodar `npm run build` e repetir a extração.
