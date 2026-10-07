# R3b — justica-flavio-simetria (rodada 3, 2026-10-07)

Arquivo editado: `src/data/juridico/flavio.json`, que passou de 21 para 26 casos e de 9 para 14 casos pessoais. `npm run validate:data` terminou com 0 erros. Os 7 avisos são de `fatos/governos.json`, fora do escopo.

Objetivo: aplicar ao lado Flávio a mesma profundidade do lado Lula. Lá entraram petições e notícias-crime no STF autuadas com o candidato como requerido ou investigado e com decisão, representações por crimes contra a honra, investigações eleitorais e AIJEs. Critério: `research/CRITERIO-CASOS-PESSOAIS.md`.

## Método
- Cerca de 45 buscas WebSearch (extended), cobrindo os anos de 2003 a 2026 e os cinco eixos da tarefa: petições e notícias-crime no STF e no STJ, crimes contra a honra, MP-RJ e TJ-RJ no período da Alerj, ações eleitorais, e improbidade e ações populares.
- **Fonte primária decisiva: a pesquisa por parte no portal do STF** (`listarPartes.asp?tipoPesquisa=PARTE&termo=FLAVIO NANTES BOLSONARO`, com processos em trâmite e fora de trâmite). Ela lista 43 processos. Conferi a aba Partes de cada um, por curl e Chrome headless. Daí saíram todas as petições criminais em que Flávio figura como **REQDO.** (requerido) ou **INVEST.**:

| Processo | Autor | Situação | Decisão |
|---|---|---|---|
| Pet 9.240 (2020) | Natália Bonavides | arquivada em 28/04/2021 (Lewandowski) | **entrou** (card Abin/Receita) |
| Pet 9.339 (2020) | senadores do PT | extinta em 08/03/2021 (Lewandowski) | **entrou** (mesmo card) |
| Pet 9.887 (2021) | advogado Ricardo Bretanha Schmidt | extinta e remetida à PGR em 30/08/2021 | **fora**: nenhuma fonte aberta descreve o objeto (assunto no STF: "advocacia administrativa") |
| Pet 10.227 (2022) | Reginaldo Lopes | extinta e remetida à PGR em 25/02/2022 | **entrou** (mesmo card; distribuída por prevenção à Pet 9.240) |
| Pet 10.570 (2022) | Reginaldo Lopes | negativa de seguimento em 17/11/2023 (Mendonça) | **entrou** |
| Pet 11.499 (2023) | Michel Neves Winter (crimes contra a honra) | em trâmite (convertida em diligência em 05/06/2025) | **fora**: sem decisão final |
| Pet 13.173 (2024) | Fernando Antônio Ceciliano Jordão (queixa-crime por injúria) | punibilidade extinta pela retratação, em 20/05/2025 (Fux) | **entrou** |
| Pet 14.817 (2025) | Lindbergh Farias | sem andamento desde 28/10/2025 | **fora**: sem decisão |
| Pet 15.648 → Inq 5.045 | PF | já é card (calúnia contra Lula) | — |
| Pet 16.292 (2026) | Lindbergh Farias | vista à PGR em 30/06/2026, redistribuída a Mendonça | **fora** como card; entrou na linha do tempo do Dark Horse |
| Pet 16.369 → Inq 5.070 | PF | já é card (Dark Horse) | — |
| Pet 16.727 (2026) | Lindbergh Farias (assunto "Criminal Eleitoral") | conclusa à Presidência em 18/09/2026 | **fora**: sem decisão |

Os demais processos do STF com Flávio como parte foram descartados porque não são casos contra ele. Neles, Flávio é:
- **autor**: Pets 10.540, 13.390, 15.764, 16.220 e 16.307, e a AS 250;
- **impetrante ou paciente**: HC 167.741, Rcls 41.910 e 43.671;
- **amicus ou interessado**: AI 627.734, ARE 787.169, RE 1.057.258, SL 1.083, SL 1.135 e STP 77;
- **parte em controle de constitucionalidade estadual**, como deputado (assunto "Controle de Constitucionalidade"): AREs 831.843, 860.107, 865.451, 914.104 e 1.349.296, e REs 1.228.503, 1.254.863, 1.255.242 e 1.295.018;
- **parte em registro profissional na OAB**: ARE 1.333.722.

Os AREs 1.462.444, 1.492.239, 1.496.558 e 1.497.277 são recursos de Flávio contra condenações em **representações de propaganda eleitoral de 2022** (assuntos "Divulgação de Notícia Sabidamente Falsa" e "Extemporânea/Antecipada"). Pelo critério, ficam como nota, sem card. O mesmo vale para a representação da Federação Brasil da Esperança sobre as urnas (julho de 2026, que pedia multa de R$ 30 mil) e para a representação de Renan Santos/Missão sobre perfis estrangeiros (setembro de 2026).

