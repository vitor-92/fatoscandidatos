# G — Flávio Bolsonaro: rodada de lacunas (notas de pesquisa)

Data: 2026-10-07. Arquivos alterados: `src/data/fatos/flavio.json` (78 → 84), `src/data/juridico/flavio.json` (14 → 15), `src/data/posicoes/flavio.json` (20 pautas, evidências acrescentadas).
`npm run validate:data`: 0 erros, 0 avisos.

**Limite de buscas:** o orçamento de WebSearch da sessão (200 buscas, compartilhado) já estava esgotado no início desta rodada. Não fiz nenhuma busca na web. Trabalhei só com:
- APIs e portais oficiais consultados diretamente pelo número do processo: Dados Abertos do Senado, portal de processos do STF, arquivos de resultados do TSE;
- URLs já verificadas por T4 e T3, reabertas nesta sessão;
- referências da Wikipédia, usadas só para achar a fonte original (páginas da Alerj), que depois abri.

Todo `trecho` novo foi conferido por script (substring normalizada) contra a cópia salva da página: 47/47 conferidos.

## O que foi feito

### Jurídico
- **Dark Horse (Pet 16369 / Inq 5070)** — confirmado com fonte primária (portal do STF):
  - a Pet 16369 foi protocolada em 08/07/2026 e distribuída por prevenção a André Mendonça;
  - em 06/08/2026 foi reautuada como **Inq 5070**, com "INVEST.(A/S) FLAVIO NANTES BOLSONARO";
  - última movimentação pública: manifestação da PGR em 28/09/2026 e conclusão ao relator em 29/09/2026;
  - não há denúncia nem arquivamento.

  O status `investigado` se mantém (`status_atualizado_em` 2026-10-02, CartaCapital). Também são investigados no Inq 5070, segundo a aba Partes: Eduardo Bolsonaro, Mario Frias, Thiago Miranda Silva, Fabiano Campos Zettel, Paulo Sergio Camin Calixto, Altieris Chaves Santana, Antonio Carlos Freixo Junior, Entre Investimentos e Participações e os fundos Havengate.
- **CPI da Covid**: a Pet 10.064 (relator Flávio Dino), autuada em 25/11/2021, registra "Processo findo" em 19/09/2025. Isso é compatível com a conversão em inquérito relatada pela imprensa. O número do inquérito derivado não foi identificado. Na faixa de números de 17 a 19/09/2025 há dois inquéritos sigilosos de Dino: o **Inq 5014** (transitado em julgado e arquivado em 20/07/2026) e o **Inq 5015** (distribuído por prevenção em 19/09/2025). Nenhum pôde ser vinculado à CPI com segurança. Por isso o status continua `investigado` (Aos Fatos, 06/08/2026). **Revisão humana sugerida:** se o Inq 5014 for o inquérito da CPI, o status pode ter mudado.
- **Joias (Pet 11.645)**: identificada pelos andamentos. Lá aparecem o investigado Jair Messias Bolsonaro, os despachos de 18/03/2026 (novo parecer da PGR) e de 02/07/2026 (pedido da Receita), além de Wajngarten e Marcelo Câmara. Até **28/09/2026** não há registro de decisão sobre o pedido de arquivamento da PGR. Os andamentos mais recentes tratam da Receita Federal: deferimento em 28/08/2026 e envio de documentos em 18/09/2026. `status_atualizado_em` passou para 2026-09-28.
- **Covaxin**: segunda fonte primária. É o Inq 4875 (STF), cuja decisão de Rosa Weber de 22/04/2022 recebe o agravo da PGR "como distinta promoção de arquivamento" e o defere. A identificação com a Covaxin vem do despacho que requisita os processos de contratação da vacina. Observação: a partir de 2024 o Inq 4875 passou a Flávio Dino e teve decisões em segredo de justiça (25/03/2024, 02/03/2026 e 26/05/2026), com nova baixa ao arquivo em 29/05/2026. O conteúdo não é público e o status de Jair Bolsonaro permanece "arquivado em 2022-04-22".
- **INSS 2019–2022 (novo caso `governo`)**: `flavio-governo-inss-descontos-associativos-2019-2022`, status `sem_envolvimento_pessoal`, **sem `valores`**.
  - Não há fonte com o valor *irregular* do período 2019–2022. Os números anuais disponíveis são **descontos associativos totais**, que incluem descontos autorizados: R$ 604 mi em 2019, R$ 510 mi em 2020, R$ 536 mi em 2021 e R$ 706 mi em 2022, segundo o ministro da CGU à Agência Brasil.
  - Ficaram só no texto e na linha do tempo. Somados, dariam R$ 2,356 bi, mas não gravei a soma como valor.
  - A série da auditora da CGU na CPMI (Agência Senado, 04/09/2025) diverge: R$ 564 mi em 2021 e R$ 784 mi em 2022. A divergência está registrada na linha do tempo.
  - Lacuna: datas e número de acordos de cooperação técnica (ACTs) firmados em 2019–2022.
