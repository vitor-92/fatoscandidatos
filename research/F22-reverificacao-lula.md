# F2.2 — Re-verificação independente: Lula

Data: 2026-10-07 · Revisor: agente F2.2 (lado Lula) · Arquivos: `src/data/fatos/lula.json`, `src/data/juridico/lula.json`, `src/data/posicoes/lula.json`

Método: cada URL foi reaberta nesta execução com curl (com `--compressed`). Quando o site exigia JavaScript, usei Chrome headless (puppeteer-core): `noticias.stf.jus.br` responde com desafio AWS WAF (HTTP 202 vazio) e `istoe.com.br` entrega o conteúdo comprimido. Os trechos foram comparados por busca de substring normalizada (sem acento, minúsculas, sem pontuação, espaços colapsados). A busca aceita `[...]`. A cota de WebSearch estava esgotada, então não fiz nenhuma busca aberta.

## Resultado por arquivo

| Arquivo | Itens | Amostra 20% (seed 2026) | Falhas na amostra | Taxa | Revisão 100%? | Falhas totais | Correções |
|---|---|---|---|---|---|---|---|
| fatos/lula.json | 73 | 15 | 3 | 20% | **sim** | 10 itens | 12 itens editados, 15 fontes acrescentadas, 2 trechos trocados |
| juridico/lula.json | 20 | 4 | 0 | 0% | não | 0 na amostra (1 imprecisão de data fora dela) | 2 itens editados (redação) |
| posicoes/lula.json | 20 | 4 | 1 | 25% | **sim** | 3 itens | 6 itens editados, 3 evidências acrescentadas, 2 trechos trocados |

Amostras (índice: id):
- **fatos:** 15, 40, 64, 65, 13, 28, 53, 62, 56, 30, 0, 39, 5, 7, 18.
- **jurídico:** 3 (instituto-lula-doacoes), 10 (guine-equatorial-arg), 16 (petrolao), 17 (inss).
- **posições:** 3 (banco-central), 10 (agro-marco-temporal), 16 (reforma-politica-voto), 17 (lgbtqia-costumes).

Critério de falha: o texto (título, resumo, `posicao_resumo`, `status_motivo` ou linha do tempo) afirma algo que as fontes citadas não sustentam. Também conta como falha o status jurídico incompleto ou incorreto.

Depois das correções:
- 330 de 330 trechos foram encontrados nas páginas reabertas, inclusive no teste que imita o verificador do projeto (trecho inteiro ou seus primeiros 120 caracteres).
- `npm run validate:data`: **0 erros, 0 avisos**.

## Tarefa 1 — falhas da verificação automática (`qa/trechos-lula.json`)

Reabri as 17 entradas não binárias: 16 `nao_encontrado` e 1 `inacessivel` (HTTP 403). **Os 17 trechos existem literalmente nas páginas e sustentam o texto.** Eram todos falsos negativos e nenhuma fonte foi removida.

| Arquivo · caminho | Fonte | Resultado da reabertura |
|---|---|---|
| fatos [12].f0, [13].f0, [14].f2, [15].f1, [17].f2 | Estado de Minas (Folhapress), 04/10/2026 | Os 5 trechos existem e sustentam os percentuais de 1994, 1998, 2002, 2006 e 2022. |
| fatos [33].f0 | O Povo, 28/07/2025 | Existe. |
| fatos [33].f1 | Jornal do Brasil, 28/07/2025 | Existe. |
| fatos [45].f1 | Estado de Minas, 02/2026 (Pé-de-Meia) | Existe. Ver revisão humana nº 4. |
| fatos [51].f0 | Band (403 só para o fetch do Node; curl devolve 200) | Existe. |
| fatos [57].f2 | Correio Braziliense, 31/05/2023 | Existe e sustenta "Lula reiterou a posição". |
| jurídico [1].f3, [2].f2 | STF, notícia 468184 (24/06/2021) | Existe. |
| jurídico [2].f3, [3].f3, [7].f2 | STF, "STF encerra três ações penais…" (22/02/2023) | Existe; aberto via Chrome headless. Sustenta o trancamento por ausência de justa causa (HC de ofício, Rcl 43007). |
| jurídico [15].f0 | STF, "AP 470: Plenário fixa penas de José Dirceu" (12/11/2012) | Existe; aberto via Chrome headless. |
| jurídico [18].f1 | Correio Braziliense, 21/08/2026 | Existe. Também conferi na CNN as datas dos 3 inquéritos, a quebra de sigilo de janeiro, a saída de Marco Aurélio em 21/07 e a versão da defesa. |