- Um script (`scratchpad/justica-flavio-simetria/apply.js`) conferiu cada `trecho` novo por busca de substring normalizada (sem acento, aspas unificadas, espaços colapsados) contra o texto salvo nesta sessão. Também conferiu o limite de 300 caracteres. Resultado: **29 trechos, 0 falhas**. As abas do STF foram baixadas por curl em UTF-8, porque o Chrome corrompe acentos maiúsculos nesses fragmentos. Os PDFs das decisões (Pets 10.570 e 13.173) foram convertidos com `pdftotext -enc UTF-8`.

## Casos pessoais adicionados (5)
| id | status | data | fontes |
|---|---|---|---|
| flavio-pgr-representacao-desobediencia-acareacao-2020 | arquivado | 2020-10-21 | CartaCapital (Estadão Conteúdo), CNN Brasil, Brasil 247 |
| flavio-stf-noticias-crime-abin-receita-defesa (Pets 9.240, 9.339, 10.227) | arquivado | 2022-02-26 | STF (partes e andamentos das 3 Pets, primária), IstoÉ (2), Conjur, CartaCapital, CNN (defesa) |
| flavio-stf-pet10570-imoveis-dinheiro-vivo | arquivado (negativa de seguimento) | 2023-12-05 | STF (partes, andamentos, decisão em PDF), Correio Braziliense, Diário do Poder |
| flavio-stf-queixa-crime-injuria-angra-pet13173 | arquivado (extinção da punibilidade por retratação) | 2025-05-27 | STF (decisão em PDF, andamentos, partes) |
| flavio-aije-2026-interferencia-estrangeira (Aije 0602222-72.2026.6.00.0000) | investigado | 2026-09-24 | Band, Congresso em Foco, Conjur, Poder360 (negativa de Flávio) |

Decisões:
- **Representação à PGR (acareação, 2020).** É procedimento do MP com decisão formal de arquivamento da PGR, em que Flávio era o representado. Foi tratada como análoga às representações arquivadas do lado Lula. Ela é distinta do inquérito do vazamento da Furna da Onça, no qual Flávio foi só testemunha (descarte da R3 mantido). **Agente principal:** se o critério exigir autuação no STF, este card sai. Não houve autuação no STF; a decisão é da PGR.
- **Abin/GSI/Receita.** As três petições foram agrupadas num só card, por tratarem do mesmo fato: o suposto uso de órgãos do governo em favor da defesa no caso "rachadinha". A Pet 10.227 foi distribuída por prevenção à Pet 9.240, com a Pet 9.339 como processo relacionado. Para a Pet 9.339, a única fonte é o STF (partes e andamentos), que não descreve o pedido. O vínculo com o tema vem da prevenção registrada no próprio STF e da decisão, que remete à notícia de fato NF-PGR 1.00.000.020723/2020-21. O desfecho dessa notícia de fato da PGR não foi localizado. A investigação da PF sobre a "Abin paralela" (2024) já está no card de governo da Abin.
- **Pet 10.570.** O processo que justificou a prevenção (Pet 10.562) não aparece entre os processos de Flávio no portal do STF e não entrou. Existe um pedido conexo do senador Randolfe Rodrigues sobre o mesmo tema: em abril de 2025, a PGR opinou pelo arquivamento do agravo (Gazeta do Povo, 04/04/2025, aberta). Não confirmei se esse pedido corresponde à Pet 10.562. Não foi localizada manifestação pública de Flávio sobre a petição. Em 2022, ele tentou retirar do ar as reportagens do UOL (Correio Braziliense, 20/09/2022), mas isso não é versão da defesa no processo. Por isso o card ficou com `contestado: false`.
- **Pet 13.173.** Só há fonte primária: a decisão de Fux, os andamentos e as partes. Nenhum veículo noticiou o caso nas buscas. Não confirmei se o querelante é o ex-presidente da Alerj André Ceciliano; o card usa o nome exatamente como consta no STF. O status é `arquivado`, porque a taxonomia não tem valor para extinção da punibilidade por retratação; o motivo está em `status_motivo`. Na prática, a retratação é a versão da defesa e consta do resumo.
- **AIJE de interferência estrangeira.** Segue o mesmo tratamento das demais AIJEs de 2026 (status `investigado`). Não foi localizada decisão de admissibilidade do corregedor.

