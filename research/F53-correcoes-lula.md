# F5.3 — Correções do lado Lula (dados)

- Data: 07/10/2026
- Escopo editado: `src/data/fatos/lula.json`, `src/data/juridico/lula.json`, `src/data/posicoes/lula.json`, `src/data/planos/lula.json`.
- Regras: `research/REGRAS-CORRECAO-F53.md`; relatório: `research/F53-revisao-editorial.md`.
- Resultado: `npm run validate:data` → 55 arquivos, 0 erros, 0 avisos. `scripts/verify-trechos.ts` nos três arquivos com fontes: 337 fontes, 297 ok, 0 não encontradas, 40 inacessíveis (ZIP/PDF binários do TSE, FAO, BCB e ONU; Band com HTTP 403).
- Sem commit.

## Regras transversais

| Regra | Ação |
|---|---|
| 6 (tipo de fonte) | Agência Brasil e Agência Câmara passaram de `primaria` para `secundaria` em 6 fontes de `fatos/lula.json`. Em `juridico/lula.json` e `posicoes/lula.json` já estavam corretas. |
| 7 (veículo) | "Planalto", "Planalto (gov.br)" e "Planalto (Presidência da República)" passaram a "Presidência da República (Planalto)". "Câmara dos Deputados (Dados Abertos)" passou a "Câmara dos Deputados". "TSE — Portal de Dados Abertos" e "TSE — proposta de governo registrada" passaram a "TSE". "MPF (Linha do Tempo PRR4)" passou a "MPF". Foram 56 trocas em fatos e 52 em posições. **Coordenação:** o lado Flávio ainda usa "TSE — proposta de governo registrada" (30 evidências). |
| 8 (controvérsia) | Foram revisados os fatos do Lula sobre EUA/Trump, Venezuela, Israel/Gaza, China e STF. Só os três itens já classificados como controvérsia (Holocausto/Israel, "narrativa" sobre a Venezuela, Ucrânia/Casa Branca) trazem reação documentada nas fontes. Nas fontes de tarifaço, ataque à Venezuela, interferência nas eleições, Gaza 2025 e Venezuela 2024, não há reação diplomática registrada (páginas reabertas). Por isso continuam como `posicao`. |
| 9 (causalidade) | O Mapa da Fome de 2014 passou a citar a avaliação da FAO com atribuição. O Pé-de-Meia e o Desenrola usam números atribuídos ao MEC e à Fazenda. Não restou resultado com causalidade afirmada na voz do site. |
| 4 / 5 | Não há mais enum cru, data ISO nem nota interna ("requer revisão", "Fato processual; mérito na seção jurídica") em campos públicos. |

## Itens ALTA

- **A7 — `lula-posicao-veto-dosimetria-2026`** (e a pauta `anistia-8-de-janeiro` em posições): a descrição agora é a determinada pelo agente principal: "projeto que reduz penas de condenados pelos atos de 8 de janeiro de 2023 e por crimes contra o Estado Democrático de Direito julgados pelo STF". O título passou a "Vetou integralmente o PL da Dosimetria em janeiro de 2026". "Golpista" aparece só em título ou trecho de fonte e na citação do plano, entre aspas.
- **A8 — `lula-inquerito-portugal-telecom`**: a nota "requer revisão" foi removida. O resumo e o `status_motivo` dizem que não foi localizada informação pública posterior a agosto de 2017. As fontes divergem no valor: R$ 7 milhões na Agência Brasil (2017, página reaberta) e US$ 7 milhões no JB. A divergência foi registrada em `versoes_conflitantes` (`contestado: true`), e nenhum valor foi somado (`valores` continua vazio). O caso segue como `investigado`, com `status_atualizado_em` de 10/08/2017. A exibição "última informação pública" na home depende de template, fora do escopo.
- **A9 — `lula-palestras-inquerito`**: não há decisão nem segunda fonte independente. O resumo e o `status_motivo` dizem de forma visível "Status não confirmado em fonte primária". Foi acrescentado o trecho do corpo da matéria do Conjur. **Lacuna:** falta a decisão de arquivamento (Inquérito 5054533-93.2015.4.04.7000).
- **A13 — regra 1 nos casos pessoais**:
  - Gripen (R$ 2,5 mi ao filho), Frei Chico (R$ 1,13 mi ao irmão) e MP 471 (R$ 6 mi prometidos, destinados à campanha do PT) **seguem a regra**, porque a denúncia vincula o valor à vantagem dada a Lula ou em benefício dele. A `descricao` agora começa com "Segundo a denúncia do MPF" e explica o vínculo. Foram acrescentadas fontes com trecho literal: Agência Brasil 2016 ("promessa de interferência... rendeu ao seu filho... vantagens indevidas"), Poder360 2019 ("pacote de vantagens indevidas oferecidas a Lula") e Poder360 2021 ("vantagem indevida seria destinada à campanha eleitoral do PT").
  - BNDES/Angola: a fonte dá só US$ 40 milhões, e os R$ 5 milhões citados se referem a Gleisi e Paulo Bernardo. O valor ficou no texto, fora de `valores`.
  - Janus: os R$ 30 milhões foram "repassados aos envolvidos", sem parcela atribuída a Lula (Agência Brasil 2016, reaberta). O valor ficou no texto, que agora diz isso. Foi acrescentada a fonte do trecho.
  - Quadrilhão: segundo as fontes, a denúncia diz que Lula "teve participação" no esquema de R$ 1,48 bi, não que o liderou. O valor ficou fora da soma, sem mudança.
  - Triplex, Sítio, Instituto Lula (sede e doações) e Guiné Equatorial já tinham descrição atribuída e conforme a regra. Não foram alterados.