**Causa dos falsos negativos (para quem mantém `scripts/verify-trechos.ts`; não editei esse arquivo):**
1. `textoDeHtml` troca entidades nomeadas (`&aacute;`, `&ccedil;`, `&atilde;`, `&ordf;`…) por espaço, e isso quebra as palavras. Confirmei entidades nomeadas no HTML do Estado de Minas, O Povo, JB, Correio e STF 468184.
2. `noticias.stf.jus.br` exige JavaScript (desafio AWS WAF, HTTP 202 com corpo vazio).
3. A Band bloqueia o User-Agent do fetch do Node (403).
4. Bug lateral: `normalizar` colapsa espaços, então `split(/\s{2,}/)` nunca divide trechos com `[...]`. Na prática, só o prefixo de 120 caracteres é testado.

**Binários.**
- **Plano de governo (posições, 32 trechos):** o PDF `research/raw/plano-lula-2026.pdf` é idêntico, pelo MD5 `e48f1c29…`, ao arquivo `BR/2026BR280002542548_01.pdf` do ZIP do TSE baixado hoje. Os 32 trechos estão em `plano-lula-2026.txt`.
- **fatos [11]:** o ZIP do TSE de 1989 foi baixado. A soma do 2º turno por UF dá Lula 31.075.803 e Collor 35.090.206, igual ao texto.
- **fatos [29]:** o PDF do BCB foi baixado e o trecho existe. A afirmação "prazo final era 2007" vem da outra fonte do item (Agência Brasil: "installments ending in December 2007").

## Correções feitas

### fatos/lula.json
| Item | Problema | Correção |
|---|---|---|
| lula-reservas-internacionais-2002-2010 (amostra) | "Coincidiu com alta de commodities" sem fonte. | Frase reescrita com dado da ONU/DESA (energia e metais mais que dobraram entre 2003 e 2008). PDF da DESA aberto e fonte acrescentada. |
| lula-salario-minimo-valorizacao-2023 (amostra) | "Política semelhante vigorou nos governos petistas anteriores" sem fonte. | Reescrito: regra semelhante vigorou de 2012 a 2015 pela Lei 12.382/2011, sancionada por Dilma Rousseff. Fonte do Planalto acrescentada (art. 2º e assinatura). |
| lula-controversia-israel-holocausto-2024 (amostra) | "Lula não se retratou" ia além da fonte. | Agora: "Em 23 de fevereiro, Lula rebateu as críticas e classificou a ação israelense como genocídio". Trecho do Diário do Nordeste acrescentado. |
| lula-mapa-da-fome-2014 | "Voltou ao Mapa da Fome em relatórios posteriores" sem fonte (o IHU só fala em risco). | "Voltou no triênio 2018–2020, segundo o Jornal do Brasil". Fonte do JB acrescentada. |
| lula-minha-casa-minha-vida-2023 | O nome "Casa Verde e Amarela" e a "substituição" não estavam na fonte. | Reescrito: a lei revogou dispositivos da Lei 14.118/2021, que instituiu o Casa Verde e Amarela. Fontes do Planalto acrescentadas (Lei 14.620 e Lei 14.118). |
| lula-arcabouco-fiscal-2023 | "Em substituição ao teto de gastos" sem fonte. | Explicado pelo art. 9º da EC 126/2022, que revoga os artigos do ADCT do Novo Regime Fiscal da EC 95/2016 (limites às despesas primárias). Fontes acrescentadas: EC 126 e EC 95. |
| lula-reforma-tributaria-2023-2025 | "EC 132 criou o IBS e a CBS" era impreciso: a emenda remete à lei complementar. | "Previu o IBS e a CBS… a serem instituídos por lei complementar". A LC 214 "instituiu" os tributos. Trecho trocado pela ementa da LC 214 e assinatura de Lula acrescentada. |
| lula-acordo-mercosul-ue-2026 | "Negociado desde 1999" não está nas fontes. | "Negociado por mais de 25 anos, segundo a AP". Trecho da AP acrescentado. |
| lula-bolsa-familia-2004 | "MP 132, de outubro de 2003": o mês não estava nas fontes. | Fonte acrescentada: página da MP 132, de 20/10/2003, no Planalto. |
| lula-posicao-pec-seguranca-publica-2025 | "Aguardava o Senado em março de 2026" não estava na URL citada. | Consultei `/proposicoes/2500080` na API da Câmara: situação "Aguardando Apreciação pelo Senado Federal", última tramitação em 10/03/2026. Texto ajustado e 2 trechos acrescentados. |
| lula-governo-sp-1982-cut-1983 | "Sem ser eleito" não estava no trecho citado. | "Ficou em quarto lugar" (InfoMoney); trecho acrescentado. |
| lula-marco-pre-sal-2010 | O trecho "(Redação dada pela Lei 13.365)" sozinho não sustentava a mudança do operador. | Trecho trocado: art. 4º original (Petrobras operadora única) e nova redação. |