## Atualizações em casos existentes
- **Inquérito eleitoral (declaração de bens).** Entrou a fonte primária do TRE-RJ (notícia de 23/05/2023, aberta por Chrome headless). Ela fecha a lacuna da R3, que tinha recebido 403. A linha do tempo de 2023 agora cita o número do inquérito (0600122-62.2021.6.19.0204) e aponta para essa fonte.
- **Rachadinha.** Entrou o inquérito do MP-RJ sobre suposta contratação de **funcionários fantasmas**, aberto em 23/09/2019 (Migalhas; Gazeta do Povo/Estadão Conteúdo). O MP-RJ disse que o objeto é diferente do da rachadinha. Mesmo assim, ele foi registrado na linha do tempo da rachadinha, e não como card próprio, por três motivos:
  - não há desfecho documentado;
  - a denúncia de 2020 tratou de "assessores fantasmas" dentro do esquema (CNN, 24/11/2020, aberta: "MP cita localização de celulares de 'funcionários fantasmas' de Flávio Bolsonaro");
  - o procedimento cível foi arquivado por prescrição em 2024.

  **Agente principal:** se preferir card próprio, há duas fontes secundárias para a abertura, e o status seria `investigado`, com última fonte em novembro de 2019, como no caso Portugal Telecom do lado Lula.
- **Dark Horse.** Entrou a Pet 16.292 (STF, primária). A R3 dizia que o pedido de Lindbergh para incluir Flávio no Inq 4.995 "não tinha autuação própria". Na verdade, ele foi autuado como Pet 16.292 em 22/06/2026, redistribuído por prevenção a André Mendonça e enviado à PGR em 30/06/2026. Até 07/10/2026 não havia decisão.

## Descartados (com motivo)
- **Inq 4.866 (STF, Correios/Postal Off, 2021–2023).** A aba Partes não lista investigado (segredo de justiça). Segundo o próprio pedido de Lindbergh (VG Notícias, 28/09/2026), "o senador não chegou a ser formalmente investigado naquele procedimento". O novo pedido de Lindbergh (setembro de 2026) não tem decisão.
- **Representações de 2026 sem decisão:**
  - Henrique Vieira, Erika Hilton e Lindbergh sobre a viagem aos EUA e o tarifaço (enviadas por Moraes à PGR em junho de 2026);
  - PSOL e Rede à PGR sobre PCC e CV como organizações terroristas (29/05/2026);
  - PSOL à PGR sobre a emenda ao Ifop/"Peixe" e o pedido de Uczai a Dino;
  - pedido sobre o advogado Willer Tomaz (ICL);
  - notícia-crime do Missão sobre a filiação (contra "todos os envolvidos", sem Flávio como investigado nominal).

  Nenhuma dessas tem decisão localizada.
- **AGU/PGR sobre a interferência dos EUA (outubro de 2026).** Gonet arquivou o pedido da AGU, que não tinha Flávio como investigado; a PF abriu apuração própria. Não é caso de Flávio.
- **Pet 9.887, Pet 11.499, Pet 14.817 e Pet 16.727:** ver tabela acima.
- **"Entidade processa Flávio por chamar Renan de vagabundo" (Gazeta do Povo, 2021):** coluna satírica.
- **Ações cíveis de danos morais em que Flávio é autor e perdeu** (Camila Moreno, usuários do X): ele é autor, e o caso não se encaixa no critério.
- **Procedimentos do MP-RJ ou do TJ-RJ no período da Alerj (2003–2018), além da rachadinha e do inquérito dos funcionários fantasmas:** nada localizado. As buscas cobriram improbidade, verba de gabinete, homofobia e injúria. O processo por declarações de 2011 sobre homossexualidade é de Jair Bolsonaro.
- **Ações eleitorais de 2014, 2016 (prefeitura do Rio) e 2018 (Senado) com Flávio como réu:** nada localizado além do inquérito eleitoral sobre declaração de bens, que já tem card.
- **Ações de improbidade ou ações populares além da do BRB:** nada localizado. A ação de improbidade do MP-RJ de 2023 tem como réus oito ex-assessores, e não Flávio.

## Lacunas
- Objeto da Pet 9.887 (2021), que não foi descrito em fonte aberta.
- Desfecho da notícia de fato NF-PGR 1.00.000.020723/2020-21 (Abin/GSI).
- Desfecho do inquérito do MP-RJ sobre funcionários fantasmas (2019).
- Decisões pendentes: Pets 11.499, 14.817, 16.292 e 16.727; admissibilidade da Aije 0602222-72.2026.
- Identificação pública do querelante da Pet 13.173.

## Fonte única
- Pet 13.173: só fontes primárias do STF (decisão, andamentos e partes). Isso atende ao limiar.
- Pet 9.339: só fontes primárias do STF, dentro de um card com outras fontes secundárias.
