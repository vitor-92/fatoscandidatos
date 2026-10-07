# F5.3 — Correções do lado Flávio Bolsonaro

- Data: 07/10/2026
- Escopo editado: `src/data/fatos/flavio.json`, `src/data/juridico/flavio.json`, `src/data/posicoes/flavio.json`, `src/data/planos/flavio.json`.
- Base: `research/F53-revisao-editorial.md` e `research/REGRAS-CORRECAO-F53.md`.
- Validação: `npm run validate:data` → 55 arquivos, 0 erros, 0 avisos.
- Nada foi commitado.

## Regras transversais

- **Regra 6 (tipo de fonte):** todas as fontes da Agência Senado (`www12.senado.leg.br/noticias`) passaram de `primaria` para `secundaria`: 11 em fatos e 1 em jurídico. Li a regra 6 ao pé da letra ("Agência Senado … são secundaria"). Nenhuma das páginas reproduz documento oficial integral. A Agência Brasil e a TV Brasil já estavam como `secundaria`. O STF (notícias e andamentos), o TSE (dados abertos e resultados), os dados abertos e pronunciamentos do Senado e a Alerj continuam `primaria`. O lado Lula não tem fontes da Agência Senado, então essa leitura não cria assimetria.
- **Regra 7 (veículo):** "TSE — proposta de governo registrada" virou "TSE" (30 evidências em posições). Os demais veículos já seguiam o padrão ("Senado Federal", "STF", "TSE", "Agência Brasil", "Agência Senado").
- **Regra 8 (controvérsia):** revisei os 6 fatos do Flávio nessa categoria.
  - `flavio-encontro-trump-casa-branca-2026-05` → `posicao` (A5). As fontes não registram contestação.
  - `flavio-manifestacao-ustr-tarifa-2026-07` → `posicao` (A5). As fontes não registram contestação.
  - Ficaram em `controversia`:
    - `flavio-homenagens-adriano-da-nobrega-alerj`: investigação jornalística do Estadão.
    - `flavio-preco-candidatura-2025-12`: críticas documentadas pela Al Jazeera, entre elas a do presidente do PT. Acrescentei a fonte com o trecho.
    - `flavio-patrocinio-vorcaro-filme-dark-horse`: reportagem do Intercept e apuração da PF.
    - `flavio-financiamento-brb-mansao-brasilia`: procedimento do MPDFT em 2021 e reportagens de 2026.
  - Resultado: controvérsias do Flávio passaram de 6 para 4 (Lula tem 3).

## Itens ALTA

- **A4** `flavio-financiamento-brb-mansao-brasilia`:
  - Título passou a "Financiamento do BRB para compra de casa em Brasília (2021)", sem "mansão" e sem a PF no título.
  - BRB e MPDFT aparecem por extenso na primeira ocorrência.
  - O item continua em Controvérsias e não foi levado à Justiça, porque as reportagens não informam se Flávio é investigado formalmente nessa frente (já dito em `detalhes`).
- **A5:** ver regra 8.
- **A6** Vorcaro: o fato e o caso jurídico agora trazem a mesma informação, com a origem de cada valor: Intercept, US$ 24 milhões (cerca de R$ 134 milhões, segundo a BBC News Brasil); TV Brasil, citando relatórios da PF, R$ 131 milhões.
  - As fontes não permitem afirmar que se trata do mesmo valor convertido a câmbios diferentes, por isso os dois aparecem com atribuição.
  - Fonte BBC/Terra acrescentada ao fato. Fontes BBC/Terra (trecho do Intercept) e TV Brasil acrescentadas ao caso.
  - O evento de maio aponta para a fonte certa, e foi incluído o evento de 12/09/2026 (TV Brasil).
  - `valores` continua vazio: não há denúncia, e a regra 1 só soma valores de caso com denúncia.
  - `detalhes` do fato não cita mais a "trilha jurídica (T4)".
- **A7 / regra 3** PL da Dosimetria: `flavio-voto-pl-2162-2023-dosimetria` (resumo) e a pauta `anistia-8-de-janeiro` em posições usam agora a descrição combinada: "projeto que reduz penas de condenados pelos atos de 8 de janeiro de 2023 e pela trama golpista julgada pelo STF". O título trocou "8/1" por "8 de Janeiro".
  - Observação: a descrição combinada contém "trama golpista", termo que o M22 pede para retirar da voz do site. Mantive a descrição para que os dois perfis fiquem simétricos e corrigi o M22 nos outros pontos. A decisão final fica com o coordenador.
- **A10** Salles:
  - Título: "Ricardo Salles: ação penal sobre exportação de madeira (Operação Akuanduba)".
  - Em `versoes_conflitantes`, a acusação ficou atribuída: "Segundo a PF e o MPF, …".
- **A11** Abin:
  - Título: "Abin: investigação sobre monitoramento de autoridades no governo Bolsonaro ("Abin paralela")". Não usei o período "2019–2022" porque nenhuma fonte do caso o traz literalmente.
  - Resumo: "Segundo o relatório final da Polícia Federal…".
  - Abin por extenso.
