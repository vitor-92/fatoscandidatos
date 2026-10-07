# T7 — Planos de governo 2026 e posições em 20 pautas

Coleta: 2026-10-07. Saídas: `src/data/planos/{flavio,lula}.json`, `src/data/posicoes/{flavio,lula}.json`, `research/raw/plano-{flavio,lula}-2026.{pdf,txt}`.

## Parte A — Planos de governo (TSE)

### Origem dos PDFs
- **DivulgaCandContas** (`divulgacandcontas.tse.jus.br/divulga/rest/v1/...`) e a página `tse.jus.br/.../propostas-de-governo-...-eleicoes-2026` responderam **HTTP 403** (curl com cabeçalhos de navegador e WebFetch). Não foi possível obter `url_pagina_tse` do DivulgaCand.
- Alternativa oficial usada: **Portal de Dados Abertos do TSE** (CKAN). `https://dadosabertos.tse.jus.br/api/3/action/package_show?id=candidatos-2026` → recurso "BR - Proposta de governo" → `https://cdn.tse.jus.br/estatistica/sead/odsele/proposta_governo/proposta_governo_2026_BR.zip` (18,3 MB, 14 PDFs + leiame, arquivos datados 2026-10-06).
- Identificação dos candidatos pelo `consulta_cand_2026_BR.csv` (mesmo dataset):
  - Flávio Nantes Bolsonaro, PL, nº 22, SQ_CANDIDATO 280002551544 → `BR/2026BR280002551544_01.pdf` (único documento).
  - Luiz Inácio Lula da Silva, PT, nº 13, coligação "Brasil Pronto pra Mais", SQ_CANDIDATO 280002542548 → `BR/2026BR280002542548_01.pdf` (único documento).
- Nomenclatura conforme `leiame.pdf` do ZIP: `YYYYUFNNNNNNNN_NN.pdf`, onde NNNN = SQ_CANDIDATO.
- `url_pdf_tse` = URL do ZIP oficial (o PDF individual não tem URL própria fora do DivulgaCand); `url_pagina_tse` = página do dataset `https://dadosabertos.tse.jus.br/dataset/candidatos-2026` (HTTP 200). Campo `observacao` no JSON registra o nome do arquivo dentro do ZIP.

### Títulos e páginas
- Flávio: **"Para o Brasil vencer o atraso — Diretrizes do Plano de Governo 2027-2030"**, 76 páginas. A capa é imagem; o título foi lido extraindo o JPEG da p. 1 do PDF. (O Tempo, 13/08/2026, também cita "Para o Brasil Vencer o Atraso".)
- Lula: **"Programa de Governo — Diretrizes para o Programa de Transformação do Brasil: um país soberano, democrático, desenvolvido sustentável e criativo"**, 84 páginas (título conforme o índice, p. 3; capa sem texto extraível).
- Numeração: a numeração impressa coincide com o índice físico do PDF nos dois documentos; `pagina` = página do PDF.

### Extração
- `pypdf`/`pdfplumber` indisponíveis em `python -I`; usado `pdftotext -layout` (poppler/mingw). Texto com marcadores `=== [página N] ===` em `research/raw/plano-*-2026.txt`.
- **Todas as 136 propostas** (Flávio 70 em 21 temas; Lula 66 em 21 temas) foram conferidas por script: o `texto` (espaços normalizados) existe literalmente na página indicada. Nenhum resumo dentro de `texto`.
- Temas extras: `infraestrutura-logistica`, `energia`, `habitacao-saneamento`.
- Temas ausentes nos dois planos: `banco-central` (nenhum dos planos trata da autonomia do BC) e `anistia-8-de-janeiro` (nenhum traz proposta; o de Lula só cita o 8/1 como "tentativa golpista" no diagnóstico, p. 8, usado como evidência em posições).
- Observação: o plano de Flávio (p. 61) descreve Nicolás Maduro como "preso por narcotráfico e narcoterrorismo" — afirmação do documento, gravada literalmente e não verificada por esta trilha.

## Parte B — Posições (20 pautas × 2)

### Critério
Mesmo critério para os dois: ação concreta (voto nominal no Senado para Flávio; lei/decreto/MP/veto/projeto do Executivo para Lula) + declaração em veículo + plano de governo. Flávio: 57 evidências (18 votos, 30 trechos do plano, 9 declarações/autorias). Lula: 54 evidências (16 atos de governo, 32 trechos do plano, 6 declarações). Todas as 20 pautas têm ≥ 2 evidências nos dois lados.