- **Não criados** (sem fonte de investigação formal com Flávio como investigado):
  - *Adriano da Nóbrega / Escritório do Crime*: nenhuma fonte aberta indica Flávio como investigado. As homenagens estão em fatos (ver abaixo).
  - *Vazamento da Furna da Onça (relato de Paulo Marinho, 2020)*: a única pista é a Folha de 17/05/2020, achada via Wikipédia, com paywall e não aberta. O desfecho do inquérito da PF não foi localizado. **Lacuna.**
  - *Mansão/BRB*: não há fonte dizendo que Flávio foi formalmente incluído como investigado. Entrou como fato `controversia` (ver abaixo).
- **Milton Ribeiro (MEC)**: sem novidade verificável. O Inq 4896 no STF registra "Remessa dos autos ao juízo competente" (06/12/2023), "Retorno ao trâmite" (05/09/2025) e "Convertido em eletrônico" (01/10/2026). Não há informação de denúncia ou arquivamento. Caso mantido como estava. **Lacuna.**

### Fatos (78 → 84)
- **Leis (categoria `realizacao`)**: varri as 172 proposições de autoria/coautoria e as 188 relatorias de Flávio (`/dadosabertos/processo?codigoParlamentarAutor=5894`, `/processo/relatoria?codigoParlamentar=5894` e `/processo/{id}`, campo `normaGerada`).
  - **Nenhum projeto em que Flávio é o primeiro autor virou lei.** O PL 2.327/2021 e o PL 3.071/2019 foram aprovados no Senado e estão na Câmara.
  - Normas geradas com coautoria minoritária, não incluídas (mesmo critério da T2 para o PL 3.190/2023):
    - EC 137/2025 (PEC 72/2023, IPVA; Flávio é o 22º coautor);
    - Resolução SF 43/2019 (21º);
    - Resolução SF 55/2024 (25º).
  - **Três relatorias de Plenário acrescentadas** (todas viraram lei):
    - MPV 983/2020 → Lei 14.063/2020 (assinaturas eletrônicas);
    - PL 548/2019, substitutivo da Câmara → Lei 14.309/2022 (assembleias virtuais de condomínios);
    - MPV 1.108/2022 → Lei 14.442/2022 (auxílio-alimentação e CLT).
  - Não incluídas: cerca de 25 relatorias de decretos legislativos de outorga ou renovação de rádio comunitária (CCDD, 2022–2026), que são atos de rotina, e a relatoria da PLN 30/2019, que terminou por "fim do prazo de deliberação na comissão".
- **Homenagens a Adriano da Nóbrega**: agora têm **fonte primária da Alerj**. São a Moção 2.650/2003 (24/10/2003) e o Projeto de Resolução 1.067/2005 (15/06/2005, Medalha Tiradentes). O projeto foi aprovado em plenário em agosto de 2005 e virou a Resolução 931/2005; a Alerj exibe as datas no formato mês/dia. O item deixa de ser fonte única secundária.
- **Mansão/BRB** (`flavio-financiamento-brb-mansao-brasilia`, `controversia`, `contestado: true`):
  - fontes: Estadão Conteúdo (via Diario de Pernambuco), CartaCapital, Terra (procedimento do MPDFT de 2021) e JB (versão de Flávio: renda de R$ 56 mil e transação legal);
  - o detalhe registra que as fontes não informam inclusão formal de Flávio como investigado.
- **1º turno**: fonte primária do TSE, o arquivo oficial de divulgação `br-c0001-e006257-u.json` (eleição 6257), com **100% das seções totalizadas** (499.248). Resultado: Flávio com 56.104.503 votos (47,03%) e Lula com 53.879.538 (45,16%). Resumo e detalhes atualizados.
  - Nota para o agente do Lula: o total final de Lula no TSE é **53.879.538**, diferente dos 53.870.724 da Agência Brasil com 99,99% das urnas.
