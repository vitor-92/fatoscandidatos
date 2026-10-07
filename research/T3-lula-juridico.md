# T3 — Lula: processos, investigações e casos de corrupção

Pesquisa em 2026-10-07. Saída: `src/data/juridico/lula.json` (20 objetos `CasoJuridico`). Todos os `trecho` foram conferidos automaticamente contra o texto baixado de cada página (busca de substring normalizada). O JSON foi validado com `JSON.parse`.

## Itens gravados

### Escopo `pessoal` (15)
| id | status | data do status |
|---|---|---|
| lula-triplex-guaruja | prescrito | 2022-01-28 |
| lula-sitio-atibaia | prescrito | 2025-07-30 |
| lula-instituto-lula-sede | arquivado (ação trancada pelo STF) | 2023-02-22 |
| lula-instituto-lula-doacoes | arquivado (ação trancada pelo STF) | 2023-02-22 |
| lula-obstrucao-justica-cervero | absolvido | 2018-07-12 (fonte de 2022) |
| lula-quadrilhao-pt | absolvido (absolvição sumária) | 2019-12-04 (fonte de 2022) |
| lula-zelotes-mp-471 | absolvido | 2021-06-21 (fonte de 2022) |
| lula-zelotes-cacas-gripen | arquivado (ação trancada pelo STF) | 2023-02-22 |
| lula-operacao-janus-angola | arquivado (ação trancada pelo TRF1) | 2020-09-01 |
| lula-bndes-linha-credito-angola | arquivado (ação trancada pela 10ª Vara/DF) | 2021-09-06 |
| lula-guine-equatorial-arg | arquivado (ação trancada pelo TRF3) | 2021-08-09 |
| lula-frei-chico-odebrecht | arquivado (denúncia rejeitada) | 2020-05-18 |
| lula-invasao-triplex-2018 | arquivado (denúncia rejeitada em 03/02/2020) | 2020-09-01 |
| lula-palestras-inquerito | arquivado | 2021-06-21 |
| lula-inquerito-portugal-telecom | investigado (último status localizado) | 2017-08-10 |


### Escopo `governo` / `familia_entorno` (5; status `sem_envolvimento_pessoal`)
- lula-governo-mensalao-ap470 (governo)
- lula-governo-petrolao-lava-jato (governo)
- lula-governo-inss-descontos-associativos (governo)
- lula-governo-juscelino-filho (governo)
- lula-familia-lulinha-inqueritos-2026 (familia_entorno)

## Decisões
- **Taxonomia para "denúncia rejeitada" e "ação trancada"**: a taxonomia não tem valor próprio. Usei `arquivado` e expliquei o motivo em `status_motivo` (trancamento por falta de justa causa, provas ilícitas ou rejeição da denúncia). Usar o mesmo critério na T4.
- **Triplex**: `prescrito`. A condenação foi anulada (incompetência e suspeição), e depois a 12ª Vara Federal Criminal do DF declarou extinta a punibilidade por prescrição e arquivou. A anulação está na `linha_do_tempo`.
- **Sítio de Atibaia**: `prescrito`. A juíza rejeitou a denúncia ratificada por falta de justa causa para todos os réus. Para Lula e outros réus com mais de 70 anos, reconheceu a prescrição. O TRF1 (Conjur, 30/07/2025) diz expressamente: "No caso de Lula, foi reconhecida a prescrição". Há agravo da PGR pendente no STF sobre o alcance da nulidade, segundo o Conjur. Sem efeito suspensivo.
- **Quadrilhão, obstrução e MP 471**: `absolvido` (mérito ou absolvição sumária). `status_atualizado_em` = 2022-03-15 (Poder360, que confirma as três absolvições).
- **`contestado: true`** foi usado quando a fonte publica a versão da defesa contra a tese da acusação e não houve julgamento de mérito que resolva a questão. Nas absolvições, usei `false`.
- **Valores (`alegado`)**: só o que a acusação atribui a Lula ou ao caso dele: triplex R$ 3,7 mi; sítio R$ 870 mil; terreno do Instituto R$ 12,422 mi e apartamento R$ 504 mil; doações R$ 4 mi; MP 471 R$ 6 mi (prometidos a Lula e Gilberto Carvalho, destinados a campanhas do PT); Gripen R$ 2,5 mi (recebidos pelo filho, segundo o MPF); ARG R$ 1 mi; Frei Chico R$ 1.131.333,12 (recebidos pelo irmão). **Não** gravei como valor de Lula: R$ 75,4 mi (total de propinas da Odebrecht na denúncia do Instituto), R$ 128 mi/R$ 27 mi (totais do sítio), R$ 1,48 bi (quadrilhão), R$ 30 mi (Janus, total distribuído "aos envolvidos") e R$ 64 mi (Angola, "à disposição do PT"). A promessa de US$ 40 milhões (Angola) ficou só no texto, porque o schema exige BRL e não há conversão na fonte.
- **`ano_referencia`**: ano do documento que informa o valor (denúncia/decisão), não o ano do fato. A somatória deve deflacionar a partir desse ano.
- **Triplex, `condenacao_anulada`**: R$ 2,4 mi (reparação fixada pelo STJ). Não gravei os R$ 16 mi da sentença de Moro como valor separado, para não contar em dobro (está na linha do tempo).
- **Petrolão**: gravei R$ 6,2 bi como `alegado`, com a descrição "valor total do esquema; não atribuído a nenhuma pessoa", e R$ 6.067.115.175,27 como `recuperado` (leniências no PR, MPF). Na somatória, esses valores nunca podem entrar no total pessoal.
- **INSS**: R$ 6,3 bi gravados como `alegado`, com ressalva da CGU de que nem todo o valor é ilegal. R$ 1 bi como `bloqueado`. A atribuição por período usa a série anual da CGU (2019: R$ 604 mi … 2022: R$ 706 mi; 2023: R$ 1,2 bi; 2024: R$ 2,8 bi) e a frase da Agência Brasil: "as irregularidades começaram em 2019, durante a gestão de Jair Bolsonaro, e prosseguiram nos últimos anos". Os ressarcimentos aos aposentados (R$ 2,83 bi sacados) **não** foram gravados como `recuperado`, porque foram pagos pelo governo e não recuperados dos fraudadores. Ficaram só na linha do tempo.
- **Juscelino Filho**: os fatos são do mandato de deputado, anteriores ao cargo de ministro. Escopo `governo`, porque ele era ministro de Lula III quando foi denunciado, com a ressalva no `status_motivo`.
- **Lulinha**: escopo `familia_entorno`. O 3º inquérito alcança o ex-chefe de gabinete de Lula (Marcola), o que está registrado em `status_envolvidos`.
- **Mensalão**: "Lula não foi denunciado na AP 470" se apoia em Gazeta do Povo (Gurgel, 2012: um eventual pedido de investigação sobre Lula iria para a 1ª instância) e no JB (2015: "última investigação em curso sobre eventual envolvimento de Lula em crimes correlatos ao Mensalão"). Não achei fonte com a lista dos réus da denúncia de 2006. **Revisão humana sugerida.**

