# T4 — Flávio Bolsonaro: casos jurídicos (notas de pesquisa)

Data: 2026-10-07. Saída: `src/data/juridico/flavio.json` (14 casos: 3 `pessoal`, 6 `familia_entorno`, 5 `governo`).
Todas as URLs gravadas foram abertas nesta sessão (curl ou WebFetch) e cada `trecho` foi conferido por busca de substring normalizada no texto salvo da página.

## Casos gravados

| id | escopo | status (do candidato) | atualizado em |
|---|---|---|---|
| flavio-rachadinha-alerj | pessoal | arquivado | 2026-03-06 |
| flavio-dark-horse-banco-master | pessoal | investigado | 2026-10-02 |
| flavio-inquerito-cpi-covid | pessoal | investigado | 2026-08-06 |
| flavio-familia-jair-trama-golpista-ap2668 | familia_entorno | sem_envolvimento_pessoal | 2026-09-11 |
| flavio-familia-jair-joias-sauditas | familia_entorno | sem_envolvimento_pessoal | 2026-07-03 |
| flavio-familia-jair-cartao-vacina | familia_entorno | sem_envolvimento_pessoal | 2025-03-28 |
| flavio-familia-jair-inelegibilidade-tse | familia_entorno | sem_envolvimento_pessoal | 2024-05-26 |
| flavio-familia-eduardo-coacao-ap2782 | familia_entorno | sem_envolvimento_pessoal | 2026-09-19 |
| flavio-familia-carlos-rachadinha-camara-rio | familia_entorno | sem_envolvimento_pessoal | 2026-02-25 |
| flavio-governo-abin-paralela | governo | sem_envolvimento_pessoal | 2026-06-19 |
| flavio-governo-mec-pastores-milton-ribeiro | governo | sem_envolvimento_pessoal | 2022-07-05 |
| flavio-governo-covaxin-prevaricacao | governo | sem_envolvimento_pessoal | 2022-04-22 |
| flavio-governo-salles-contrabando-madeira | governo | sem_envolvimento_pessoal | 2025-12-08 |
| flavio-governo-orcamento-secreto-rp9 | governo | sem_envolvimento_pessoal | 2022-12-19 |

## Decisões

- **Rachadinha / Alerj**: status `arquivado` (denúncia rejeitada por falta de justa causa pelo Órgão Especial do TJ-RJ em 16/05/2022, a pedido do MP-RJ, após as anulações do STJ e do STF). O arquivamento não decorreu de exame de mérito; isso está explícito em `status_motivo`. A rejeição da denúncia foi mapeada para `arquivado` (a taxonomia não tem valor específico para "denúncia rejeitada").
- **Valor da rachadinha**: gravado só R$ 6,1 milhões (2020, `alegado`), que a denúncia atribui ao esquema que Flávio teria liderado e cuja devolução o MP pediu a Flávio, Queiroz e Coronel Braga. Não gravei os R$ 2,7 milhões de "dinheiro vivo" (Conjur), os R$ 2,08 milhões repassados a Queiroz nem o R$ 1,6 milhão da loja de chocolates, para não somar subconjuntos do mesmo valor.
- **Loja de chocolates e imóveis**: não foram objeto separado. Segundo o MP-RJ, eram meios de lavagem descritos na mesma denúncia (Conjur, 04/11/2020). Ficaram dentro do caso da rachadinha.
- **Mansão em Brasília (BRB)**: NÃO gravada como caso. Achados: (a) em 2021 o MPDFT abriu procedimento sobre as condições do financiamento (Terra, 01/10/2026); o desfecho não foi localizado. (b) Em 1º e 2/10/2026, Revista Fórum, O Globo, Terra, JB, Diario de Pernambuco (Estadão Conteúdo) e CartaCapital informaram que a PF apura o empréstimo de R$ 3,1 milhões do BRB (taxa de 3,71% a.a. contra média de 4,85%) dentro do inquérito sobre BRB/Banco Master (Operação Compliance Zero). Nenhuma fonte diz que Flávio foi formalmente incluído como investigado nessa frente. A CartaCapital diz que ele "já é investigado formalmente em outro inquérito" (Dark Horse), o que sugere que nessa frente ele não é. Sugestão: controvérsia em T2. Se o agente principal quiser gravar como caso, as URLs verificadas são:
  - https://www.terra.com.br/noticias/brasil/politica/pf-investiga-emprestimo-de-r-31-milhoes-do-brb-a-flavio-bolsonaro-para-compra-de-mansao-diz-revista,b6dd5bc379d8314996ebdcb78567e0204w27bu4e.html (traz o procedimento do MPDFT de 2021)
  - https://www.diariodepernambuco.com.br/politica/2026/10/11725606-pf-apura-condicoes-de-financiamento-do-brb-a-flavio-bolsonaro-para-mansao-de-rs-6-milhoes.html ("integra o inquérito que apura a relação entre o BRB e o Banco Master")
  - https://www.cartacapital.com.br/politica/pf-investiga-financiamento-do-brb-a-flavio-bolsonaro-para-compra-de-mansao-de-r-6-milhoes/
  - https://www.jb.com.br/brasil/policia/2026/10/1061098-pf-investiga-financiamento-de-mansao-de-flavio-bolsonaro-em-brasilia.html