- **A20 — `lula-governo-inss-descontos-associativos`**: a redação ficou "Entidades investigadas descontaram cerca de R$ 6,3 bilhões entre 2019 e 2024 [...]; segundo os investigadores, parte desse montante pode ter sido descontada ilegalmente, ou seja, nem todo o valor é irregular". A ressalva é atribuída aos investigadores, como faz a fonte (Agência Brasil, 23/04/2025, trecho literal acrescentado), e não à CGU. A pedido do agente principal (e pelo M26), o item `bloqueado` de R$ 1 bilhão saiu de `valores`. O bloqueio continua na linha do tempo.
- **A21 — `lula-desenrola-2023`**: o número passou a ser o oficial da Fazenda: 15,06 milhões de pessoas e R$ 53,07 bilhões, segundo a Agência Brasil de 21/05/2024 (reaberta). Essa fonte substitui a do Poder360 (15,5 mi). `data_fim` passou a `2024-05`.

## Itens MÉDIA

- **M9 / M10 / M17 / M49 (eventos judiciais em "Carreira" e duplicatas na linha do tempo)**: foram removidos de `fatos/lula.json` os itens `lula-prisao-2018`, `lula-soltura-2019`, `lula-anulacao-condenacoes-2021` e `lula-suspeicao-moro-2021`. Todos já constam na linha do tempo do caso `lula-triplex-guaruja`, em /justica. Fica `lula-direitos-politicos-2021`, que traz o motivo correto ("incompetência do juízo: os fatos não tinham relação direta com os desvios na Petrobras", com nova fonte do STF) e remete à seção Justiça. Nenhum outro arquivo referencia os IDs removidos.
- **M12 — `lula-mapa-da-fome-2014`**: a fonte primária passou a ser a FAO (SOFI 2014, PDF). O texto diz que a subalimentação caiu de 10,7% (2000–2002) para menos de 5% (2004–2006) e que, segundo a FAO, o avanço se acelerou com o Fome Zero. O texto registra que o relatório saiu no governo Dilma e que o retorno ao Mapa foi no triênio 2018–2020. A fonte da Prefeitura de SP foi removida. O título foi reescrito.
- **M13 — duplicatas**: `lula-posicao-fome-g20-2024` foi fundido em `lula-g20-alianca-fome-2024` (fonte e frase "maior legado"). `lula-posicao-gaza-genocidio-2024` foi fundido em `lula-controversia-israel-holocausto-2024` (fonte da fala de 23/02/2024). A posição de 2025 sobre Gaza continua.
- **M15**: resolvido pela regra 6 (Agência Brasil `secundaria` em `lula-primeiro-turno-2026`, `lula-reacao-primeiro-turno-2026`, 2022 e FMI).
- **M16 — `lula-pac-2007`**: o resultado agora aparece como "balanço do próprio governo". **Lacuna:** não foi localizado o balanço do TCU ou o relatório oficial do PAC.
- **M18**: novo título: "Na sanção do IR, disse ser preciso 'saber para quem você precisa governar'" (citação literal da Exame).
- **M19 / B5 — eleições de 1994 e 1998**: os resultados agora vêm dos arquivos do TSE (`votacao_candidato_munzona_1994/1998`), somados para presidente no 1º turno. Para 1994: Lula 27,04% e FHC 54,28% (17.112.255 e 34.350.217 votos). Para 1998: Lula 21.475.211 votos (31,71%) e FHC 35.936.382 (53,06%). O método está registrado em `detalhes`.
- **M21 — `status_envolvidos`** do mensalão, do petrolão, do INSS e de Lulinha: escritos por extenso, sem enum cru e com datas como "28 de outubro de 2024".
- **M24 — `lula-obstrucao-justica-cervero`**: o `status_motivo` agora diz apenas "insuficiência de provas, segundo a sentença", e "delações sem corroboração" saiu da voz do site. Pela fonte, essa frase é da defesa (Zanin) e agora aparece atribuída em `versoes_conflitantes`.
- **M25 — `lula-governo-petrolao-lava-jato`**: o valor de R$ 6,2 bilhões saiu de `valores` (tipo `alegado`). Trata-se de baixa contábil da Petrobras, não de valor de denúncia. O número ficou no resumo, identificado como "baixa contábil da empresa, não valor de denúncia".
- **M26**: ver A20 (o valor bloqueado foi removido).
- **M27 — `lula-governo-juscelino-filho`**: a previsão vencida ("julgada até junho de 2025") saiu da linha do tempo. `status_envolvidos` agora diz que, até 07/10/2026, não foi localizada decisão do STF sobre o recebimento da denúncia.
- **M30 — versão da defesa**: foi incluída, com trecho literal, em Obstrução (Zanin, Agência Brasil 2018), MP 471 (Zanin, Agência Brasil 2017) e MTST (Zanin, Conjur 2020), com `contestado: true`. Para Palestras e Quadrilhão, não foi localizada nota da defesa de Lula (Migalhas e A Gazeta foram reabertas; só há a nota da defesa de Vaccari).
- **M34 — G20**: o texto agora diz "147 membros fundadores, entre eles 81 países (InfoMoney); a Argentina aderiu no mesmo dia, e a Agência Brasil passou a registrar 82 países", com duas fontes da Agência Brasil.
- **M35**: no Minha Casa, Minha Vida, o período passou a "de 2009 até fevereiro de 2011", como na fonte. No Pé-de-Meia, o trecho do Estado de Minas era incoerente (R$ 116,6 **bilhões** para cerca de 4 milhões de estudantes) e foi retirado pela regra 10. A nova fonte é a Agência Brasil de 21/09/2026: "O Ministério da Educação estima que, desde 2024, o programa alcançou 6 milhões de estudantes". Não foi localizada página do MEC com o número; a de gov.br/mec/pt-br/pe-de-meia não traz o total.
- **M37 — `lula-acordo-mercosul-ue-2026`**: o texto agora diz que o Congresso concluiu a aprovação em março de 2026 e que Lula assinou o decreto de promulgação no fim de abril, com nova fonte da Agência Brasil de 24/03/2026. **Lacuna:** os números do decreto legislativo e do decreto presidencial não foram localizados (Planalto retornou 403).
- **M38 — posições**: em Reforma política, as evidências foram reordenadas, com a Lei 12.034 e a ADI 4543 primeiro. **Pendente:** em "STF e instituições", a evidência continua sendo a fala sobre a maconha (trecho diferente do usado na pauta Drogas). Não foi possível abrir fonte sobre as indicações ao STF (sem busca).
- **M43 — planos**: o antecedente foi acrescentado entre colchetes em quatro trechos (p. 48 "[sustentar o crescimento, ano após ano]", p. 18 "[para combater as desigualdades]", p. 20 "[dos povos indígenas]" e p. 36 "[Farmácia Popular]"), conferidos no texto do PDF (`research/raw/plano-lula-2026.txt`).
- **M45**: os trechos de JSON cru da Câmara foram trocados pela ementa e por "Órgão do Poder Executivo", com o título "autor: Poder Executivo" (posições e fato da PEC 18/2025; também a situação em fatos).
- **M46**: a tradução das duas citações em inglês (Al Jazeera: CIJ e "don't meddle") foi incluída no título da evidência, para manter o `trecho` literal. O fato `lula-posicao-eleicoes-interferencia-eua-2026` também ganhou tradução livre no resumo.
- **M49**: Constituinte com `data_inicio` 1986 (ano da eleição, conforme a fonte) e reservas com início em `2003-01`. A prisão duplicada foi removida (ver M17).

