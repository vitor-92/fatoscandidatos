# T1 — Lula: trajetória e realizações (notas de pesquisa)

Data: 2026-10-07 · Saída: `src/data/fatos/lula.json` (61 fatos)

## Contagem por categoria
| Categoria | Nº |
|---|---|
| biografia | 5 |
| carreira (inclui 5 fatos processuais) | 18 |
| realizacao | 25 |
| posicao | 6 |
| controversia | 3 |
| eleicao_2026 | 4 |

44 dos 61 fatos têm ao menos uma fonte primária (Planalto/leis, STF, Câmara, Banco Central, Agência Brasil, Agência Câmara, ONU News).

## Método
- Todas as páginas foram baixadas nesta sessão (curl) e cada `trecho` foi conferido por script contra o texto da página (normalizado: sem acento, minúsculas, espaços colapsados): 61/61 fatos, 0 falhas.
- PDF do Banco Central (Relatório de Inflação, mar/2006) convertido com `pdftotext`. O trecho foi conferido no texto extraído.
- Reservas internacionais: API SGS do BCB (série 3546). O `trecho` é o fragmento JSON literal.

## Decisões
- **Fatos processuais** (prisão em 2018, soltura em 2019, anulação em 2021, suspeição de Moro, recuperação da elegibilidade, candidatura barrada em 2018) ficaram em `categoria: carreira` e `escopo: pessoal`, sem mérito. O mérito fica na T3. O texto diz "Fato processual" quando cabe.
- **Biografia oficial do Planalto** (gov.br/planalto): usada só para datas e fatos neutros. O texto tem tom elogioso ("corajosamente", "prisão política"). Os trechos escolhidos evitam essas passagens e cada fato tem também fonte independente (Câmara, InfoMoney, Poder360).
- **Data de nascimento** está como `contestado: true`. A biografia oficial diz 27/10/1945; os dados do registro no TSE (via Nexo) dizem 06/10/1945. As duas versões estão registradas.
- **Mapa da Fome 2014**: o relatório da FAO saiu no governo Dilma (set/2014) e cobre 2002–2013. O resumo deixa isso explícito. O de 2025 (SOFI 2025, triênio 2022–2024) cai no governo Lula III.
- **EC 132/2023** foi promulgada pelas Mesas do Congresso, não sancionada. O texto diz isso; a LC 214/2025 foi sancionada por Lula.
- **Reservas internacionais (2002–2010)**: o resumo cita o boom de commodities como contexto, para não sugerir causalidade.
- **Lei 14.620/2023 (MCMV)**: a assinatura de Lula foi conferida no texto do Planalto, assim como nas outras leis de 2023–2025 citadas.
- **Fies** não entrou como realização de Lula: o programa foi criado em 1999 (governo FHC). Não verifiquei as mudanças da Lei 12.202/2010 a tempo.

## Fontes descartadas / inacessíveis
- **TSE** (tse.jus.br, divulgacandcontas, resultados, bibliotecadigital): HTTP 403 (Akamai) por curl e WebFetch. Os resultados oficiais vieram de Agência Brasil e Agência Câmara (que citam o TSE) e de imprensa.
- **gov.br (MDS, Casa Civil, Secom, G20, MME)** e parte das matérias da **Agência Brasil** sobre ações do governo: fora do ar por causa da legislação eleitoral ("Em respeito à legislação eleitoral vigente, esta página está desativada temporariamente") ou com HTTP 401/404. Exemplo: agenciabrasil.ebc.com.br/direitos-humanos/noticia/2025-07/acoes-governamentais-fizeram-pais-sair-do-mapa-da-fome-diz-ministro.
- **cop30.br** e **gov.br/g20**: HTTP 401.
- **Wayback Machine**: HTTP 429 (limite de requisições). Nenhum `arquivo_url` foi gravado.
- **Times of Israel**: captcha da Cloudflare. Usados Poder360 e Diário do Nordeste.
- **Biblioteca da Presidência**: "página em manutenção".
- **mixvale.com.br** (resultado do 1º turno de 2026 com 100% das urnas): não usado, por não ser veículo de referência.
- **Estado de Minas, Pé-de-Meia**: a matéria fala em "R$ 116,6 bilhões" para 2025, valor que parece não plausível. Usei só o número de estudantes (fonte única secundária; ver abaixo).
- Páginas de portais promocionais e do PT (pt.org.br, fpabramo): não usadas.

