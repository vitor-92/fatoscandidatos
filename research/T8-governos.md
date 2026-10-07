# T8 — O que cada governo fez (notas de pesquisa)

Data da coleta: 2026-10-07. Saída: `src/data/fatos/governos.json` (94 itens).

## Contagem e simetria

| Governo | Itens | Com `resultado` | Com `critica` | Com fonte primária | Áreas cobertas |
|---|---|---|---|---|---|
| Lula I (2003–2006) | 18 | 2 | 2 | 15 | 13/13 |
| Lula II (2007–2010) | 21 | 4 | 4 | 19 | 13/13 |
| Bolsonaro (2019–2022) | 28 | 5 | 8 | 22 | 13/13 |
| Lula III (2023–, parcial) | 27 | 6 | 8 | 22 | 13/13 |

As 13 áreas (economia, tributacao, previdencia, trabalho, social, educacao, saude, seguranca, ambiente, infraestrutura, politica_externa, instituicoes, agro) têm ao menos um item em cada governo.
Lula I e II somam 39 itens. A proporção de itens com resultado ou crítica ficou menor em Lula I/II (12 de 39) do que em Bolsonaro (13 de 28) e Lula III (14 de 27). O motivo é a menor disponibilidade de fontes abertas com números de 2003–2010; não houve seleção por lado. O agente principal deve avaliar se é o caso de equilibrar.

## Método
- Para leis, decretos e emendas, a fonte primária é o texto no Planalto (planalto.gov.br/ccivil_03), baixado com curl nesta sessão. O `trecho` é o cabeçalho ou a ementa, ou um artigo.
- Para resultados e críticas, usei Agência Brasil, Agência Senado, TCU e ONU News, e depois imprensa de referência.
- Todo `trecho` foi conferido automaticamente como substring literal do texto baixado (espaços normalizados). A exceção é o trecho do TCU sobre o Novo PAC, lido por WebFetch: o portal do TCU não respondeu ao curl.
- Datas de publicação de secundárias que eu não confirmei no texto ficaram só com ano-mês ou ano.

## Decisões
- **Pix**: registrado no governo Bolsonaro com tipo `politica`, mas atribuído ao Banco Central no título e no resumo (lançado pelo BCB, concebido por servidores desde 2016). A afirmação de Bolsonaro de que "criou" o Pix aparece na crítica, com fonte.
- **Fraudes no INSS (Operação Sem Desconto)**: um único item, no governo `lula_3`, porque a operação, a crise e a demissão do presidente do INSS ocorreram em 2025. O resumo informa que, segundo a CGU, o prejuízo de até R$ 6,3 bilhões se refere a 2019–2024, período que abrange Bolsonaro e Lula III. Não dupliquei o item em Bolsonaro.
- **8 de Janeiro de 2023**: registrei só o ato de governo, o Decreto 11.377/2023 (intervenção federal no DF), como `lula_3`/`instituicoes`. A invasão e os processos ficam fora desta trilha (jurídico).
- **Mensalão**: registrado como `crise` em Lula I, com o desfecho no STF (25 condenados). Não detalhei réus para não duplicar a trilha jurídica.
- **CPI da Covid** e **orçamento secreto**: registrados em Bolsonaro como evento e crise, sem status jurídico; os desdobramentos ficam na trilha jurídica.
- **Desmatamento**: um item agregado por governo (Bolsonaro 2019–2022; Lula III 2023–2025). Para Lula I/II, a queda de 2004–2012 aparece como resultado no item do Fundo Amazônia, com a ressalva de que o período inclui o início do governo Dilma. Para Bolsonaro, o dado de 2022 vem do Imazon (sistema diferente do Prodes), indicado no texto.
- **Salário mínimo em Lula III**: dois itens, a Lei 14.663/2023 (política de valorização) e a Lei 15.077/2024 (limite de 2,5% de ganho real), porque são atos distintos.
- **Reforma da Previdência**: os R$ 800 bilhões em dez anos estão marcados como estimativa do governo, não como resultado medido.
- **Escolas cívico-militares**: a página do Planalto indica a revogação "pelo Decreto nº 10.611, de 2023". O número parece inconsistente, mas não verifiquei o decreto revogador. O resumo diz apenas "revogado em 2023".