### Fontes primárias abertas
- **Senado — votos nominais**: lista completa de votações de Flávio via `https://legis.senado.leg.br/dadosabertos/votacao?codigoParlamentar=5894&dataInicio=2019-02-01&dataFim=2026-10-06` (1.142 votações). Cada voto gravado aponta para o **Mapa de Votação Nominal** em PDF (`legis.senado.leg.br/parlam-servicosweb/api/v1/relatorios/mapa-votacao/materia/{cod}/votacao/{id}/ordenacao/nome`); o `trecho` é a linha literal do senador (ex.: "Flávio Bolsonaro RJ PL Não") e o placar/resultado foi conferido no mesmo PDF e registrado no `titulo`.
- **Senado — autorias**: `https://legis.senado.leg.br/dadosabertos/processo?codigoParlamentarAutor=5894` (446 matérias) e páginas `www25.senado.leg.br/web/atividade/materias/-/materia/{cod}` (ementa e autoria conferidas): PEC 4/2026 (fim da reeleição, autor), PDL 193/2023 (sustar Decreto 11.615, autor), PET 14/2025 (representação contra Alexandre de Moraes, autor), PEC 49/2023 (nascituro, coautor), PEC 70/2023 (anistia 8/1, coautor).
- **Planalto** (`planalto.gov.br/ccivil_03`): LC 200/2023, Lei 15.270/2025, Lei 14.663/2023, Lei 14.601/2023, Decreto 11.615/2023, Lei 14.701/2023 (art. 4º vetado), Lei 14.818/2024, Lei 14.621/2023, Lei 15.211/2025, Lei 15.190/2025, Decreto 11.478/2023, Lei 15.122/2025, MP 1.309/2025, Lei 14.724/2023, Decreto 11.471/2023. Trechos conferidos por script no texto da página.
- **Câmara**: `dadosabertos.camara.leg.br/api/v2/proposicoes?siglaTipo=PLP&numero=12&ano=2024` (+ `/autores`: Poder Executivo).

### Decisões
- **Autoria de projeto (Flávio)** não tem `tipo_evidencia` próprio no schema; foi classificada como `declaracao` (manifestação formal), com `tipo: primaria` e título explícito "autoria/coautoria". O agente principal pode criar um valor `projeto_de_lei` se preferir.
- Evidências `plano_de_governo` usam a URL do ZIP oficial do TSE e não têm `data_publicacao` (data de registro do plano não confirmada em fonte aberta nesta coleta).
- Votos escolhidos: votação do texto principal/substitutivo ou 2º turno, quando disponível. MPV 1045/2021: o voto registrado é no substitutivo + pressupostos (resultado: rejeitado). PEC 32/2022: 2º turno da 1ª fase (Emenda 55).
- `posicao_resumo` ≤ 50 palavras (verificado por script); linguagem descritiva, sem adjetivos.

### Itens com fonte única secundária (decisão do agente principal)
Todos de veículos de referência; a declaração foi lida via WebFetch nesta sessão e o trecho copiado do retorno:
- Flávio — O Tempo, 18/08/2026 (STF "contra o aborto" e "contra as drogas"; usado em `aborto` e `drogas`); CNN Brasil, 08/05/2026 (política externa); InfoMoney, 28/08/2026 (anistia na transição).
- Lula — Poder360, 16/02/2023 (rever autonomia do BC); **BM&C News** ("Nunca fui favorável à independência do Banco Central") — veículo de menor porte; a página informou data 27/09/2026, mas a busca indicou que a frase foi dita em entrevista no Planalto em 18/12/(2025); **data a confirmar**; CNN Brasil, 26/06/2024 (maconha/STF; usado em `drogas` e `stf-instituicoes`); Diário do Nordeste, 15/06/2024 (aborto); CNN Brasil, 08/01/2026 (veto integral ao PL da Dosimetria).
- Observação: a frase de Lula sobre aborto no Diário do Nordeste foi retornada pelo WebFetch; recomenda-se reconferir o trecho exato na re-verificação amostral.

### Fontes consultadas e descartadas
- Agência Brasil / Radioagência Nacional (veto à Dosimetria): página exibe "Página temporariamente indisponível" — **desativada pela legislação eleitoral**. Páginas de EBC/Agência Gov tendem a estar indisponíveis no período eleitoral.
- Congresso em Foco (`?p=170116`): não continha a informação buscada.
- O Tempo (13/08/2026, plano de Flávio): usado só para confirmar o título; sem dados de páginas/registro.
- Foreign Policy (21/09/2026) e Gazeta do Povo: não abertos (orçamento).

## Lacunas
- **Orçamento de WebSearch esgotado** (limite compartilhado por sessão) no meio da Parte B; buscas adicionais não foram possíveis. As lacunas abaixo podem ser fechadas numa nova rodada.
- Flávio — `lgbtqia-costumes`: só trechos do plano; nenhum voto nominal ou declaração localizado. `banco-central`: sem declaração recente (só voto de 2020 + plano). `impostos-ir`: o voto no PL 1.087/2025 (isenção do IR até R$ 5 mil) não aparece entre as votações nominais (provável votação simbólica); voto na PEC 45/2019 (reforma tributária, nov/2023) não consta da lista da API.
- Lula — `reforma-politica-voto`: só trechos do plano; sem ato ou declaração recente. `previdencia`, `trabalho-clt`, `educacao`, `saude-sus`, `meio-ambiente-amazonia`: sem declaração 2025–2026 (ato + plano). `politica-externa`: sem declaração sobre Venezuela, Israel/Oriente Médio ou EUA (apenas atos de 2025 e plano). Lei Antifacção de 2026 (citada no plano, p. 27): número não verificado.
- Ambos — sem declaração de 2026 sobre regulação de big techs; sem evidência de voto/ato sobre "voto impresso".
- Simetria: diferença de profundidade dentro do limite (57 × 54 evidências; 20/20 pautas com ≥ 2 evidências). As declarações em veículo são menos numerosas que as ações concretas nos dois lados.
