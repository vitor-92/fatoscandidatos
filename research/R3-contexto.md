# R3 — Contexto (governos, calendário eleitoral, glossário)

Data: 2026-10-07. Arquivos editados: `src/data/fatos/governos.json`, `src/data/eleicao-2026.json`, `src/data/glossario.json`. `choques.json` conferido (9 choques, todos com fonte primária), sem alteração.
`npm run validate:data`: 0 erros, 7 avisos (todos anteriores: trechos longos de JSON do TerraBrasilis/PRODES nos itens de desmatamento e em [27]).
Trechos novos conferidos por script como substring literal do texto baixado (HTML via curl ou Chrome headless; PDFs via pdftotext). `scripts/verify-trechos.ts` nos três arquivos: 343 ok, 23 inacessíveis (PDFs/zip, que o script não lê, e sites com 403), 5 "não encontrados", todos anteriores e falsos negativos (Planalto em UTF-16, TCU com quebra diferente, metadados Ipeadata em JSON). Conferi manualmente Maria da Penha (UTF-16) e TCU/Novo PAC: os trechos existem.

## governos.json

### Fonte única (badge "Fonte única" zerado)
| Item | Antes | Fonte adicionada |
|---|---|---|
| bolsonaro-leilao-5g-2021 | só Agência Brasil | InfoMoney, 10/11/2021 (balanço da Anatel: R$ 4,8 bi de outorga, R$ 42,4 bi em obrigações, total R$ 47,2 bi). `resultado` ampliado com esses números. |
| lula3-plano-safra-2025 | só Poder360 | Metrópoles, 01/07/2025 (R$ 516,2 bi = R$ 414,7 bi custeio/comercialização + R$ 101,5 bi investimento). |
| lula3-farmacia-popular-gratuita-2025 | O Povo (reprodução da Agência Brasil) + Agência Brasil | Exame (Agência O Globo), 14/02/2025. |
| lula1-minustah-2004 | IstoÉ Dinheiro (texto da Agência Brasil) + Agência Brasil | Ministério da Defesa (PDF, primária, revisado em 20/03/2025) e Rádio Senado (01/09/2017). |

Os dois últimos não tinham o selo (dois "veículos"), mas o conteúdo era todo da Agência Brasil. Agora têm fonte independente.
**Minustah, número corrigido (regra 10):** a Agência Brasil de maio/2017 projetava cerca de 37 mil militares até outubro (30.359 + 6.299 + 350). O número final do Ministério da Defesa é 36.108, somente tropa (29.663 do Exército, 6.102 da Marinha e 343 da FAB). O `resultado` passou a usar o número do MD, e o trecho com a projeção foi removido.
Gov.br (MAPA, Agência Gov) bloqueia acesso automatizado ("Conteúdo restrito", também no Chrome headless). Por isso o Plano Safra não ganhou fonte primária.

### Luz para Todos: total até 2010
Fonte primária: Mensagem ao Congresso Nacional 2011 (Presidência da República, PDF). Trecho: "O Programa já beneficiou cerca de 13,2 milhões de brasileiros, sendo 1,72 milhão de pessoas atendidas em 2010." O `resultado` usa esse número e mantém o total de 2017 (16 milhões), com a ressalva de que ele inclui Dilma e Temer.
Descartado como fonte principal: artigo acadêmico (Freitas e Silveira) publicado em periódico do Ipea, segundo o qual a meta de 2 milhões de ligações foi cumprida em maio/2009 (10 milhões de pessoas) e havia 2.804.669 ligações em julho/2011. É texto de autores, não dado oficial, e o número de 2011 já cai no governo Dilma.

### Críticas em Lula I: de 6/18 (33%) para 8/18 (44%)
- **lula1-prouni-2005**: auditoria do TCU (Revista do TCU nº 114, 2009, primária). Achados: bolsas para renda acima do limite, falta de comprovantes, ausência de fiscalização do MEC e isenção fiscal mantida com vagas ociosas.
- **lula1-quitacao-fmi-2005**: ressalvas de economistas na IstoÉ Dinheiro (Carlos Pio, UnB; Júlio Gomes de Almeida, Iedi). Na Rádio Câmara (21/01/2006): crítica da oposição (o governo quitou o credor de juros mais baixos) e do economista Roberto Piscitelli (UnB), que chamou a operação de "mau negócio" financeiro, pois o país captou a até 12,75% ao ano para pagar dívida a cerca de 4%. Na IstoÉ, as aspas aparecem como "?" (erro de codificação da própria página), e os trechos foram escolhidos sem as aspas.
- Proporções atuais: Lula I 44%, Lula II 43%, Bolsonaro 45%, Lula III 39%.
- **Candidato não usado** (deixaria Lula I em 50%): Lei de Biossegurança (ADI 3510). O então PGR Cláudio Fonteles ajuizou a ação em 2005, e a PGR e a CNBB defenderam a inconstitucionalidade do art. 5º. O STF rejeitou a ação em 29/05/2008 por 6 a 5 (os cinco vencidos também admitiam as pesquisas, com ressalvas). Fontes abertas e conferidas: STF (noticias.stf.jus.br/postsnoticias/plenario-analisa-nesta-quarta-adi-contra-lei-de-biosseguranca/, via Chrome headless) e Congresso em Foco (noticia/84397). Pode entrar se o agente principal quiser.

