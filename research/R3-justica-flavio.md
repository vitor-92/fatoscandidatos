# R3 — justica-flavio (rodada 3, 2026-10-07)

Arquivo editado: `src/data/juridico/flavio.json` (15 → 21 casos; 3 → 9 casos pessoais). `npm run validate:data`: 0 erros. Os 7 avisos são de `fatos/governos.json` e estão fora deste escopo.

Critério aplicado: `research/CRITERIO-CASOS-PESSOAIS.md`. Só entrou procedimento em que Flávio figura formalmente como investigado ou parte ré, sempre com fonte aberta nesta sessão e trecho literal. Os trechos foram conferidos por script: busca de substring normalizada no texto baixado da página.

## Casos pessoais adicionados

| id | status | data do status | fontes |
|---|---|---|---|
| flavio-inquerito-eleitoral-declaracao-bens | arquivado | 2023-05-23 | CartaCapital, Estado de Minas (Folhapress), Congresso em Foco, Exame, Jornal de Brasília (2), Notícias Agrícolas (Estadão Conteúdo) |
| flavio-acao-popular-financiamento-brb | improcedente | 2025-11-03 | Metrópoles (2), Revista Oeste, O Tempo, Crusoé, CartaCapital, Diario de Pernambuco (Estadão Conteúdo) |
| flavio-inquerito-calunia-lula-inq5045 | investigado | 2026-07-29 | STF (andamentos e partes do Inq 5045, primária), Agência Brasil, Diário do Grande ABC (Estadão), Jornal de Brasília, CNN Brasil |
| flavio-aije-2022-ecossistema-desinformacao | investigado | 2026-07-27 | O Sul (com informações de O Globo), Jornal de Brasília |
| flavio-aije-2026-barretos | investigado | 2026-09-09 | O Povo (Agência Estado), Banda B |
| flavio-aije-2026-collabs-instagram | investigado | 2026-09-22 | Poder360, Metrópoles, SBT News, CNN Brasil |

Decisões:
- **Inquérito eleitoral sobre declarações de bens.** As pistas 1 e 2 (Congresso em Foco e Jornal de Brasília, 2019; Notícias Agrícolas, 2020) tratam do **mesmo** inquérito. Ele foi aberto em 2018 na PRE-RJ e passou pela PF, pela PGR (para análise do foro), pela 204ª Zona Eleitoral e pela 2ª CCR do MPF. O TRE-RJ o arquivou em habeas corpus em 23/05/2023, por unanimidade, por excesso de prazo. O "MP mantém inquérito sobre bens" (pista 2) não é um PIC distinto da rachadinha: é esse inquérito eleitoral. A apuração de imóveis feita pelo Gaecc já está no card da rachadinha. Valor: nenhum, porque não houve acusação de valor.
- **Fonte primária do TRE-RJ.** A notícia "TRE-RJ concede habeas corpus a Flávio Bolsonaro" (tre-rj.jus.br, maio de 2023) retornou 403 e não foi gravada. O caso tem 2 secundárias independentes para o arquivamento: CartaCapital e Folhapress, via EM.
- **BRB/mansão.** O caso entrou como pessoal por causa da **ação popular** de Erika Kokay. Nela, Flávio é corréu ("sem prejuízo aos réus", Metrópoles). A ação popular foi tratada como análoga à ação civil por dano ao erário prevista no critério. Status `improcedente`: sentença de 01/07/2025, mantida pela 4ª Turma Cível do TJDFT em 03/11/2025. O procedimento do MPDFT de 2021 foi arquivado quando a ação popular foi proposta (Crusoé), e não há fonte de que Flávio fosse o investigado formal nesse procedimento. A apuração da PF de outubro de 2026, dentro do inquérito BRB/Master, ficou na linha do tempo, e nenhuma fonte o põe como investigado formal. **Atenção (agente principal):** já existe em `fatos/flavio.json` o fato de controvérsia `flavio-financiamento-brb-mansao-brasilia`. Avaliar se mantém os dois ou se ajusta o fato para remeter ao caso.
- **Inq 5045 (calúnia contra Lula).** Flávio aparece como "INVEST." na aba Partes do STF. A Pet 15648 foi reautuada em 22/04/2026. Último andamento público: 29/07/2026, com vista à PGR desde 28/07. Até a consulta de 07/10/2026 não havia denúncia nem arquivamento. A versão da defesa vem da CNN (nota da defesa).
- **AIJEs.** Entraram como pessoais porque Flávio é parte ("investigado") em ação judicial eleitoral que pede cassação e inelegibilidade, conforme a pista 6. Status `investigado`, porque a taxonomia não tem valor específico para AIJE em curso. A AIJE de 2022 ("ecossistema") tem só fontes secundárias. O Sul reproduz O Globo, que tem paywall, e o Jornal de Brasília fala em "filhos de Bolsonaro". O número do processo não foi localizado. Na AIJE de Barretos não foi localizada a versão da defesa: o Estadão registrou "espaço aberto".
- **Simetria (agente principal).** Flávio também é **autor** de AIJE contra Lula e Alckmin (28/09/2026, sobre o Ministério da Cultura; tse.jus.br). Se o lado Lula não registrar AIJEs em que Lula é investigado (2022 e 2026), haverá assimetria de critério. Recomenda-se aplicar a mesma regra nos dois lados.