### juridico/lula.json
| Item | Correção |
|---|---|
| lula-guine-equatorial-arg (amostra) | O `status_motivo` era ambíguo ("atos de Moro após a declaração de suspeição"). Agora diz que a investigação se baseou em e-mails apreendidos em 2016 por ordem de Moro, que o STF declarou suspeito (Poder360, 09/08/2021). |
| lula-familia-lulinha-inqueritos-2026 | O evento de 21/08/2026 tinha a data da notícia, não a do pedido da PGR (a CNN de 20/08 já o relatava). Acrescentei "(notícia de 21/08/2026; o pedido é anterior)". |

### posicoes/lula.json
| Tema | Problema | Correção |
|---|---|---|
| reforma-politica-voto (amostra) | O texto omitia o desfecho da ADI 4543 ("dispositivo questionado"). | Agora diz que o STF declarou o art. 5º da Lei 12.034 inconstitucional por unanimidade em 06/11/2013. Evidência acrescentada: andamentos da ADI 4543 no STF. |
| trabalho-clt | "Enviou ao Congresso o PLP 12/2024": a autoria não estava na URL citada. | Evidência acrescentada: `/proposicoes/2419243/autores` (Poder Executivo). |
| seguranca-armas | "Regras mais restritivas" sem fonte, e é um termo valorativo. | Agora: "que regulamenta aquisição, registro, posse, porte e comercialização de armas". |
| saude-sus | "Reestruturou o Mais Médicos" exagerava. | Agora: "criou a Estratégia Nacional de Formação de Especialistas no Mais Médicos e novos incentivos ao programa". Trecho complementar acrescentado. |
| previdencia | "Reforma de 2019": o ano não está no plano. | Agora: "reforma previdenciária do governo Bolsonaro", como está no plano. |
| agro-marco-temporal | O trecho só mostrava "(VETADO)". | Trecho trocado: veto e texto promulgado ("Promulgação partes vetadas"), que sustenta a derrubada do veto. |

## Itens para revisão humana
1. **juridico · lula-governo-juscelino-filho:** status datado de 08/04/2025. Não confirmei se o STF recebeu ou rejeitou a denúncia (a CNN previa julgamento até junho de 2025). Sem WebSearch não foi possível atualizar. Conferir no portal do STF e atualizar o `status_envolvidos`.
2. **posicoes · reforma-politica-voto:** a evidência da ADI 4543 é uma decisão judicial, mas ficou com `tipo_evidencia: "ato_de_governo"` porque o schema não tem um tipo para isso. Sugestão: incluir `decisao_judicial` em `src/lib/schemas.ts` e em `src/pages/posicoes.astro`, e reclassificar.
3. **scripts/verify-trechos.ts:** corrigir a decodificação de entidades HTML nomeadas e a divisão em `[...]`. Tratar `noticias.stf.jus.br` (WAF) e a Band (403) como "verificação manual". Sem isso, a próxima rodada repetirá os 17 falsos negativos.
4. **fatos · lula-pe-de-meia-2024:** o trecho do Estado de Minas traz "R$ 116,6 bilhões" e "R$ 102,14 bilhões" para o Pé-de-Meia. Esses valores parecem incompatíveis com o porte do programa (possível erro do veículo). O resumo não usa os valores, mas o trecho aparece no card. Sugiro trocar por fonte oficial (MEC) com o número de estudantes.
5. **fatos · lula-arcabouco-fiscal-2023:** "(o teto de gastos)" é o nome corrente do Novo Regime Fiscal. As fontes primárias (EC 95 e EC 126) não usam essa expressão. Aceitável como rótulo, mas fica registrado.
6. **Cobertura:** o arquivo jurídico não passou por revisão de 100%, porque a amostra ficou em 0% de falha. Ainda assim, revisei semanticamente 10 dos 20 itens: os 6 da Tarefa 1, os 4 da amostra e o item 19.