- **Registro da candidatura**: fonte primária do TSE no mesmo arquivo (número 22, PL sem coligação, vice Alfredo Gaspar de Mendonça Neto).
- **PL 1.087/2025 (isenção do IR)**: o projeto foi aprovado em 05/11/2025 **sem votação nominal**. O informe da sessão diz só "Aprovado o Projeto…", e `votacao?codigoMateria=170775` retorna lista vazia. Não existe voto individual de Flávio; o item continua sendo a declaração no Plenário, agora com fonte do processo.
- **Novos votos (posição, tema costumes)**:
  - PLP 150/2021: proteção à população LGBT+ encarcerada. Votou Sim em 22/05/2024 (62 a 2) e foi **relator ad hoc na CSP** em 12/12/2023, com parecer favorável aprovado.
  - Requerimento de urgência para o PL 2.234/2022 (jogos e apostas): votou Não em 17/12/2025; a urgência foi rejeitada por 28 a 36.

### Posições
- `tipo_evidencia` "declaracao" → "proposicao" em 5 evidências de autoria: PDL 193/2023, PEC 49/2023, PEC 70/2023, PEC 4/2026 e PET 14/2025.
  - Decisão sobre a PET 14/2025 (representação contra ministro do STF): foi tratada como proposição, porque é matéria autuada no Senado.
  - O parecer de relator do PLP 150/2021 também foi classificado como `proposicao`, pois o Regimento Interno do Senado (art. 211) lista pareceres entre as proposições.
- `lgbtqia-costumes`: acrescentados o voto no PLP 150/2021, o parecer na CSP e o voto na urgência do PL 2.234/2022 (Mapas de Votação Nominal em PDF, mesmo formato da T7). O resumo foi reescrito.
- `impostos-ir`: acrescentada a declaração no Plenário sobre o PL 1.087/2025, com a ressalva de que não houve votação nominal.

## Itens com fonte única secundária (situação após esta rodada)
- `flavio-homenagens-adriano-da-nobrega-alerj`: **resolvido** com fonte primária (Alerj). A prisão de Nóbrega em 2005 e a frase de Flávio sobre "injustiça" seguem só do Estadão.
- `flavio-registro-candidatura-tse-2026`: **reforçado** com fonte primária do TSE; a data do protocolo (13/08) ainda vem só da Gazeta do Povo.
- Sem segunda fonte (não foi possível buscar):
  - `flavio-preco-candidatura-2025-12` (Al Jazeera);
  - `flavio-declaracao-tarifaco-anistia-2025-07` (Estadão Conteúdo);
  - `flavio-declaracao-paulo-guedes-2026-03` e `flavio-declaracao-tarifa-2026-carta-rubio` (CNN Brasil);
  - `flavio-convencao-pl-2026` (Agência Brasil);
  - `flavio-filiacao-missao-incidente-2026` (Gazeta do Povo).
- `flavio-governo-covaxin-prevaricacao`: **resolvido** (Inq 4875, STF).

## Lacunas restantes
- Investigação formal de Flávio no caso Adriano da Nóbrega / Escritório do Crime: não confirmada nem descartada por fonte específica. Pista não aberta: O Globo, 20/03/2026, sobre a denúncia contra Raimunda Veras Magalhães, mãe de Adriano e ex-assessora de Flávio, por lavagem.
- Inquérito sobre o vazamento da Furna da Onça (2020–2021): desfecho e se Flávio foi investigado.
- Número e situação atual do inquérito derivado da CPI da Covid (Inq 5014 ou 5015?).
- Milton Ribeiro: denúncia ou arquivamento depois de 2022.
- Joias: decisão de Moraes sobre o arquivamento (não registrada até 28/09/2026).
- Mansão/BRB: desfecho do procedimento do MPDFT (2021) e eventual inclusão formal de Flávio como investigado.
- INSS: ACTs firmados em 2019–2022 e valor irregular específico do período.
- Votações de 2025–2026: não há votação nominal do PL 1.087/2025. A urgência do PL 2.234/2022 está registrada; o voto no PL 896/2023 (misoginia na Lei 7.716, Sim, 24/03/2026, 67 a 0) não foi gravado por estar fora das pautas definidas. Votos secretos em autoridades (por exemplo, MSF 7/2026, rejeitado em 29/04/2026) não têm voto individual público.
- Leis estaduais de autoria na Alerj (2003–2019): continuam não pesquisadas.