## Atualizações em casos existentes
- **Rachadinha.** Nova fonte do Brasil de Fato (03/10/2026): a denúncia não foi julgada no mérito e não há reabertura. `status_atualizado_em` passou para 2026-10-03.
- **Dark Horse (Inq 5070).** Nova fonte do Brasil de Fato (03/10/2026). Os andamentos do STF, consultados em 07/10/2026, não mostram movimentação depois de 29/09/2026. `status_atualizado_em` passou para 2026-10-03. Sem denúncia.
  - A frente de **emendas** (Pet 16.070, relator Dino, Operação Make Up) **não** tem Flávio como investigado formal. Segundo o Vermelho (12/09/2026): "A operação não tem Flávio como alvo direto". Não foi criado card.
  - O pedido de Lindbergh Farias (18/05/2026) para incluir Flávio e Jair no Inq 4995 não teve desfecho localizado. Pela nossa leitura, foi absorvido pela abertura do Inq 5070. Não entra no critério, por não ter autuação própria com decisão.
- **CPI da Pandemia.** Entrou a fonte primária (notícia do STF de 18/09/2025, que cita Flávio entre os agentes apontados pela CPI) e a notícia da Metrópoles de 13/01/2026 (pedido de prorrogação da PF).
  - **Número do inquérito:** não identificado. Os dois inquéritos sigilosos de Dino abertos na data são o Inq 5014 (autuado em 18/09/2025, distribuído por **sorteio**, transitado em julgado e arquivado em 20/07/2026) e o Inq 5015 (autuado em 19/09/2025, distribuído **por prevenção**, sem outros andamentos).
  - A distribuição por prevenção na mesma data em que a Pet 10.064 registra "Processo findo" sugere o **Inq 5015**, mas sem confirmação.
  - O Aos Fatos (06/08/2026), **depois** de 20/07/2026, afirma que o inquérito segue em andamento. Por isso o Inq 5014 provavelmente não é o da CPI, e o status `investigado` foi mantido.
- **Joias (Pet 11.645).** Os andamentos consultados em 07/10/2026 não mostram decisão sobre o pedido de arquivamento. Última movimentação: concluso em 28/09/2026. Só o texto de `status_envolvidos` foi atualizado.
- **AP 2782 (Eduardo).** O **trânsito em julgado foi certificado em 05/10/2026** (fonte primária: andamentos do STF). Entrou a versão da defesa (DPU), via Congresso em Foco, e o caso passou a `contestado: true`.
- **Milton Ribeiro.** Entraram o Correio Braziliense (21/08/2024: o MPF pede retomada; ficam pendentes o pedido de arquivamento em relação a Bolsonaro e o pedido de anulação da operação) e o Estadão Verifica via Terra (15/08/2025: inquérito aberto, "fase de instrução"). Não foi localizada denúncia nem arquivamento até a data da última fonte.
- **Abin.** Em 20/07/2026, Moraes arquivou o caso em relação a Jair Bolsonaro e Ramagem ("ne bis in idem") e enviou os fatos remanescentes, inclusive os de Carlos Bolsonaro, à Justiça Federal de 1ª instância. Fontes: Itatiaia e IstoÉ. O resumo foi encurtado.
- **Cartão de vacina.** Sem novidade localizada depois do arquivamento de 28/03/2025 em relação a Jair Bolsonaro. Mantido.
- **INSS.** A pedido do agente principal, a ressalva foi harmonizada com o texto "segundo a investigação, parte desse valor pode ter sido descontada ilegalmente; o ministro da CGU, Vinicius de Carvalho, afirmou que seria precipitado considerar ilegal todo o montante". O texto foi conferido na Agência Brasil de 23/04/2025, e entrou nova fonte com o trecho literal ("Mas seria precipitado dizer que todo este montante é ilegal...").

## Descartados (não entram como caso)
- **Vazamento da Furna da Onça (2020).** Flávio foi ouvido pelo MPF **como testemunha** em 20/07/2020 (Poder360: "Flávio falou na condição de testemunha"). O inquérito anterior da PF sobre o vazamento tinha sido arquivado por falta de provas (CNN). Não há fonte de que tenha sido investigado.
- **Procedimento do MPDFT sobre o empréstimo do BRB (2021).** Foi arquivado administrativamente quando a ação popular foi proposta. Ficou dentro do card da ação popular.
- **Pedido de Lindbergh para incluir Flávio no Inq 4995 (maio de 2026) e pedido do PSOL sobre o tarifaço (junho de 2026, Gazeta do Povo).** São representações sem autuação própria e sem decisão localizada.
- **Correios / Postal Off.** Segundo a CartaCapital, "jamais foi investigado" (já registrado em T4).
- **Adriano da Nóbrega.** Nenhuma fonte de investigação formal de Flávio.
- **Alfredo Gaspar (vice).** A apuração de estupro foi arquivada por Gilmar Mendes em 06/10/2026. Não envolve Flávio.
- **Multa de propaganda no TSE (outubro de 2026).** É multa administrativa e não entra no critério (já registrado em T4).
- **Pet 10.064 e notícias-crime da CPI arquivadas em 2022 (PGR/Lindôra).** Referem-se a Jair Bolsonaro e outros. A petição em que Flávio aparece é a de incitação ao crime, que virou o inquérito de 2025 (card existente).

## Lacunas
- Número do inquérito derivado da CPI da Pandemia (Inq 5015?).
- Fonte primária do TRE-RJ sobre o habeas corpus de 23/05/2023 (403).
- Número do processo da AIJE de 2022 e versão da defesa de Flávio nessa AIJE e na de Barretos.
- Desfecho da manifestação da PGR no Inq 5045 (vista desde 28/07/2026).
- Data exata em que a PF passou a analisar o financiamento do BRB, e se Flávio será incluído como investigado.

## Fonte única secundária
- AIJE 2022: O Sul (O Globo) é a única fonte que nomeia Flávio entre os alvos; o Jornal de Brasília confirma os "filhos de Bolsonaro" entre os 81 perfis.
- Barretos: O Povo (Agência Estado) e Banda B (citando Ric.com.br) são duas secundárias. O Jornal de Barretos também confirma.