- **A12** Cartão de vacinação:
  - Título: "Jair Bolsonaro: inquérito sobre dados do cartão de vacinação".
  - Resumo e linha do tempo atribuem a conclusão à PF ("Segundo a Polícia Federal…").
- **A13 / regra 1** `flavio-rachadinha-alerj`:
  - O R$ 6,1 milhões continua na soma pessoal. Pela regra 1, entra o valor total de esquema que a acusação diz que o candidato liderou.
  - A `descricao` agora diz exatamente isso, com atribuição: "Segundo a denúncia do MP-RJ, valor total desviado da Alerj pelo esquema que, segundo a acusação, Flávio Bolsonaro liderou…".
  - Acrescentei uma fonte da IstoÉ com o trecho "a Promotoria acusa Flávio Bolsonaro de liderar uma organização criminosa".
  - `versoes_conflitantes` foi reescrito na voz da denúncia.
  - Revisei os outros casos pessoais do Flávio: Dark Horse e CPI da Pandemia não têm denúncia, portanto não têm valor a somar.
- **A20** INSS (`flavio-governo-inss-descontos-associativos-2019-2022`): o resumo traz os R$ 6,3 bilhões descontados por entidades investigadas entre 2019 e 2024, com a ressalva "segundo os investigadores, só parte desse valor pode ter sido descontada ilegalmente". Nova fonte da Agência Brasil com o trecho literal.
  - Nota para o lado Lula: a fonte atribui a ressalva "aos investigadores", não à CGU nominalmente. Por isso não usei "a CGU ressalva".

## Itens MÉDIA

- **M3:** CAE, CCJ, CSP, CDR e CTFC por extenso, com os nomes oficiais dos dados abertos do Senado. O título deixou de abrir com sigla solta.
- **M4:** frase reescrita: "As fontes divergem quanto ao registro da filiação; não há contestação entre partes." Datas por extenso.
- **M5** PEC 32/2019: agora diz "Desde 13 de maio de 2026, quando o relator Marcio Bittar devolveu a matéria, a proposta aguarda designação de relator na CCJ, segundo o Senado (consulta em 7 de outubro de 2026)". Duas fontes primárias acrescentadas (dados abertos, processo 7733780).
- **M6** "Preço":
  - Saiu o verbo "recuou". Novo título: 'Disse ter "um preço" para desistir da candidatura; depois, que "não há preço"'.
  - A crítica documentada entrou no resumo, com fonte.
  - A nota "Fonte única secundária" saiu de `detalhes` (regra 5).
  - **Lacuna:** continua sendo um único veículo (Al Jazeera). As buscas internas de Poder360, CNN Brasil e Agência Brasil não acharam uma segunda fonte independente. Sem WebSearch, não foi possível. Recomenda-se acrescentar uma fonte nacional ou retirar o item.
- **M7** Missão:
  - A afirmação passou a ser atribuída: "Segundo a Gazeta do Povo, o TSE atribuiu o caso a sabotagem…".
  - **Lacuna:** a nota do TSE (primária) não pôde ser aberta, porque tse.jus.br responde HTTP 403 a curl e WebFetch.
- **M8** "Atuação parlamentar":
  - O texto do template já foi ajustado por outro agente e não promete mais a Alerj.
  - Não há fatos da Alerj com fonte que sejam realização. O único fato com fonte da Alerj é `flavio-homenagens-adriano-da-nobrega-alerj`, que é controvérsia e assim deve ficar.
  - Nenhum fato foi reclassificado.
  - **Lacuna:** leis e projetos de autoria de Flávio na Alerj (2003–2019) não foram pesquisados.
- **M14** registro da candidatura (`flavio-registro-candidatura-tse-2026`): resumo simétrico ao de Lula: "O registro consta como deferido e declarou R$ 8,2 milhões em bens."
  - Fontes:
    - TSE, dados abertos `bem_candidato_2026.zip` (gerado em 05/10/2026): 9 bens do SQ 280002551544, que somam R$ 8.186.555,83, com a maior linha (casa no Lago Sul, R$ 6.226.043,80) como trecho.
    - Nexo Jornal (mesma fonte do lado Lula): "Situação do registro Deferido" e "Total dos 9 bens declarados R$ 8.186.555,83".
  - No `consulta_cand_2026.zip` do TSE, o campo DS_SITUACAO_CANDIDATURA vem "#NE" (não preenchido) para os dois candidatos. Por isso o "deferido" vem do Nexo, igual ao lado Lula. Conferência: no mesmo arquivo do TSE, os bens de Lula somam R$ 4.775.650,64, o que bate com os R$ 4,8 milhões do perfil dele.
  - A nota técnica "HTTP 403" saiu de `detalhes`.
- **M15:** a Agência Brasil já era `secundaria` no lado Flávio. Com a regra 6, a Agência Senado também passou a `secundaria`.
- **M21 / regra 4:** todos os `status_envolvidos` e `status_motivo` do jurídico de Flávio estão sem enum cru e sem data ISO, com datas por extenso:
  - casos da família: trama golpista, joias, cartão de vacinação, inelegibilidade e Eduardo;
  - casos de governo: Abin, Milton Ribeiro, Covaxin, Salles, orçamento secreto e INSS;
  - casos pessoais: `status_motivo` da rachadinha e do Dark Horse.
  - No resumo da AP 2668, "como líder de organização criminosa" passou a "segundo a decisão, ele liderou…".