## Itens com fonte única secundária ou base frágil (o agente principal decide)
- `lula-convencao-2026`: duas matérias do mesmo veículo (Poder360).
- `lula-pe-de-meia-2024`: a lei é primária, mas o número de estudantes (2024: 4.071.517; 2025: 3.997.527) vem só do Estado de Minas.
- `lula-registro-candidatura-2026`: Poder360 + Nexo (dados do TSE), sem a página primária do TSE, bloqueada.
- `lula-primeiro-turno-2026`: Agência Brasil com 99,99% das urnas totalizadas (53.870.724 votos; 45,16%) + CartaCapital (totalização final, 45,16%). Falta o número de votos com 100% das urnas em fonte primária.
- `lula-eleicao-1994-derrota` e `lula-eleicao-1998-derrota`: percentuais de Lula (27% e 31,71%) vêm da Folhapress (via EM); as derrotas também têm Planalto e Poder360.
- `lula-mapa-da-fome-2014`: Prefeitura de SP (notícia de 2014) + IHU-Unisinos. Não acessei o relatório da FAO de 2014.
- `lula-mapa-da-fome-2025`: O Povo + JB + Diário do Comércio (reprodução da Agência Brasil). Não acessei o relatório SOFI 2025 nem a nota do MDS, fora do ar.
- `lula-controversia-venezuela-narrativa-2023`: texto da Reuters reproduzido por Notícias Agrícolas + Correio Braziliense.

## Itens contestados
- `lula-nascimento-1945`: divergência de data (27/10 contra 06/10/1945).

## Lacunas
- Resultados oficiais do TSE (1989–2022 e 1º turno de 2026) não acessados direto (403). Falta o percentual de Lula no 2º turno de 1989; só há o do adversário (53,03% dos válidos).
- Data exata da rejeição do registro de 2018 pelo TSE (fonte só dá o ano).
- Resultados medidos ausentes para: ProUni (nº de bolsas), Luz para Todos (pessoas atendidas; só achei fontes fracas, não usadas), Minha Casa Minha Vida (unidades contratadas em 2009–2010 e após 2023), PAC e Novo PAC (investimento executado), REUNI (vagas). As fontes oficiais estão fora do ar no período eleitoral.
- Fome Zero: data de lançamento do programa-guarda-chuva (jan/2003) não confirmada. Usei a Lei 10.689/2003 (PNAA).
- BRICS (cúpula do Rio, jul/2025), Mercosul (acordo Mercosul–UE) e pré-sal (descoberta de Tupi, 2007) não verificados.
- Fies: mudanças de 2010 (Lei 12.202) não verificadas.
- Posições: ficaram 6, não 10, porque acabou o limite de buscas web da sessão. Temas não cobertos: meta fiscal/déficit zero (out/2023), comércio em moedas locais/BRICS (abr/2023), aborto, segurança pública.
- Controvérsias não-judiciais: 3 (Israel/Gaza, Venezuela 2023, Ucrânia/EUA 2023). Não verifiquei outros episódios (questionamento do TCU ao Pé-de-Meia em 2025, falas sobre Ucrânia/Zelensky em 2022).
- 2º turno (25/10/2026): ainda não ocorreu.
- Plano de governo 2026 (PDF no TSE): não acessado (403).

## Simetria (para a T2)
Categorias e volumes desta trilha: biografia 5, carreira 18 (inclui 7 eleitorais e 6 processuais), realização 25, posição 6, controvérsia 3, eleicao_2026 4. A diferença em "realizacao" vem de três mandatos presidenciais com atos assinados; convém registrar isso em `docs/DECISOES.md` se a T2 ficar muito abaixo.