### Causalidade (regra 9)
- **lula3-bolsa-familia-2023**: atribuição feita ao pesquisador do IBGE (André Simões, Agência Brasil em espanhol, trecho no original). Segundo ele, a melhora desde 2022 vem do mercado de trabalho e das transferências, entre elas o Bolsa Família e o Auxílio Brasil. A nota do Ipea foi mantida. O texto não atribui a queda da pobreza só ao programa.
- **lula1-estatuto-desarmamento-2003**: "primeiro ano de vigência da lei" mais "Os números descrevem o período e não isolam o efeito da lei."
- **lula1-quitacao-fmi-2005**: "A série mostra a evolução no período e não mede, isoladamente, o efeito da quitação."

### ABC do ABC (bolsonaro-decretos-armas-2019)
O veículo regional foi removido, com as duas fontes. No lugar entrou o texto 11 do 17º Anuário Brasileiro de Segurança Pública (FBSP, 2023, PDF), classificado como `primaria`, como o Anuário 2025 já usado em `lula3-decreto-armas-2023`.
Os números mudaram, porque os do ABC do ABC (+47,5% sobre 2019; 803 mil armas de cidadãos, +116%) não aparecem no texto do Anuário.
- `resultado` novo: CR de CAC passaram de 117.467 (2018) para 783.385 (2022); armas com registro ativo no Sinarm somavam 637.972 em 2017 e 1,5 milhão em 2022.
- `critica` atribuída aos pesquisadores do FBSP: quatro anos de alta sem investimento em fiscalização. Inclui a ressalva do próprio texto de que as mudanças começaram no governo Temer.

### INSS: ressalva harmonizada
- Em `governos.json`, o resumo traz as duas atribuições, ambas da mesma matéria da Agência Brasil (23/04/2025): "segundo a investigação, parte desse valor pode ter sido descontada ilegalmente", e o ministro da CGU, Vinicius de Carvalho, "afirmou que seria precipitado considerar ilegal todo o montante". A fonte com o trecho "Parte deste montante pode ter sido deduzida ilegalmente..." foi adicionada.
- **Para o agente principal (fora do meu escopo):** `src/data/juridico/lula.json`, caso `lula-governo-inss-descontos-associativos`, diz "segundo os investigadores, ... nem todo o valor é irregular". Sugestão de texto igual: "segundo a investigação, parte desse valor pode ter sido descontada ilegalmente; o ministro da CGU, Vinicius de Carvalho, afirmou que seria precipitado considerar ilegal todo o montante". A fonte [1] desse caso já é a mesma matéria.

## eleicao-2026.json
- Nova fonte primária: TSE, Resolução nº 23.760, de 2 de março de 2026 (calendário eleitoral), aberta via Chrome headless (curl recebe 403). Entrou como quatro objetos `fontes[16..19]`, com trechos diferentes.
- Novo evento: **2026-12-18, "Último dia para a diplomação dos eleitos"** (fonte 19).
- Eventos que dependiam só da Agência Brasil passaram a citar a resolução: 05/10 (retomada da campanha; comícios até 22/10), 09/10 e 23/10 (propaganda gratuita do 2º turno) e 25/10 (2º turno).
- As fontes 11–13 (Agência Brasil) continuam no array, sem referência no calendário.
- Os demais eventos já tinham fonte primária (Lei 9.504/97, CF arts. 77 e 82, EC 111/2021, dados do TSE).

## glossario.json
- **pontos-percentuais** (novo, depois de "deflacionar"): fonte é o Senado Federal, Manual de Comunicação da Secom, verbete "Porcentagem/ponto percentual".
- **divulgacandcontas** (novo, depois de "registro-de-candidatura"): fonte é o TSE, notícia de 09/07/2024 sobre o sistema. A definição se limita ao que o trecho sustenta (dados do registro e declaração de bens).
- **rachadinha**: a fonte IstoÉ, que tratava do caso de Flávio, foi trocada por notícia do STF (03/11/2022, AP 864) que registra o nome popular da prática. A fonte é primária e não envolve nenhum dos dois candidatos. O schema `TermoGlossario` aceita só uma `fonte`, por isso foi troca e não acréscimo. A parte "lavagem e organização criminosa" da definição antiga saiu, porque se apoiava só na IstoÉ.

## Lacunas restantes
- Plano Safra e Farmácia Popular sem fonte primária: gov.br bloqueia o acesso automatizado.
- PDFs (TCU, FBSP, MD, Mensagem 2011) aparecem como "inacessível" no `verify-trechos.ts`, que não lê PDF. Foram conferidos com pdftotext.
- `docs/LACUNAS.md` (fora do escopo) pode ser atualizado: Luz para Todos e o selo "Fonte única" dos governos estão fechados, as críticas de Lula I estão equilibradas, a diplomação está confirmada e "pontos percentuais" e "DivulgaCandContas" estão no glossário.
