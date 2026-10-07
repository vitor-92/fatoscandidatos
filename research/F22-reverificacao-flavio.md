# F2.2 — Reverificação independente (lado Flávio Bolsonaro)

Data: 2026-10-07 · Revisor: agente F2.2 (independente) · Arquivos: `src/data/fatos/flavio.json`, `src/data/juridico/flavio.json`, `src/data/posicoes/flavio.json`

Base: `qa/trechos-flavio.json` (cópia estável dos resultados de `scripts/verify-trechos.ts`). Ao final, `npm run validate:data` terminou com **55 arquivos · 0 erros · 0 avisos**. Também reverifiquei todas as fontes dos três arquivos depois das edições. Resultado: fatos com 169 ok mais 11 binários conferidos à parte; jurídico com 63 ok; posições com 11 ok mais 50 binários conferidos à parte. Nenhuma falha.

## Método

- As páginas foram baixadas com `curl --compressed` (UA de navegador, `Accept-Language: pt-BR`). O texto foi decodificado conforme o charset (Latin-1 na Alerj) e comparado por busca normalizada: sem acento, minúsculas, sem pontuação, espaços colapsados.
- O portal do STF foi consultado em `abaAndamentos.asp` e `abaPartes.asp`.
- `noticias.stf.jus.br` passou a responder com desafio AWS WAF (HTTP 202) a curl, WebFetch e Node. As 7 notícias foram reabertas com Chrome headless (`--dump-dom`, UA normal), que passa pelo desafio.
- ZIPs do TSE (votação por município/zona, 2002–2018): foram baixados e o CSV do RJ extraído. Somei os totais por candidato e confirmei cada trecho literalmente na linha do arquivo.
- PDFs do Senado (mapas de votação) foram convertidos com `pdftotext -enc UTF-8`. Para cada um conferi o trecho, a data, o placar e o resultado citados no título.
- Plano de governo (ZIP do TSE): os trechos foram conferidos por busca normalizada em `research/raw/plano-flavio-2026.txt`.
- A amostra foi sorteada com `random.seed(2026)` e `random.sample(ids, ceil(0,2·n))` sobre a lista de ids (`tema_id` em posições).

## Tarefa 1 — falhas da verificação automática

### Causas dos falsos negativos (para quem mantém `scripts/verify-trechos.ts`)
1. **Entidades HTML com nome.** `textoDeHtml` troca `&aacute;`, `&ccedil;` e similares por espaço. Páginas que codificam acentos assim (Folha PE, Terra, JB, Diario de Pernambuco) dão `nao_encontrado` mesmo com o trecho literal na página.
2. **Portal do STF.** `detalhe.asp?incidente=` carrega partes e andamentos por AJAX. O texto está em `abaPartes.asp` e `abaAndamentos.asp`.
3. **Alerj (Domino).** O formato das datas depende do `Accept-Language`: sem o cabeçalho sai mês/dia, com pt-BR sai dia/mês. O `fetch` do Node também deu "erro de rede" nesse host, enquanto o curl abre normalmente.

### Ações por entrada