- **Dark Horse**: sem `valores`. O contrato de US$ 24 milhões (cerca de R$ 134 milhões) e os cerca de US$ 12 milhões enviados ao fundo ligado a Eduardo são valores de patrocínio ou transferência citados pela PF, não um valor que a acusação diga ter sido desviado ou recebido ilicitamente por Flávio. Não há denúncia. Ficaram só no texto.
- **CPI da Covid**: Flávio está entre os alvos do inquérito aberto por Flávio Dino em 17/09/2025 (Pet 10.064 convertida em inquérito, a pedido da PF, contra a posição anterior da PGR). O crime apurado no procedimento é "incitação ao crime". Status `investigado`, segundo checagem do Aos Fatos de 06/08/2026.
- **Correios / Operação Postal Off**: NÃO gravado. Segundo a CartaCapital (29/09/2026), Flávio "jamais foi investigado". A juíza da 7ª Vara Federal de Florianópolis enviou as menções a ele ao STF em abril de 2021. Em dezembro de 2021, Nunes Marques devolveu o caso, após a PGR (Aras) não ver motivo para investigar. Em setembro de 2026, Lindbergh Farias pediu ao STF que investigue. Fonte única secundária e sem investigação formal. Se o agente principal quiser um caso `arquivado` análogo a casos de Lula, a URL é https://www.cartacapital.com.br/politica/lindbergh-pede-ao-stf-investigacao-de-flavio-por-falcatrua-nos-correios/
- **Multa eleitoral de R$ 5 mil (TSE, 05/10/2026)**: o ministro André Mendonça multou Flávio por impulsionar propaganda negativa contra Lula (representação da coligação de Lula). Encontrada só em resultados de busca (O Tempo e outros), não aberta. NÃO gravada: é representação de propaganda de baixa relevância. Para manter simetria, multas equivalentes de Lula também não deveriam entrar como caso jurídico.
- **Orçamento secreto**: gravado como `governo` por pedido explícito da trilha. É uma ADPF sem réus; o status dos envolvidos diz isso.
- **Descontos indevidos do INSS**: NÃO gravado. As fraudes atravessam os governos Bolsonaro e Lula e a atribuição ao período 2019–2022 não foi verificada. Ligações do entorno de Flávio com o "Careca do INSS" aparecem só no Brasil de Fato (03/10/2026), sem acusação contra ele. Sugestão: T2 ou T3.
- **Abin paralela**: a PF não indiciou Flávio. O caso entra como `governo` com nota de que um auditor da Receita ligado à origem da investigação da rachadinha foi monitorado (Folha PE/Agência O Globo, 11/07/2024).

## Fontes consultadas e descartadas