## Itens com fonte única secundária (o agente principal decide)
- `lula1-mensalao-2005` (Migalhas)
- `lula1-minustah-2004` (IstoÉ Dinheiro, texto da Agência Brasil)
- `lula2-fim-cpmf-2007` (Congresso em Foco)
- `lula2-declaracao-teera-2010` (Poder360; a crítica "rejeitado pelos EUA" depende só dessa fonte)
- `bolsonaro-pandemia-covid-2020` (Agência Brasil, com dados do Ministério da Saúde)
- `bolsonaro-saida-celac-2020` (Poder360/DW)
- `bolsonaro-leilao-5g-2021` (Agência Brasil)
- `lula3-farmacia-popular-gratuita-2025` (O Povo, texto da Agência Brasil)
- `lula3-nova-industria-brasil-2024` (A Gazeta, texto da Agência Estado)
- `lula3-plano-safra-2025` (Poder360)
- Os itens de desmatamento usam duas matérias da mesma Agência Brasil (Bolsonaro e Lula III), que não são fontes independentes entre si.

## Itens contestados
Nenhum item foi marcado como `contestado`. Ponto de atenção: a matéria do Poder360 sobre CACs (24/07/2025) traz no subtítulo "78.143 novos CRs" em 2022, mas no corpo diz "329.493 CRs a pessoas físicas" em 2022. Usei só os números do corpo que não conflitam: queda de 79,4%, 272 em 2023 e 67.859 em 2024.

## Fontes consultadas e descartadas
- gov.br (INPE, MMA, Secom, MDS) e agenciagov.ebc.com.br: páginas com "Conteúdo restrito" ou "temporariamente indisponível" por causa da legislação eleitoral (período de campanha). Várias matérias da Agência Brasil de 2024–2025 sobre programas do governo também estão indisponíveis (resposta de 181 bytes). Usei versões de outros idiomas da Agência Brasil ou reproduções em outros veículos, sempre com crédito.
- agenciadenoticias.ibge.gov.br: HTTP 403 (curl e WebFetch). O dado de pobreza do IBGE foi usado via Agência Brasil (versão em espanhol) e o do PIB de 2010 via reprodução da Agência Brasil (Sinduscon-PR).
- PDF do Imazon sobre a MP 458: era outro documento (ofício de 2012 ao MPF). Descartado.
- pt.org.br, fpabramo.org.br e outros sites partidários: descartados como fonte.
- InvestNews ("pagamento irregular de auxílio"): o conteúdo trata do acompanhamento do TCU ao Auxílio Brasil de 2022 e não sustenta o número do título. Não usado.
- Conexão Tocantins (balanço do Luz para Todos): não traz o número nacional de ligações. Não usado.

## Lacunas
- O orçamento de buscas na web (WebSearch) acabou durante a sessão. Itens que exigiriam novas buscas não foram feitos:
  - Bolsonaro: acordo Mercosul–UE (2019), ida à Rússia (2022), resultado do Auxílio Brasil (famílias e valor), taxa Prodes 2019, 2021 e 2022 consolidada (páginas do INPE restritas), resultados do marco do saneamento e do Casa Verde e Amarela.
  - Lula III: Gás do Povo (2025), G20 no Rio (2024), resposta às enchentes do RS (2024), reação do Congresso a outros vetos, resultados do Novo PAC com fonte independente, resultado do Pé-de-Meia (número de alunos).
  - Lula I/II: número de ligações do Luz para Todos, resultados do ProUni no período 2005–2010, avaliação do Primeiro Emprego (só achei a fala do ministro sobre atraso de repasses), reservas internacionais em 2010 (BCB), Reuni e Institutos Federais (matrículas), crítica à Terra Legal (MP 458).
- Notícias oficiais do STF sobre o orçamento secreto (ADPF 854) e o Fundo Amazônia (ADO 59): não abri as páginas do STF. Usei Conjur e Migalhas.
- Sem `arquivo_url` (Wayback) nos itens: não tentei arquivar.