| Arquivo | Caminho | Resultado original | Verificação | Ação |
|---|---|---|---|---|
| fatos | [67].fontes[1] (Folha PE) | nao_encontrado | Trecho literal presente (falha por entidade HTML) | Nenhuma |
| fatos | [73].fontes[0] (Alerj, Moção 2650/2003) | nao_encontrado | Trecho literal presente (página em Latin-1) | Nenhuma |
| fatos | [73].fontes[1] (Alerj, PR 1067/2005) | erro de rede | Abre via curl; trecho presente | Nenhuma |
| fatos | [73].fontes[2] (Alerj, tramitação) | erro de rede | Trecho em mês/dia ("08/24/2005") só aparece sem Accept-Language; em pt-BR a página mostra dia/mês | Trecho trocado pelo literal pt-BR ("Aprovado (a) (s) 24/08/2005 … 20/09/2005 … Resolução 931/2005"); removida de `detalhes` a nota "(datas no formato mês/dia)" |
| fatos | [73].fontes[6] (JB) | nao_encontrado | Trecho presente (entidade HTML) | Nenhuma |
| fatos | [81].fontes[0] (Diario de PE) | nao_encontrado | Trecho presente | Nenhuma |
| fatos | [81].fontes[2] (Terra) | nao_encontrado | Trecho presente | Nenhuma |
| fatos | [81].fontes[3] (JB) | nao_encontrado | Trecho presente | Nenhuma |
| jurídico | [1].fontes[0] (Terra/BBC) | nao_encontrado | Trecho presente | Nenhuma |
| jurídico | [1].fontes[1] (Terra/Reuters) | nao_encontrado | Trecho presente | Nenhuma |
| jurídico | [1].fontes[4] (Inq 5070, partes) | nao_encontrado | Trecho em `abaPartes.asp?incidente=7661993` | URL atualizada |
| jurídico | [1].fontes[5] (Inq 5070, andamentos) | nao_encontrado | Trecho em `abaAndamentos.asp?incidente=7661993` | URL atualizada |
| jurídico | [1].fontes[6] (Inq 5070, andamentos) | nao_encontrado | Idem | URL atualizada |
| jurídico | [1].fontes[7] (Pet 16369) | nao_encontrado | Trecho em `abaAndamentos.asp?incidente=7642290` | URL atualizada |
| jurídico | [2].fontes[3] (Pet 10064) | nao_encontrado | Trecho em `abaAndamentos.asp?incidente=6307908` | URL atualizada |
| jurídico | [4].fontes[3–5] (Pet 11645) | nao_encontrado | Os 3 trechos em `abaAndamentos.asp?incidente=6696458` | URLs atualizadas |
| jurídico | [9].fontes[3] (Folha PE) | nao_encontrado | Trecho presente (entidade HTML) | Nenhuma |
| jurídico | [11].fontes[1–2] (Inq 4875) | nao_encontrado | Os 2 trechos em `abaAndamentos.asp?incidente=6215789` | URLs atualizadas |

Nenhuma fonte foi removida e nenhum item ficou sem fonte.

### Fontes binárias
- **posicoes/flavio.json, plano de governo (30 trechos, ZIP do TSE):** todos os 30 foram encontrados em `research/raw/plano-flavio-2026.txt`.
- **posicoes/flavio.json, mapas de votação do Senado (20 PDFs):** os 20 trechos ("Flávio Bolsonaro RJ <partido> <voto>") foram encontrados. Data, placar e resultado dos títulos batem com os 20 PDFs.
- **fatos/flavio.json, votação do TSE (11 trechos em ZIPs de 2002, 2006, 2010, 2014, 2016 e 2018; conferência extra):** todos os 11 foram encontrados no CSV do RJ. Também conferem os totais e as posições:
  - 31.293 votos (64º) em 2002; 43.099 (36º de 1.377) em 2006; 58.322 (22º de 1.514) em 2010; 160.359 (3º) em 2014.
  - 424.307 votos, 13,99%, 4º lugar, em 2016.
  - 4.380.418 votos, 31,36%, 1º de 15, em 2018.

## Tarefa 2 — amostra semântica

Itens sorteados (índice: id):
- **fatos (17):** 15, 40, 64, 65, 13, 28, 76, 71, 53, 73, 70, 62, 56, 30, 0, 10, 14.
- **jurídico (3):** 1 (dark-horse), 5 (cartão de vacina), 8 (Carlos/rachadinha na Câmara do Rio).
- **posições (4):** banco-central, agro-marco-temporal, reforma-politica-voto, lgbtqia-costumes.

| Arquivo | Itens | Amostra | Falhas na amostra | Taxa | Revisão 100%? | Falhas no arquivo inteiro | Correções aplicadas |
|---|---|---|---|---|---|---|---|
| fatos/flavio.json | 84 | 17 | 2 (53, 70) | 11,8% | Sim | 4 (47, 53, 66, 70) | 4 correções semânticas + 2 ajustes menores (2, 65) + 1 da Tarefa 1 (73) |
| juridico/flavio.json | 15 | 3 | 2 (1, 8) | 66,7% | Sim | 6 (1, 2, 7, 8, 9, 12) | 6 correções semânticas + 1 atualização (11) + URLs da Tarefa 1 (1, 2, 4, 11) |
| posicoes/flavio.json | 20 | 4 | 0 | 0% | Não | — | Nenhuma |

