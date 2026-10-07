# LACUNAS

Fatos/fontes procurados e não encontrados, APIs que falharam e itens para revisão humana.

Formato: `- [área] descrição · tentativa · data`

## Revisão humana obrigatória
- [sobre] RESPONSAVEL e CONTATO não preenchidos no briefing (Lei 9.504/97 art. 57-D veda anonimato). Preencher antes de publicar.

## Pesquisa (consolidado em 2026-10-07)
- [busca] A cota de buscas na web da sessão (WebSearch, ~200) esgotou durante as trilhas T1–T8; rodadas de lacunas e revisões seguiram só com navegação direta (WebFetch/curl), APIs oficiais e referências. Itens abaixo podem ser fechados com nova rodada de busca.
- [jurídico/Lula] Destino do inquérito Portugal Telecom/Marcos Valério após 2017 (status "investigado" pode estar desatualizado). Ver research/G-lula-lacunas.md.
- [jurídico/Lula] Valores do Mensalão segundo STF/PGR; recebimento da denúncia contra Juscelino Filho; decisão de Toffoli (2025) sobre Vaccari; segunda fonte para "palestras" e "invasão do triplex" (só Conjur).
- [jurídico/Lula] Família e entorno: só 1 caso (inquéritos de 2026 sobre Fábio Luís "Lulinha"); verificar outros casos de familiares (ex.: Operação Mapa da Mina, 2019) para simetria com o lado Flávio (6 casos de família).
- [jurídico/Flávio] Inquérito derivado da CPI da Covid: número não identificado; o Inq 5014 (Dino) transitou em julgado em 20/07/2026 — se for o mesmo, o status "investigado" está desatualizado. Revisão humana prioritária.
- [jurídico/Flávio] Adriano da Nóbrega e vazamento da Furna da Onça: sem fonte de investigação formal de Flávio (não criados como casos). Mansão/BRB tratada como controvérsia.
- [jurídico/família] Decisão do STF sobre pedido de arquivamento das joias (Pet 11.645) pendente em 28/09/2026.
- [governos] Taxa PRODES 2022 consolidada não encontrada (usado Imazon); Luz para Todos sem total até 2010; críticas de Lula I em menor proporção (33%) que os demais governos.
- [séries] Matrículas no ensino superior (Censo da Educação Superior) não coletadas; cobertura vacinal só até 2022; carga tributária bruta total sem API (usado governo central/Banco Mundial); EMBI+ só até 2024.
- [eleição] Data de diplomação não confirmada (tse.jus.br 403); glossário sem "pontos percentuais" e "DivulgaCandContas".
- [fontes únicas] Itens com uma só fonte secundária listados em research/T1..T8 e G-*.md (seção "fonte única").
- [revisão humana] Pé-de-Meia (fatos/lula.json, lula-pe-de-meia-2024): o trecho literal do Estado de Minas traz valores de R$ 116,6 bilhões e R$ 102,14 bilhões, provavelmente erro do jornal; o resumo usa só o número de estudantes. Trocar por fonte do MEC.
- [revisão humana] Juscelino Filho: situação parada em 08/04/2025 (recebimento da denúncia não confirmado).
- [revisão humana] AP 2782 (Eduardo Bolsonaro): sem versão da defesa e sem confirmação de trânsito em julgado.
- [verificador] noticias.stf.jus.br exige JavaScript (desafio AWS WAF) e alguns sites bloqueiam o fetch do Node; scripts/verify-trechos.ts marca essas fontes como inacessíveis (os revisores conferiram com Chrome headless e curl).

## Rodada 3 (2026-10-07, busca na web restabelecida)
- Fechadas: casos pessoais do Flávio (3 → 14) e do Lula (15 → 29) com o mesmo critério; fatos com fonte única (15 → 0); atuação de Flávio na Alerj; data do indeferimento de 2018 (TSE); diplomação (18/12/2026); Luz para Todos; críticas de Lula I; matrículas no ensino superior; carga tributária bruta; PRODES 2025 consolidado.
- Abertas: número do inquérito derivado da CPI da Pandemia; Portugal Telecom após 2017; Juscelino Filho; joias; lista completa das 51 leis de Flávio na Alerj; cobertura vacinal após 2022; carga tributária bruta antes de 2010. Detalhes em research/R3-*.md.