## Itens BAIXA

- **B5**: 1994 e 1998 com duas casas decimais (ver M19). Os percentuais de 2006 (60,8%) e 2022 (48,4%) seguem a precisão da fonte.
- **B6**: "Federação PSOL REDE" no resumo de `lula-registro-candidatura-2026`.
- **B8**: o texto atual já diz "Lei 12.382/2011, sancionada por Dilma Rousseff". Sem mudança.
- **B25**: ver regra 7.

## Lacunas e pendências (não resolvidas por falta de fonte aberta nesta execução)

1. **M11 — `lula-candidatura-2018-barrada`**: falta a data exata da decisão do TSE. Todas as páginas tentadas no TSE retornaram 403, e as URLs testadas na Agência Brasil, no g1 e no Conjur retornaram 404. `data_inicio` segue "2018".
2. **`lula-reacao-primeiro-turno-2026`**: com a Agência Brasil reclassificada como secundária, o fato ficou com uma única fonte secundária, abaixo do limiar. Precisa de uma segunda fonte independente sobre o discurso de 04/10/2026.
3. **M14** (assimetria entre o registro e os bens declarados em 2026): depende de acrescentar dados do TSE no item do Flávio (fora do escopo) ou de retirar do item do Lula. Mantido. Decisão do agente principal.
4. **M16** (TCU/PAC), **M37** (números dos decretos), **M38** (evidência de STF) e **A9** (decisão das palestras): ver acima.
5. **Coordenação com o lado Flávio**: veículo "TSE" nas evidências de plano de governo; Agência Senado como `secundaria`; INSS sem valor bloqueado nos dois lados (o agente principal informou que fará o mesmo).