Critérios usados para contar falha:
- (a) trecho ausente;
- (b) resumo, título ou versões dizem mais do que as fontes do próprio item;
- (c) status ou data incorretos ou incompletos;
- (d) linguagem valorativa, atribuição errada ou versão da defesa publicada ausente.

Ajustes de metadado (título de fonte, data de status) foram registrados como ajuste, não como falha.

Na revisão 100%, todos os 84 fatos e os 15 casos jurídicos foram reabertos. Para os 24 itens de votação nominal, comparei automaticamente com a API `votacao?codigoMateria=` a data, o voto de Flávio, o partido, o placar Sim/Não e o resultado. Tudo bate.

## Correções feitas

### fatos/flavio.json
1. **[47] flavio-voto-pl-2253-2022-saidinha.** O resumo dizia "projeto que ele relatou na CSP" sem fonte no item. Acrescentada a fonte primária do processo 8294609, com o trecho "Distribuído ao Senador Flávio Bolsonaro, para emitir relatório." (CSP, 25/05/2023).
2. **[53] flavio-voto-plp-177-2023-numero-deputados.** "amplia as cadeiras da Câmara" não aparece em nenhuma fonte aberta (a ementa só diz "fixa o número… e a distribuição das vagas").
   - Título e resumo reescritos com a ementa.
   - Acrescentado que o projeto foi vetado integralmente, com nova fonte: processo 8826229, trecho "Vetada integralmente. (vide mensagem nº 961, de 16/07/2025…)".
3. **[66] flavio-declaracao-banco-master-moraes-2026-09.** "defendeu que o Senado investigasse sua conduta" passou a "defendeu a abertura de investigações sobre sua conduta", como diz o resumo oficial do pronunciamento. Fonte acrescentada com esse trecho.
4. **[70] flavio-autor-pdl-193-2023-decreto-armas-lula.** "O projeto aguardava designação de relator" omitia que, em 24/02/2026, a CSP aprovou parecer pela **prejudicialidade** do PDL 193 (favorável ao PDL 190/2023, que tramita em conjunto). Resumo reescrito, com nova fonte e o trecho literal do informe legislativo.
5. **[73] (Tarefa 1).** Trecho e `detalhes` da tramitação da Alerj corrigidos (ver tabela acima).
6. **Ajustes menores:**
   - [2]: removido "(2019–2022)", sem fonte no item.
   - [65]: títulos das fontes passaram de "no Plenário do Senado" para "na sessão conjunta do Congresso Nacional". A página indica a 7ª Sessão Conjunta do Congresso.

### juridico/flavio.json
1. **[1] flavio-dark-horse-banco-master.**
   - `versoes_conflitantes` atribuía a Flávio "sem contrapartida" às fontes 0 e 1, o que nenhuma fonte diz. O texto passou a ser: relação "privada", "patrocínio privado" [fontes 0 e 1] e "não houve dinheiro público" [fonte 2, Agência Brasil].
   - URLs do STF trocadas para as abas (Tarefa 1).
2. **[2] flavio-inquerito-cpi-covid.**
   - "ficou sem andamento até 17/09/2025" era desmentido pela cronologia do SBT News (remessa à PF, pedido de arquivamento de Lindôra Araújo em 2022 etc.). Passou a: "chegou ao STF em novembro de 2021 e não havia resultado em inquérito até 17 de setembro de 2025" (Agência Brasil: "nunca resultou em nenhum inquérito no Supremo").
   - Evento de 2021-11-26: a frase sobre as deficiências apontadas pela PGR foi reatribuída à fonte 0 (pareceres assinados por Lindôra Araújo).
   - URL do STF trocada para a aba de andamentos (Tarefa 1).