## Fontes consultadas e descartadas
- mpf.mp.br: páginas das notícias da PRSP/PRDF (Zelotes, lavagem SP) e "grandes-casos/lava-jato" (resultados, entenda o caso) deram 404. Usei combateacorrupcao.mpf.mp.br (feeder), linhadotempo.mpf.mp.br e Agência Brasil.
- gov.br/cgu e gov.br/pf (notícia de 23/04/2025): redirecionam para login (conteúdo restrito). Substituídas por Agência Brasil.
- band.com.br: 403.
- Sites partidários ou sindicais (CUT, PT, Brasil de Fato, Vermelho, spbancarios) e substacks foram descartados como fonte. Revista Oeste e Jovem Pan só serviram para localizar fatos e não foram gravadas.
- Agência Brasil "Relembre as fases…" (2018-04): não usada, porque traz a data da denúncia do triplex como 14/08/2016. A data correta (14/09/2016) foi confirmada na notícia da própria Agência Brasil do dia da denúncia.
- Os resumos dos buscadores com números não presentes na página (ex.: "R$ 1,02 milhão" no sítio) foram ignorados. Gravei R$ 870 mil, que é o valor que a página traz.

## Itens com fonte única secundária
- **lula-palestras-inquerito**: só Conjur (21/06/2021, lista de processos). Não foi localizada a decisão nem a data do arquivamento.
- **lula-invasao-triplex-2018**: a rejeição consta em Conjur (03/02/2020) e na nota da defesa reproduzida pelo Conjur (01/09/2020). É um só veículo.
- **Trancamento da ação Angola/linha de crédito (2021)**: Conjur + CNN (checagem). OK.
- **lula-inquerito-portugal-telecom**: JB + Agência Brasil. O status final é desconhecido.

## Itens contestados
Triplex, sítio, doações ao Instituto Lula, Gripen, Janus, Angola/linha de crédito, Guiné Equatorial, Portugal Telecom e Lulinha: `versoes_conflitantes` registra a acusação e a defesa.

## Lacunas
- **Portugal Telecom/Valério**: não encontrei o destino do inquérito após o desarquivamento (jun/2017). O status `investigado` com data de 2017 pode estar desatualizado. **Prioridade de revisão.**
- **Obstrução de Justiça**: não localizei fonte com a data em que Lula se tornou réu (2016).
- **Instituto Lula (sede)**: data do recebimento da denúncia e versão publicada da defesa não localizadas.
- **Mensalão**: valores do esquema segundo o STF ou a PGR não localizados em fonte aberta nesta sessão. A lista oficial de denunciados (2006) também não foi localizada.
- **Vaccari**: há relatos (sites sindicais) de decisão de Toffoli em 2025 que anularia todos os atos da Lava Jato contra ele. Não confirmei em fonte de referência. Gravei só a anulação de Fachin (19/12/2023).
- **Palocci**: a data da decisão monocrática de Toffoli diverge (Conjur: fevereiro de 2025; Agência Brasil: "março deste ano"). Gravei só a confirmação da 2ª Turma (15/08/2025).
- **Juscelino Filho**: não localizei se o STF recebeu ou rejeitou a denúncia (após abril de 2025).
- **Lulinha**: inquéritos em curso; a decisão de Mendonça sobre o pedido da PGR não foi localizada (até 21/08/2026).
- **Lewandowski (fev/2023)**: não verifiquei se a PGR recorreu do trancamento das três ações (sede, doações, Gripen).
- Outros procedimentos citados pelo Conjur (2021), sem fonte própria: inquérito da Lei de Segurança Nacional (arquivado), caso "carreira de Luís Cláudio/Emílio Odebrecht" (arquivado), "caso Carta Capital" (arquivado) e um segundo procedimento do "quadrilhão" (Inq 1007965-02.2018, denúncia rejeitada). Não foram gravados.
- Nenhuma investigação nova em que Lula seja pessoalmente investigado em 2023–2026 foi encontrada (busca estendida). As apurações de 2026 têm como alvo o filho e auxiliares.
- Wayback (`arquivo_url`) não foi gerado.