- **M22:** saiu "trama golpista" na voz do site:
  - Eduardo: título "coação no curso da ação penal da tentativa de golpe de Estado (AP 2782)";
  - Abin: Ramagem "condenado na ação penal da tentativa de golpe de Estado (AP 2668)".
  - O id `flavio-familia-jair-trama-golpista-ap2668` e o título da matéria da CNN, que é citação, foram mantidos.
- **M23:** padronizado como 'Caso "rachadinha" no gabinete da Alerj' (Flávio) e 'Carlos Bolsonaro: caso "rachadinha" na Câmara Municipal do Rio'. Saiu o "suposta".
- **M26** INSS: entrou no caso de contexto do Flávio o mesmo valor bloqueado que aparece no de Lula (R$ 1 bilhão, 2025, tipo `bloqueado`), com a nota "abrange descontos de 2019 a 2024, período dos governos Bolsonaro e Lula III; o mesmo valor aparece no caso correspondente de Lula". A fonte nova é o trecho literal da Agência Brasil ("ordens de sequestro de bens no valor de mais de R$ 1 bilhão").
- **M27** Milton Ribeiro: o status agora diz "Não foi localizada informação pública sobre a situação processual posterior a 5 de julho de 2022". Saiu o "nesta pesquisa".
  - **Lacuna:** o desfecho posterior a 2022 não foi localizado sem busca.
- **M28** Covaxin: evento de 29/05/2026 reescrito ("o andamento público do Inq 4875 registra nova remessa ao arquivo do STF; decisões de 2024 e 2026 do relator, Flávio Dino, estão sob sigilo").
- **M29 / B20** CPI: título "Inquérito no STF aberto em 2025 a partir do relatório da CPI da Pandemia". O resumo usa "CPI da Pandemia (Covid-19)". O status `investigado` tem três fontes: Agência Brasil e SBT News (abertura em 2025) e Aos Fatos (agosto de 2026).
- **M30** versão da defesa no caso CPI da Pandemia:
  - **Lacuna:** as fontes abertas (Agência Brasil, SBT News) não trazem manifestação de Flávio, e não houve como buscar outra.
- **M43** planos: trechos recortados receberam o antecedente entre colchetes, conferido no texto do PDF (`research/raw/plano-flavio-2026.txt`):
  - "esse ritmo" (p. 49);
  - "enfraquecê-la" / Lei das Estatais (p. 70);
  - "retomar esse ritmo" / titulação rural (p. 54);
  - "o oposto" (p. 62);
  - sujeito de "Se não decidir" (p. 50);
  - "Isso inclui o corte" (p. 69).
- **M44:** já resolvido no template ("até cinco trechos por tema"). Nada a mudar no dado.

## Itens BAIXA

- **B2:** datas por extenso nos títulos (anúncio de 5 de dezembro de 2025; convenção de 25 de julho de 2026) e nos `detalhes` (1º turno, isenção do IR, homenagens, Republicanos).
- **B3:**
  - Alerj por extenso em `flavio-eleito-deputado-estadual-2002`;
  - BRB e MPDFT por extenso no fato do financiamento;
  - MP-RJ, Alerj e Coaf por extenso no resumo da rachadinha.
- **Regra 5 (notas internas em campo público):**
  - saíram "ver notas da trilha", "trilha jurídica (T4)", "tratados na trilha jurídica", "Fonte única secundária", "HTTP 403" e "votacao?codigoMateria=…";
  - "Cálculo desta pesquisa" passou a "Cálculo do site".

## Efeitos da reclassificação no limiar de evidência

- `flavio-formacao-direito` só tinha a Agência Senado. Acrescentei o TSE (`consulta_cand_2026.zip`, grau de instrução "SUPERIOR COMPLETO"). O título passou a "Formou-se em Direito, segundo a Agência Senado".
  - **Lacuna:** o curso de Direito continua apoiado só na Agência Senado. O cadastro do Senado (dados abertos e perfil) não traz o histórico acadêmico.
- Os demais itens com Agência Senado continuam com ao menos 1 primária ou 2 secundárias independentes.

## Lacunas encontradas fora do relatório (não corrigidas)

- `flavio-convencao-pl-2026`: tem uma única fonte, secundária (Agência Brasil). Fica abaixo do limiar.
- `flavio-declaracao-fim-reeleicao-stf-2026-10`: as duas fontes são a mesma matéria da Agência Brasil. Fica abaixo do limiar.
- `flavio-familia-jair-inelegibilidade-tse`: as três fontes são da Agência Brasil, ou seja, não são independentes. As notícias do TSE (primárias) responderam HTTP 403.
- `planos/flavio.json`, campo `observacao` (não renderizado): ainda cita "HTTP 403 nesta coleta". Mantido por ser campo interno.