- j1newsbrasil.com.br (06/03/2026, rachadinha): veículo fora da lista de referência. Usei a matéria da Folhapress (Notícias ao Minuto) com o mesmo conteúdo.
- brasildefato.com.br (03/10/2026): veículo com linha editorial declarada. Usado só como pista (Dark Horse, INSS, emendas, Calixto/Brazão). Não gravado.
- climainfo.org.br: agregador com opinião. Usado só para a data da Operação Akuanduba (maio/2021) e a saída de Salles do governo; o restante do caso Salles vem de CNN, Metrópoles e CartaCapital.
- tse.jus.br (notícias de 2023): HTTP 403 via curl e WebFetch. Substituído por Agência Brasil.
- jornalopcao.com.br (Carlos/rachadinha): HTTP 403. Substituído por Poder360 e Metrópoles.
- Conjur 04/11/2020 chama Queiroz de "Flávio Queiroz" (erro do veículo). O trecho gravado evita essa parte.

## Itens com fonte única secundária

- `flavio-governo-covaxin-prevaricacao`: só Poder360 (23/04/2022), que reproduz e linka a decisão. Vale buscar a notícia do STF.
- Dentro de `flavio-rachadinha-alerj`: o arquivamento do procedimento cível pelo Conselho Superior do MP-RJ ("no fim de 2024") e a decisão da 2ª Câmara de Direito Público do TJ-RJ (setembro de 2025) vêm só da Folhapress (via Notícias ao Minuto, 06/03/2026). O J1 News repete a informação, mas não é referência.
- Dentro de `flavio-familia-jair-trama-golpista-ap2668`: a data da denúncia da PGR (só o mês de fevereiro de 2025, Agência Brasil). O dia exato não foi confirmado.

## Itens contestados (`contestado: true`)

rachadinha (MP-RJ x defesa), Dark Horse (PF x Flávio e Eduardo), trama golpista (STF x defesa e revisão criminal), joias (PF x PGR x defesa), MEC (PGR x defesa), Salles (PF/MPF x Salles).

## Lacunas

- Não acessei fontes primárias de MP-RJ, STJ ou TJ-RJ: a denúncia original, as notícias do STJ de 23/02/2021 e 09/11/2021 e a decisão do Órgão Especial. Usei Agência Brasil, Conjur, Poder360 e Congresso em Foco.
- Data exata do relatório do Coaf (dez/2018) não confirmada; gravei "2018".
- Adriano da Nóbrega / Escritório do Crime: não verifiquei se Flávio foi investigado ou só citado. Nenhuma fonte foi aberta sobre o tema nesta sessão; o limite de buscas na web acabou antes.
- Inquérito sobre vazamento da Operação Furna da Onça (relato de Paulo Marinho, 2020): não pesquisado (limite de buscas atingido).
- Inquéritos das fake news, dos atos antidemocráticos e do 8 de janeiro: nenhuma fonte encontrada indica Flávio como investigado. A ausência não foi confirmada por fonte específica.
- Coação / sanções dos EUA (2025): Eduardo foi denunciado e condenado. Nenhuma fonte aponta Flávio como investigado nesse caso; não foi confirmado especificamente.
- Ação de improbidade do MP-RJ (2023) contra Queiroz e mais sete ex-assessores: andamento não localizado.
- MEC/pastores: situação processual de Milton Ribeiro depois de julho de 2022 (denúncia ou arquivamento) não localizada.
- Joias: decisão de Moraes sobre o pedido de arquivamento da PGR não localizada até 03/07/2026.
- Inquérito da CPI da Covid: andamento depois de 06/08/2026 não localizado.
- Abin paralela: decisão sobre o envio do caso à 1ª instância não localizada.
- Eduardo (AP 2782): trânsito em julgado não confirmado.
- Pedido de Jandira Feghali ao STF sobre Dark Horse (06/10/2026, Vermelho) e mensagens de Robson Calixto sobre emenda de Flávio (Brasil de Fato): não verificados; sem investigação formal conhecida contra Flávio.
- O limite de buscas na web (WebSearch) da sessão acabou ao fim do trabalho. Os itens acima podem ser completados em nova rodada.

## Simetria com T3 (Lula)

- Mesmos verbos de status e os mesmos campos (`status_motivo`, `status_envolvidos`, `versoes_conflitantes`).
- A anulação de provas do caso rachadinha (STJ/STF) está detalhada com o mesmo nível de detalhe esperado para as anulações dos casos de Lula (motivo: falta de fundamentação; incompetência do juízo / "mandato cruzado"; compartilhamento irregular de RIFs do Coaf).
- Versão da defesa registrada em todos os casos `pessoal` em que foi publicada.