3. **[7] flavio-familia-eduardo-coacao-ap2782.** "a partir dos Estados Unidos" não consta da nota do STF nem da Conjur. Texto passou a "constranger autoridades brasileiras e criar mecanismos de pressão internacional", como na Conjur.
4. **[8] flavio-familia-carlos-rachadinha-camara-rio.** As fontes não datam a denúncia dos sete funcionários (só o arquivamento em relação a Carlos, em 2024). Corrigidos resumo, evento "2024" e `status_envolvidos` ("data não informada nas fontes").
5. **[9] flavio-governo-abin-paralela.** O evento sobre o auditor Christiano Botelho, que vincula o caso a Flávio, não trazia a negativa publicada. Acrescentado "segundo a reportagem, Flávio nega qualquer interferência no órgão" (fonte 3).
6. **[11] flavio-governo-covaxin-prevaricacao.**
   - Os andamentos mostram decisões sob segredo de justiça do relator Flávio Dino (2024 e 2026) e nova baixa ao arquivo em 29/05/2026. Acrescentado evento na linha do tempo e `status_atualizado_em` passou a 2026-05-29. O status, arquivado em 22/04/2022, não muda.
   - URLs do STF trocadas para as abas (Tarefa 1).
7. **[12] flavio-governo-salles-contrabando-madeira.** "O ex-ministro e outras 20 pessoas foram acusados" não confere: a CartaCapital fala em 20 pessoas a serem ouvidas e o ClimaInfo em 21 outras acusadas. Passou a "O ex-ministro e servidores do governo foram acusados" (CartaCapital).
8. **[4] (Tarefa 1).** URLs da Pet 11645 trocadas para `abaAndamentos.asp`. Confirmado que os andamentos públicos não registram decisão sobre o pedido de arquivamento até 28/09/2026.

### posicoes/flavio.json
Nenhuma alteração.

## Itens que precisam de revisão humana

1. **Eduardo Bolsonaro, AP 2782 (jurídico [7]).** Não há versão da defesa nas fontes abertas (nota do STF e Conjur), e o trânsito em julgado não foi confirmado. Se houver versão da defesa publicada em fonte de referência, ela deve entrar.
2. **PLP 177/2023 (fatos [53]).** O número de cadeiras (a ampliação da Câmara) não foi documentado em fonte aberta nesta sessão. Se for relevante para o card, falta localizar fonte primária (ex.: texto do projeto ou notícia da Agência Senado/Câmara).
3. **Notícias do STF (`noticias.stf.jus.br`).** Agora exigem desafio JavaScript (AWS WAF). Sete fontes do jurídico dependem delas: rachadinha [0]×2, AP 2668 [3]×3, AP 2782 [7], MEC [10].
   - Conferi todas via Chrome headless e todas estão corretas.
   - O verificador automático (`fetch`) vai marcá-las como inacessíveis em execuções futuras. Convém arquivar no Wayback, onde não há snapshots, ou adaptar o script.
4. **`scripts/verify-trechos.ts`** (fora do meu escopo de edição). Precisa decodificar entidades HTML com nome (ex.: usar uma tabela de entidades) e enviar `Accept-Language`. Sem isso, os falsos negativos da Tarefa 1 voltarão.
5. **Financiamento BRB (fatos [81]).** As fontes de outubro de 2026 não dizem se Flávio foi formalmente incluído como investigado, nem o desfecho do procedimento do MPDFT de 2021. Hoje o item está como controvérsia, não como caso jurídico; reavaliar se surgir fonte.
6. **CPI da Covid (jurídico [2]).** O número do inquérito derivado da Pet 10.064 não foi identificado. A Pet consta como "Processo findo" em 19/09/2025 e foi baixada ao arquivo em 18/02/2026. A informação de que o inquérito segue em curso vem só do Aos Fatos (06/08/2026).
7. **Milton Ribeiro (jurídico [10]).** A situação processual posterior a julho de 2022 continua não localizada, e o item registra isso.
8. **Covaxin (jurídico [11]).** O conteúdo das decisões sigilosas de 2024 e 2026 é desconhecido. O status de Jair Bolsonaro (arquivado) foi mantido com base na decisão pública de 22/04/2022 e na nova baixa ao arquivo.
9. **Posições "reforma-politica-voto".** O resumo cita "reforma política prioritária" e "transparência nas emendas parlamentares". Ambos estão no plano (conferi no texto), mas sem trecho próprio entre as evidências. Sugestão: acrescentar duas evidências com os trechos literais.
