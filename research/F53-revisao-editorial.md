# F5.3 — Revisão editorial do texto renderizado (dist/)

- Data da revisão: 07/10/2026
- Base revisada: HTML em `dist/` gerado às 06:14 de 07/10/2026. O texto visível foi extraído com `python -I` e `html.parser`, sem `<script>` e `<style>`.
- Critérios: `.claude/skills/redacao-editorial`, `.claude/skills/checagem-fatos` (e `references/taxonomia.md`), `.claude/skills/analise-comparativa-governos` e a seção 2 de `docs/BRIEFING.md`.
- Modo somente leitura. O único arquivo criado é este relatório.
- **Atenção:** outros agentes estavam editando `src/data` durante a revisão. Uma parte do texto citado aqui pode já ter mudado no dado. Exemplos: `lula2-reducao-ipi-crise-2008` não traz mais o "Resultado" com o PIB de 2010; o título de `lula3-fraude-inss-operacao-sem-desconto-2025` trocou "revelou" por "investigou"; a crítica de `lula2-veto-fator-previdenciario-2010` passou a citar "ano eleitoral". Os IDs foram localizados por grep no estado atual de `src/data`. Antes de corrigir, confirme o trecho no arquivo.

## 1. Contagem por página e severidade

| Página | ALTA | MÉDIA | BAIXA |
|---|---:|---:|---:|
| index.html | 3 | 1 | 1 |
| flavio-bolsonaro.html | 3 | 6 | 4 |
| lula.html | 2 | 11 | 4 |
| comparar.html | 7 | 8 | 4 |
| economia.html | 0 | 2 | 2 |
| desenvolvimento.html | 0 | 2 | 3 |
| justica.html | 6 | 11 | 3 |
| planos-de-governo.html | 0 | 2 | 0 |
| posicoes.html | 0 | 3 | 1 |
| linha-do-tempo.html | 0 | 1 | 0 |
| eleicao-2026.html | 0 | 0 | 3 |
| fontes.html | 0 | 1 | 1 |
| metodologia.html | 0 | 1 | 1 |
| sobre.html | 0 | 0 | 1 |
| **Total** | **21** | **49** | **28** |

Quando um problema aparece em mais de uma página, ele é contado uma vez, na página principal. As outras páginas vêm indicadas no item ("também em").

---

## 2. Itens ALTA (todos)

### A1 — index · Situação na Justiça sem data
- **Trecho:** `Triplex do GuarujáPrescrito` … `"Rachadinha" no gabinete da Alerj (caso Queiroz)Arquivado` … `Inquérito sobre repasse da Portugal Telecom ao PT (depoimento de Marcos Valério)Investigado`
- **Motivo:** a lista mostra o status jurídico sem data. O perfil e a página /justica mostram "atualizado em". O briefing (regra 5) exige status explícito **e datado**.
- **Correção:** acrescentar "· atualizado em DD/MM/AAAA" ao lado do `StatusBadge`, como já é feito no perfil.
- **Origem:** template `src/pages/index.astro` (seção `h-just`, ~linhas 84–100).

### A2 — index · Seleção dos "Destaques" omite o indicador desfavorável da mesma área
- **Trecho:** `## Destaques: governos comparados` com PIB, Inflação, Desemprego, Extrema pobreza, Desmatamento e Homicídios.
- **Motivo:** a home mostra o PIB, mas não a dívida bruta nem o resultado primário. São os dois indicadores fiscais em que Lula III tem o pior valor da tabela (dívida 82,9% do PIB; primário −0,93). Isso fere a regra 8 anti-cherry-picking ("PIB e dívida"; balanço por área) e cria assimetria na página mais vista.
- **Correção:** incluir "Dívida bruta (% do PIB, fim do mandato)" junto ao PIB, ou trocar um destaque por ela. Também se pode explicitar o critério de escolha dos seis destaques.
- **Origem:** template `src/pages/index.astro` (lista de indicadores destacados).

### A3 — index · Fatos do cabeçalho dos candidatos sem nota de fonte
- **Trecho:** `PL · número 22 · vice: Alfredo Gaspar (PL)` … `1º turno: 47,03% dos votos válidos` / `1º turno: 45,16% dos votos válidos`
- **Motivo:** são afirmações factuais sem chamada de fonte. O rodapé da própria página diz "Toda informação traz a fonte de onde foi retirada".
- **Correção:** incluir uma nota "Fonte: TSE, resultado de 05/10/2026" com link (o mesmo do item `flavio-primeiro-turno-2026` / `lula-primeiro-turno-2026`), ou um link para /eleicao-2026.
- **Origem:** template `src/pages/index.astro` / `src/components/CandidateHeader.astro`.

### A4 — flavio-bolsonaro · Palavra valorativa no título e investigação classificada como "Controvérsia"
- **Trecho:** `### PF apura financiamento do BRB para mansão de Flávio em Brasília`
- **Motivo:** "mansão" é termo valorativo na voz do site. O resumo usa "casa de cerca de R$ 6 milhões", e nenhum imóvel do lado Lula recebe esse tipo de qualificação. Além disso, a seção Controvérsias se define como "Episódios públicos fora da esfera judicial", mas o item trata de apuração da PF.
- **Correção:** título "Financiamento do BRB para compra de casa em Brasília (2021)". Se a apuração da PF estiver documentada, levar o caso para /justica (escopo e status próprios) ou deixar no título só o fato do financiamento.
- **Origem:** `src/data/fatos/flavio.json` → `flavio-financiamento-brb-mansao-brasilia`. Também em linha-do-tempo.

### A5 — flavio-bolsonaro · Fato sem controvérsia documentada rotulado como "Controvérsia"
- **Trecho:** `Controvérsia· Política externa· 26 de maio de 2026 ### Reuniu-se com Donald Trump na Casa Branca em maio de 2026`
- **Motivo:** o texto não registra nenhuma reação ou contestação. Ele só descreve a reunião. O rótulo funciona como insinuação. Há também assimetria: falas e atos de Lula sobre Trump e os EUA ("Pediu que Trump não interfira…", "Disse que responderia ao tarifaço…") estão como **Posição**.
- **Correção:** mudar a categoria para `posicao`/`eleicao_2026`. Se o item ficar em Controvérsia, acrescentar a reação documentada que justifica o rótulo. Revisar com o mesmo critério `Pediu aos EUA suspensão de tarifa…` (01/07/2026).
- **Origem:** `src/data/fatos/flavio.json` → `flavio-encontro-trump-casa-branca-2026-05` (e o item do USTR de 01/07/2026).

### A6 — flavio-bolsonaro / justica · Valor do pedido a Vorcaro diverge entre páginas
- **Trechos:** perfil: `Relatórios da PF citam pedido de R$ 131 milhões.` — /justica: `teria pedido a Vorcaro US$ 24 milhões (cerca de R$ 134 milhões)`
- **Motivo:** o mesmo pedido aparece com dois valores (R$ 131 mi e R$ 134 mi) e duas atribuições (PF e Intercept).
- **Correção:** usar um único valor, com a origem e a moeda: "US$ 24 milhões (≈ R$ 13x milhões ao câmbio de [data]), segundo [PF/Intercept]".
- **Origem:** `src/data/fatos/flavio.json` → `flavio-patrocinio-vorcaro-filme-dark-horse`; `src/data/juridico/flavio.json` → `flavio-dark-horse-banco-master`.

### A7 — lula (e flavio-bolsonaro) · "atos golpistas" na voz do site e descrição assimétrica da mesma lei
- **Trecho (Lula):** `Lula vetou integralmente o projeto que reduzia penas de condenados por atos golpistas, incluindo Jair Bolsonaro.`
- **Trecho (Flávio):** `que reduz penas de condenados pelos atos de 8 de janeiro de 2023 e pela tentativa de golpe.`
- **Motivo:** o guia proíbe "golpista" como adjetivo do autor. O mesmo PL 2.162/2023 é descrito de forma diferente em cada perfil.
- **Correção:** usar nos dois perfis a mesma descrição, atribuída: "que reduz penas de condenados pelos atos de 8 de janeiro de 2023 e na ação penal da tentativa de golpe de Estado (AP 2668, STF)".
- **Origem:** `src/data/fatos/lula.json` → `lula-posicao-veto-dosimetria-2026`; `src/data/fatos/flavio.json` → `flavio-voto-pl-2162-2023-dosimetria`.

### A8 — justica (e index, lula) · Status "Investigado" sem atualização desde 2017 apresentado como atual
- **Trechos:** `PessoalInvestigado· atualizado em 10/08/2017` · `R$ 7 milhões (US$ 7 milhões, segundo o JB)` · `Situação: Último status localizado: inquérito desarquivado em 2017. … requer revisão.`
- **Motivo:** (a) a home e o perfil exibem "Investigado" como situação atual de um caso sem fonte posterior a 2017. (b) O valor está em duas moedas incompatíveis. (c) Uma nota interna ("requer revisão") ficou no texto público.
- **Correção:** buscar o desfecho. Se não houver, exibir "Investigado (última informação pública: 10/08/2017)" também na home e no perfil. Definir a moeda com a fonte. Trocar "requer revisão" por "Não foi localizada decisão posterior a 2017".
- **Origem:** `src/data/juridico/lula.json` → `lula-inquerito-portugal-telecom`.

### A9 — justica · Arquivamento sem data e com fonte única secundária
- **Trecho:** `Segundo levantamento do Consultor Jurídico de junho de 2021, o inquérito foi arquivado por inexistência de ilicitude. Não foi localizada a decisão nem a data do arquivamento.`
- **Motivo:** o status não tem data de decisão. A única fonte é secundária, abaixo do limiar de evidência (≥ 1 primária ou ≥ 2 secundárias independentes).
- **Correção:** localizar a decisão ou uma segunda fonte independente. Sem isso, mover para `docs/LACUNAS.md` ou marcar visivelmente "status não confirmado em fonte primária".
- **Origem:** `src/data/juridico/lula.json` → `lula-palestras-inquerito`.

### A10 — justica · Acusação apresentada como fato no título (contexto Governo)
- **Trecho:** `Ricardo Salles: facilitação de exportação ilegal de madeira (Operação Akuanduba)`
- **Motivo:** Salles é réu, não condenado. O título afirma a conduta como fato.
- **Correção:** "Ricardo Salles: ação penal por suspeita de facilitar exportação de madeira sem licença (Operação Akuanduba)".
- **Origem:** `src/data/juridico/flavio.json` → `flavio-governo-salles-contrabando-madeira`.

### A11 — justica · Conclusão da PF tratada como fato no título
- **Trecho:** `"Abin paralela": monitoramento ilegal no governo Bolsonaro`
- **Motivo:** trata-se de indiciamento da PF, sem denúncia nem condenação, e o título afirma a ilegalidade. O mesmo item usa "trama golpista" na voz do site (ver M21).
- **Correção:** "'Abin paralela': PF indiciou 36 pessoas por suspeita de monitoramento ilegal (2025)".
- **Origem:** `src/data/juridico/flavio.json` → `flavio-governo-abin-paralela`.

### A12 — justica · Caso arquivado para Jair Bolsonaro com título e texto que afirmam o crime
- **Trechos:** `Jair Bolsonaro: dados falsos no cartão de vacinação` · `A Polícia Federal concluiu em 2024 que Jair Bolsonaro cometeu associação criminosa e inserção de dados falsos` · linha do tempo: `A PF conclui que o ex-presidente cometeu os crimes`
- **Motivo:** o inquérito foi **arquivado** em relação a ele, a pedido da PGR. Título e texto apresentam a conclusão da PF como fato. É a armadilha "acusação ≠ condenação" (aqui, indiciamento).
- **Correção:** título "Jair Bolsonaro: inquérito sobre dados falsos no cartão de vacinação (arquivado em 28/03/2025)". No texto: "A PF indiciou Jair Bolsonaro em 2024 por…".
- **Origem:** `src/data/juridico/flavio.json` → `flavio-familia-jair-cartao-vacina`.

### A13 — justica · Somatória pessoal inclui valor total de esquema, e o critério muda entre os candidatos
- **Trecho (Flávio):** `R$ 6,1 milhões (valor alegado pela acusação, valores de 2020): Valor que, segundo a denúncia do MP-RJ, corresponde aos salários de 12 ex-assessores` e, nas versões, `organização criminosa que desviou R$ 6,1 milhões da Alerj`
- **Motivo:** a Metodologia diz: "O valor total de um esquema nunca é atribuído a uma pessoa". O R$ 6,1 mi é o total atribuído à organização, com pedido de devolução solidária de três pessoas, e entra na soma pessoal de Flávio. Do lado Lula, o critério também varia. Entram valores recebidos por terceiros (R$ 2,5 mi do filho no caso Gripen; R$ 1,1 mi do irmão no caso Frei Chico; R$ 6 mi "destinados a campanhas do PT" no caso MP 471). Ficam fora a promessa de US$ 40 mi no caso BNDES/Angola e o total de R$ 30 mi do caso Janus.
- **Correção:** escrever uma regra única e aplicá-la aos dois. Exemplo: "entra na soma pessoal só o valor que a acusação atribui ao candidato como beneficiário ou autor; valores de organização ou de terceiros vão em linha separada 'valor do esquema/terceiros'". Em seguida, reclassificar `flavio-rachadinha-alerj` e revisar `lula-zelotes-cacas-gripen`, `lula-frei-chico-odebrecht`, `lula-zelotes-mp-471` e `lula-bndes-linha-credito-angola`.
- **Origem:** `src/data/juridico/flavio.json` → `flavio-rachadinha-alerj`; `src/data/juridico/lula.json` (IDs acima); regra em `src/pages/metodologia.astro` / `src/lib/agregados.ts`.

### A14 — comparar · Indicadores sem fonte específica
- **Trecho:** `Fontes: IBGE, Banco Central, Ipea, INPE e outras, com código de cada série nos blocos de Economia e Desenvolvimento.`
- **Motivo:** os dez cartões e a tabela "Indicadores-chave por governo" não indicam a fonte nem a data de coleta de cada número. A home faz isso ("Fonte: IBGE — … · coletado em 07/10/2026"). "e outras" não identifica a fonte.
- **Correção:** reaproveitar a linha de fonte por indicador que a home já renderiza, ou incluir uma coluna "Fonte" na tabela.
- **Origem:** template `src/pages/comparar.astro:88`.

### A15 — comparar (também economia, desenvolvimento) · Valores em reais deflacionados sem o mês/ano de referência
- **Trechos:** `Salário mínimo R$ do último mês da série (deflator Ipea)` · `R$ (valores reais do último trimestre, IBGE)` · `R$ bilhões, corrigidos pelo IPCA` (Bolsa Família) · `pontos, corrigidos pelo IPCA` (Ibovespa)
- **Motivo:** o guia pede "sempre indicar ano do real quando deflacionado ('R$ de 2026')". Sem isso, o leitor não sabe a base dos números (878, 1.148, 1.449, 1.563 etc.).
- **Correção:** gerar a unidade com o mês de referência, por exemplo "R$ de ago/2026 (deflator Ipea)" ou "R$ do 2º tri/2026".
- **Origem:** campo de unidade em `src/data/series/salario_minimo_real.json`, `rendimento_real.json`, `bolsa_familia_valor_real.json`, `ibovespa_real.json` (ou `src/lib/indicador.ts`, se a unidade for montada lá).

### A16 — comparar · Enquadramento eleitoral só no título do governo Bolsonaro
- **Trecho:** `EC 123/2022 criou estado de emergência e ampliou benefícios em ano eleitoral`
- **Motivo:** a crítica eleitoral aparece no **título** do item Bolsonaro. No item análogo de Lula ("Lei 10.836/2004 criou o Programa Bolsa Família"), a observação de que a ampliação ocorreu "a 90 dias da eleição presidencial de 2006" fica só em "Críticas". É a mesma situação com tratamento diferente.
- **Correção:** título "EC 123/2022 reconheceu estado de emergência e ampliou benefícios sociais", com a observação eleitoral em "Críticas" (já atribuída à Agência Senado).
- **Origem:** `src/data/fatos/governos.json` → `bolsonaro-pec-kamikaze-2022` (comparar com `lula1-bolsa-familia-2004`).

### A17 — comparar · Item de pandemia lista mortes sem as ações do governo e usa fonte de colunista
- **Trecho:** `Pandemia de Covid-19: 691 mil mortes registradas até dezembro de 2022` … `Críticas: … o colunista Octavio Guedes, do g1, publicou que o governo havia recusado onze ofertas formais`
- **Motivo:** numa seção chamada "O que cada governo fez", o item atribui o total de mortes a um governo sem descrever nenhuma ação (compra de vacinas, cobertura vacinal etc.). Isso é insinuação de causalidade. O choque análogo de Lula III ("Enchentes no RS e Auxílio Reconstrução") vem acompanhado da medida e do resultado. A crítica forte se apoia numa fonte única secundária (blog de colunista).
- **Correção:** reformular como "Resposta federal à pandemia (2020–2022)", com medidas, resultados medidos e as críticas, e tratar as mortes como contexto. Para a recusa de ofertas de vacina, usar o relatório da CPI ou um documento do Senado como fonte primária.
- **Origem:** `src/data/fatos/governos.json` → `bolsonaro-pandemia-covid-2020` (comparar com `lula3-enchentes-rs-2024`).

### A18 — comparar · Desmatamento: fonte e metodologia trocadas só para o governo Bolsonaro
- **Trecho:** `Pelo sistema de monitoramento do Imazon, 2022 teve o maior desmatamento desde 2008.` … `Segundo estimativas do Prodes/Inpe divulgadas em novembro de cada ano: 9.762 km² em 2019`
- **Motivo:** para 2022, usa-se o Imazon em vez do PRODES. A taxa PRODES consolidada de 2022 existe e é a que entra na média de 11.403 km² do gráfico, e ela caiu em relação a 2021. Além disso, Bolsonaro recebe taxas **estimadas** e Lula III recebe uma taxa **consolidada** ("9.064 km² em 2023 … taxa consolidada"). Os números ficam diferentes dos da série em /desenvolvimento. Isso fere a regra "mesmo indicador, mesma fonte, mesma metodologia".
- **Correção:** usar as taxas PRODES consolidadas de 2019–2022 (as mesmas de `prodes_amazonia.json`) nos dois itens. Se o Imazon for citado, que seja para os dois governos ou apenas como nota.
- **Origem:** `src/data/fatos/governos.json` → `bolsonaro-desmatamento-amazonia-2019-2022` (e `lula3-desmatamento-amazonia-2023-2025`).

### A19 — comparar · Números de registros de CACs incoerentes
- **Trecho:** `os certificados de registro concedidos a CACs caíram 79,4% de 2022 a 2024: foram 272 em 2023 e 67.859 em 2024 (Poder360).`
- **Motivo:** se houve 272 em 2023 e 67.859 em 2024, o número subiu de 2023 para 2024. O valor de 2022 não aparece, e "272" provavelmente é "272 mil" ou um erro de transcrição.
- **Correção:** reabrir a fonte e apresentar 2022, 2023 e 2024 com a mesma unidade.
- **Origem:** `src/data/fatos/governos.json` → `lula3-decreto-armas-2023`.

### A20 — comparar (e justica) · R$ 6,3 bilhões do INSS tratados como "prejuízo" numa página e como "descontos, nem todos ilegais" na outra
- **Trechos:** comparar: `Segundo a CGU, os prejuízos chegam a R$ 6,3 bilhões entre 2019 e 2024` · /justica: `Entidades investigadas descontaram cerca de R$ 6,3 bilhões entre 2019 e 2024 … nem todo o valor é ilegal, segundo a CGU.`
- **Motivo:** o mesmo número tem natureza diferente em cada página. No dado atual, o resumo diz "acusados de causar prejuízos de até R$ 6,3 bilhões", o que mantém o conflito.
- **Correção:** usar nas duas páginas "R$ 6,3 bilhões descontados por entidades investigadas (2019–2024); a CGU ressalva que nem todo o valor é irregular".
- **Origem:** `src/data/fatos/governos.json` → `lula3-fraude-inss-operacao-sem-desconto-2025`; `src/data/juridico/lula.json` → `lula-governo-inss-descontos-associativos`; `src/data/juridico/flavio.json` → `flavio-governo-inss-descontos-associativos-2019-2022`.

### A21 — lula (e comparar) · Número de beneficiários do Desenrola diverge
- **Trechos:** perfil: `terminou em 20 de maio de 2024 com dívidas de 15,5 milhões de pessoas renegociadas, segundo o Poder360.` · comparar: `o programa beneficiou 15,06 milhões de pessoas e renegociou R$ 53,07 bilhões em dívidas até maio de 2024`
- **Motivo:** dois números para o mesmo resultado e a mesma data.
- **Correção:** adotar o número oficial (Ministério da Fazenda) nas duas páginas, ou explicar a diferença.
- **Origem:** `src/data/fatos/lula.json` → `lula-desenrola-2023`; `src/data/fatos/governos.json` → `lula3-desenrola-2023`.

---

## 3. Itens MÉDIA (todos)

| # | Página | Trecho (≤ 200 caracteres) | Motivo | Correção sugerida | Origem |
|---|---|---|---|---|---|
| M1 | index (também perfis) | `15 casos na Justiça em que foi investigado, denunciado ou réu` (home, Lula) × `15 casos na Justiça (pessoais e de contexto)` (perfil Flávio) × `20 casos na Justiça (pessoais e de contexto)` (perfil Lula) | Bases de contagem diferentes com o mesmo rótulo confundem. O "15" do perfil de Flávio soma casos do pai e dos irmãos. | Exibir "3 pessoais + 12 de contexto" e "15 pessoais + 5 de contexto". | `src/components/CandidateHeader.astro`, `src/pages/index.astro` |
| M2 | comparar (também index) | `Lula III (até 2026)` para desemprego, salário mínimo, dívida e primário × `(até 2025)` nos demais | A média de Lula III mistura 2026 parcial ("Ano corrente = média dos meses disponíveis"), o que gera sazonalidade e não está explicado no cartão. | Marcar "2026 parcial (jan–ago)" ou excluir o ano corrente da média. | `src/lib/indicador.ts` / `src/pages/comparar.astro` |
| M3 | flavio-bolsonaro | `é titular da CSP, da CDR e da CTFC na composição iniciada em fevereiro de 2025` | Siglas sem a forma por extenso na primeira ocorrência. | "Comissão de Segurança Pública (CSP)…" etc. | `fatos/flavio.json` → `flavio-comissoes-titular-senado` |
| M4 | flavio-bolsonaro | `A divergência é de registro, não de fato alegado por partes.` | Frase confusa. | "As fontes divergem quanto ao registro da filiação; não há contestação entre partes." | `fatos/flavio.json` → `flavio-filiacao-republicanos-2020-2021` |
| M5 | flavio-bolsonaro | `Em 2026 a proposta aguardava designação de relator.` | Situação sem data precisa. | "Em [DD/MM/2026], segundo o Senado, aguardava designação de relator." | `fatos/flavio.json` → `flavio-autor-pec-32-2019-maioridade-penal` |
| M6 | flavio-bolsonaro | `Disse ter "um preço" para desistir da candidatura e depois recuou` | "Recuou" é verbo de juízo. As duas fontes são do mesmo veículo (Al Jazeera), ou seja, fonte única secundária para uma afirmação forte. | "…e depois afirmou que o 'preço' seria 'Bolsonaro livre e nas urnas'". Acrescentar uma fonte independente (veículo nacional ou vídeo). | `fatos/flavio.json` → `flavio-preco-candidatura-2025-12` |
| M7 | flavio-bolsonaro | `O TSE atribuiu o caso a sabotagem com credenciais do Missão; Flávio falou em "armação do sistema".` | Afirmação forte apoiada em um único veículo (Gazeta do Povo, dois links). | Citar a nota ou decisão do TSE (primária). | `fatos/flavio.json` → `flavio-filiacao-missao-incidente-2026` |
| M8 | flavio-bolsonaro | `Leis e projetos de autoria, relatorias e cargos no Senado e na Assembleia Legislativa do Rio de Janeiro.` | A seção não tem nenhum item da Alerj (2003–2019). A introdução promete o que não entrega. | Incluir atuação na Alerj ou ajustar a introdução. | `src/components/CandidatePage.astro` / `fatos/flavio.json` |
| M9 | lula | `A ordem foi do então juiz Sergio Moro. Fato processual; mérito na seção jurídica.` (e `Fato processual.` na soltura) | Nota editorial interna exposta. | Trocar por "Detalhes do processo em Justiça." com link. | `fatos/lula.json` → `lula-prisao-2018`, `lula-soltura-2019` |
| M10 | lula | `anulou as decisões da 13ª Vara Federal de Curitiba nas ações contra Lula, por falta de relação direta com a Petrobras` | Motivo jurídico impreciso. A taxonomia pede "por incompetência do juízo". | "por incompetência da 13ª Vara Federal de Curitiba (os fatos não se limitavam à Petrobras)". | `fatos/lula.json` → `lula-anulacao-condenacoes-2021` |
| M11 | lula (também linha-do-tempo) | `Carreira· Instituições· 2018 ### TSE rejeitou a candidatura de 2018 com base na Ficha Limpa` | Falta a data da decisão (31/08–01/09/2018). Na linha do tempo, o item aparece antes de 07/04/2018. | Incluir a data exata. | `fatos/lula.json` → `lula-candidatura-2018-barrada` |
| M12 | lula | `FAO apontou em 2014 a saída do Brasil do Mapa da Fome` … `O país voltou ao Mapa da Fome em relatórios posteriores.` | Realização listada para Lula ocorreu no governo Dilma. As fontes são fracas (Prefeitura de SP, IHU), para uma afirmação forte. "Relatórios posteriores" não tem data. | Usar o relatório SOFI 2014 (FAO, primária). Datar o retorno ao Mapa. Explicitar no título "2002–2013". | `fatos/lula.json` → `lula-mapa-da-fome-2014` |
| M13 | lula | `Na presidência do G20, lançou a Aliança Global contra a Fome` (Realização) + `Apresentou a Aliança Global contra a Fome como maior legado do G20` (Posição); `Classificou como genocídio…` (Posição) + `Comparou Gaza ao Holocausto…` (Controvérsia) | Conteúdo repetido, com as mesmas fontes, em categorias diferentes. Infla a contagem e repete o texto. | Fundir os itens ou diferenciá-los. | `fatos/lula.json` → `lula-g20-alianca-fome-2024`/`lula-posicao-fome-g20-2024`; `lula-posicao-gaza-genocidio-2024`/`lula-controversia-israel-holocausto-2024` |
| M14 | lula × flavio | Lula: `O registro consta como deferido e declarou R$ 4,8 milhões em bens.` — Flávio: nenhuma menção a deferimento ou bens | Assimetria de informação na mesma categoria (Eleição 2026). | Incluir no item de Flávio a situação do registro e o patrimônio declarado (TSE/DivulgaCand), ou retirar do de Lula. | `fatos/lula.json` → `lula-registro-candidatura-2026`; `fatos/flavio.json` → `flavio-registro-candidatura-tse-2026` |
| M15 | lula (também fontes, flavio) | Lula: `[3]Agência Brasil · 04/10/2026 · primária` — Flávio: `[3]Agência Brasil · 04/10/2026 · secundária` | O mesmo veículo e o mesmo tipo de matéria (resultado do 1º turno) recebem classificações diferentes por candidato, o que afeta a contagem "Fontes primárias". | Classificar a Agência Brasil de forma única (secundária, salvo quando reproduz ato oficial). | `fatos/lula.json` → `lula-primeiro-turno-2026`, `lula-reacao-primeiro-turno-2026`; `fatos/flavio.json` → `flavio-primeiro-turno-2026` |
| M16 | lula | `Segundo a coordenadora do programa, Miriam Belchior (dez/2010), 82% das ações previstas para terminar em 2010 foram concluídas` | O resultado é autoavaliação do governo e se apoia numa fonte única secundária (DOL). | Acrescentar o balanço do TCU ou o relatório oficial do PAC, e marcar como "dado do governo". | `fatos/lula.json` → `lula-pac-2007` |
| M17 | lula × flavio | `Carreira· Instituições· 8 de março de 2021 ### STF anulou as condenações de Lula…` (e prisão, suspeição) | Eventos judiciais classificados como "Carreira" só no perfil de Lula. Os de Flávio ficam apenas em Justiça. Categorização assimétrica. | Criar a categoria "Justiça" no perfil para os dois, ou levar os itens para a seção jurídica. | `fatos/lula.json` → `lula-prisao-2018`, `lula-soltura-2019`, `lula-anulacao-condenacoes-2021` etc. |
| M18 | lula | `### Defendeu a isenção do IR como escolha de para quem governar` | Título agramatical e confuso. | "Disse que a isenção do IR mostra 'para quem o governo precisa governar'". | `fatos/lula.json` → `lula-posicao-ir-arte-de-governar-2025` |
| M19 | lula | `Em 1994, Lula obteve 27% dos votos válidos … segundo levantamento da Folhapress.` | Para Lula, os resultados eleitorais (1994, 1998) vêm de fonte secundária. Para Flávio, vêm sempre do TSE. Isso cria assimetria de qualidade de fonte. | Usar os arquivos do TSE (dados abertos), como no caso de 1989. | `fatos/lula.json` (itens de 1994 e 1998) |
| M20 | justica (também metodologia) | `Ação penal trancada pelo TRF1 em habeas corpus` · `concede habeas corpus de ofício e tranca a ação penal` · glossário: `Arquivado — Inquérito ou ação arquivada.` | "Trancamento", "HC de ofício", "Rcl" e "denúncia rejeitada" não são explicados e são todos exibidos como "Arquivado". O glossário da Metodologia define arquivamento como "sem apresentação de denúncia", o que contradiz o uso. | Incluir no glossário "Trancamento da ação penal" e "Rejeição da denúncia". Ajustar a definição de "Arquivado" para cobrir esses casos, ou usar um subtítulo no badge. | `src/data/glossario.json`; `src/pages/justica.astro` |
| M21 | justica | `Jair Bolsonaro: condenado_transito_em_julgado em 2025-11-25` · `José Dirceu: condenacao_anulada em 28/10/2024` · `deflagrada em 2025-04-23` | Valores de enum crus e datas ISO no texto público. | Mapear o enum para o rótulo ("condenado, com trânsito em julgado") e formatar as datas (25/11/2025). | `juridico/flavio.json` → `flavio-familia-jair-trama-golpista-ap2668`; `juridico/lula.json` → `lula-governo-mensalao-ap470`, `lula-governo-petrolao-lava-jato` (campo `status_envolvidos`); `src/components/CaseCard.astro` |
| M22 | justica | `Alexandre Ramagem: condenado na AP 2668 por fatos ligados à trama golpista.` · `Eduardo Bolsonaro: coação no curso do processo da trama golpista (AP 2782)` | "Trama golpista" é termo carregado na voz do site. | "…na ação penal da tentativa de golpe de Estado (AP 2668)". | `juridico/flavio.json` → `flavio-governo-abin-paralela`, `flavio-familia-eduardo-coacao-ap2782` |
| M23 | justica | `Carlos Bolsonaro: suposta "rachadinha" na Câmara Municipal do Rio` × `"Rachadinha" no gabinete da Alerj (caso Queiroz)` | Qualificador "suposta" aplicado a um caso e não ao outro, em situação equivalente. | Padronizar (por exemplo "Caso 'rachadinha'…" nos dois). | `juridico/flavio.json` → `flavio-familia-carlos-rachadinha-camara-rio`, `flavio-rachadinha-alerj` |
| M24 | justica | `Situação: Absolvição por insuficiência de provas; a acusação se baseava em delações sem elementos de corroboração.` | Juízo sem atribuição. | "…segundo a sentença, a acusação se baseava em…". | `juridico/lula.json` → `lula-obstrucao-justica-cervero` |
| M25 | justica | `Valor alegado pela acusação · Petrolão …: R$ 6,2 bilhões (2014). Perda com desvios reconhecida pela Petrobras no balanço de 2014` | Tipo de valor errado: é baixa contábil da empresa, não valor alegado pela acusação. | Criar um tipo "reconhecido pela empresa" ou explicar o enquadramento. | `juridico/lula.json` → `lula-governo-petrolao-lava-jato` |
| M26 | justica | Lula/Governo: `Valor bloqueado · Descontos associativos … INSS: R$ 1 bilhão (2025)`; Flávio/Governo: mesmo caso sem valores na somatória | Caso que abrange os dois governos tem valor somado só do lado Lula. Assimetria na somatória de escopo Governo. | Mostrar o valor nos dois contextos, com nota "período 2019–2024", ou em nenhum. | `juridico/lula.json` → `lula-governo-inss-descontos-associativos`; `juridico/flavio.json` → `flavio-governo-inss-descontos-associativos-2019-2022` |
| M27 | justica | `Milton Ribeiro: investigado (situação processual posterior a julho de 2022 não localizada nesta pesquisa)` · `Segundo a CNN, a denúncia deveria ser julgada pelo STF até junho de 2025.` | Status de contexto desatualizados (2022; abril de 2025), com previsão vencida no texto. | Atualizar ou remover a previsão vencida. | `juridico/flavio.json` → `flavio-governo-mec-pastores-milton-ribeiro`; `juridico/lula.json` → `lula-governo-juscelino-filho` |
| M28 | justica | `Após decisões sob segredo de justiça do relator Flávio Dino (2024 e 2026), os andamentos públicos do Inq 4875 registram nova baixa ao arquivo do STF.` | Redação confusa. | "Em 29/05/2026, o andamento público do Inq 4875 registra nova remessa ao arquivo; decisões de 2024 e 2026 estão sob sigilo." | `juridico/flavio.json` → `flavio-governo-covaxin-prevaricacao` |
| M29 | justica | `Inquérito no STF a partir do relatório da CPI da Covid (Pet 10.064)` × `registram "Processo findo"` | O caso leva o nome de um processo encerrado, e o status "Investigado" depende de uma única checagem (Aos Fatos). O nome "CPI da Covid" alterna com "CPI da Pandemia". | Nomear pelo inquérito derivado, acrescentar uma fonte independente e padronizar o nome da CPI. | `juridico/flavio.json` → `flavio-inquerito-cpi-covid` |
| M30 | justica | CPI da Covid (Flávio), Obstrução, Quadrilhão, MP 471, MTST, Palestras (Lula): sem "Versões conflitantes" | A versão da defesa falta nos dois lados (checklist de simetria). | Incluir a defesa publicada, quando houver. | `juridico/flavio.json`, `juridico/lula.json` |
| M31 | comparar | `Decreto 6.687/2008 reduziu IPI de veículos na crise financeira` … `Resultado: Segundo o IBGE, o PIB cresceu 7,5% em 2010` | O PIB de 2010 é apresentado como resultado do decreto, sugerindo causalidade (favorável a Lula). *No dado atual o campo parece ter sido alterado; confirmar.* | Usar resultado específico (vendas de veículos) ou nenhum. | `fatos/governos.json` → `lula2-reducao-ipi-crise-2008` |
| M32 | comparar | `Resultado: … o desmatamento na Amazônia caiu de 27,7 mil km² em 2004 para cerca de 4,5 mil km² em 2012` (Fundo Amazônia, 2008) | Atribui ao fundo, criado em 2008, uma queda que ocorreu em grande parte antes dele. | Restringir o resultado a projetos e valores do fundo, ou explicitar que a queda antecede sua criação. | `fatos/governos.json` → `lula2-fundo-amazonia-2008` |
| M33 | comparar | `Críticas: Senadores governistas votaram contra o relatório; o desdobramento judicial das recomendações fica na trilha de casos jurídicos.` | O campo "Críticas" contém informação que não é crítica, além de nota interna ("trilha"). | Mover para o resumo e retirar "trilha". | `fatos/governos.json` → `bolsonaro-cpi-covid-2021` (idem "trilha de casos jurídicos" em `lula1-mensalao-2005`) |
| M34 | comparar × lula | comparar: `recebeu a adesão de 82 países` × perfil: `147 membros fundadores, entre eles 81 países` | Número diverge entre páginas para a mesma data. | Explicitar "81 países fundadores; 82 com a adesão da Argentina no mesmo dia". | `fatos/governos.json` → `lula3-g20-rio-2024`; `fatos/lula.json` → `lula-g20-alianca-fome-2024` |
| M35 | comparar × lula | MCMV: `1 milhão de unidades entre 2009 e 2010` × `de 2009 até o início de 2011`; Pé-de-Meia: `alcançou 6 milhões de estudantes desde 2024` × `4.071.517 estudantes em 2024 e 3.997.527 em 2025` | Períodos e totais apresentados de forma diferente. | Harmonizar o período e explicar o total acumulado. | `fatos/governos.json` → `lula2-minha-casa-minha-vida-2009`, `lula3-pe-de-meia-2024`; `fatos/lula.json` → `lula-minha-casa-minha-vida-2009`, `lula-pe-de-meia-2024` |
| M36 | comparar × justica | `O presidente do INSS foi demitido.` × `Alessandro Stefanutto (ex-presidente do INSS): afastado do cargo em abril de 2025.` | Termos diferentes para o mesmo fato. | Usar o termo da fonte (afastado e depois exonerado, com data). | `fatos/governos.json` → `lula3-fraude-inss-operacao-sem-desconto-2025` |
| M37 | comparar × lula | `O Congresso brasileiro promulgou o acordo em março` × `Lula assinou decreto validando o acordo no Brasil.` | Descrição institucional divergente (o Congresso aprova por decreto legislativo; a promulgação é feita por decreto presidencial). | Padronizar: "aprovado pelo Congresso (Decreto Legislativo n.º …) e promulgado pelo Decreto n.º …". | `fatos/governos.json` → `lula3-acordo-mercosul-ue-2026`; `fatos/lula.json` → `lula-acordo-mercosul-ue-2026` |
| M38 | posicoes (também comparar) | Lula/STF: evidência = `"Supremo não tem que se meter em tudo"` (a mesma de Drogas); Lula/Reforma política: texto cita a Lei 12.034/2009, mas a evidência principal é o plano | Evidência fraca ou desalinhada com o resumo. Em /comparar, "depois, que nunca foi favorável" aparece sem a fonte de 2026 (BM&C), que só está em /posicoes. | Escolher como evidência principal o ato que sustenta o resumo (por exemplo, as indicações ao STF; a Lei 12.034). | `src/data/posicoes/lula.json` (pautas STF, reforma política, autonomia do BC) |
| M39 | economia (também desenvolvimento) | `Contexto: Choques e crises nos mandatos comparados: Boom de commodities (2003–2011); …` / `Ressalva: A evolução do indicador em um mandato não mede, sozinha, o efeito…` (idêntico em ~40 blocos) | O parágrafo de leitura não segue o modelo de três frases (Fato comparativo, Contexto específico, Ressalva). Texto repetitivo. | Gerar uma frase "Fato" comparando as médias e um contexto específico do indicador. | `src/components/IndicatorBlock.astro` / `src/lib/indicador.ts` |
| M40 | economia (também desenvolvimento, metodologia) | `Pandemia de Covid-19 (2020–2023)` × skill e briefing: "pandemia 2020–2021"; Metodologia `recessão de 2015–2016` × legenda `recessão de 2014–16` | Períodos de choque inconsistentes. A pandemia até 2023 marca o 1º ano de Lula III como período de choque. | Alinhar com o briefing ou registrar a decisão em `docs/DECISOES.md` e usar o mesmo período nas três páginas. | `src/data/choques.json` → `pandemia-covid-19`; `src/pages/metodologia.astro:88` |
| M41 | desenvolvimento | `Consulta POST gravada em research/raw/series/cobertura_vacinal.post.txt` · `O endpoint OData (ValoresSerie) não respondeu em 15 min` · `reproduz por engano códigos CID de suicídio` | Notas internas de apuração e caminhos de arquivo no texto público. | Resumir o método e mover os detalhes técnicos para o repositório. | `src/data/series/cobertura_vacinal.json`, `homicidios.json`, `emissoes_gee.json` (campo de método) |
| M42 | desenvolvimento | IDEB: `Ressalva: … Ideb 2021 afetado pela pandemia…` (sem menção a defasagem) | A regra 5 pede citar a defasagem em IDEB, PRODES e mortalidade. | Acrescentar "resultado reflete trajetória escolar de anos anteriores". | `src/data/series/ideb_*.json` |
| M43 | planos-de-governo | `"Nossa meta é dobrar esse ritmo…"` · `"Para isso, vamos elevar a taxa de investimento"` · `"Tentaram enfraquecê-la; nós vamos fortalecê-la."` · `"Vamos retomar esse ritmo…"` | Trechos recortados sem antecedente ficam ininteligíveis. | Incluir o antecedente entre colchetes ("[a Lei das Estatais]") ou escolher outro trecho. | `src/data/planos/flavio.json`, `src/data/planos/lula.json` |
| M44 | planos-de-governo | `A seleção dos trechos busca o mesmo número de propostas por tema` × Economia 5×4, STF 4×2, Reforma 3×2, Infraestrutura 2×1, Energia 2×1 | A promessa da introdução não se cumpre. | Equalizar ou ajustar a frase ("até N por tema"). | `src/pages/planos-de-governo.astro` / `planos/*.json` |
| M45 | posicoes | `""ementa":"Altera os art. 21, … ","dataApresentacao":"2025-04-24T08:51""` · `""nome":"Poder Executivo","codTipo":30000,…""` | JSON cru exibido como citação. | Usar o texto da ementa e "Autor: Poder Executivo". | `src/data/posicoes/lula.json` (pauta Segurança) |
| M46 | posicoes | `""Now, don't meddle in the Brazilian elections, because…""` · `"Brazil has formally joined the case…"` | Citações em inglês sem tradução. | Acrescentar a tradução entre colchetes. | `src/data/posicoes/lula.json` (Política externa) |
| M47 | metodologia | `Fatos — Controvérsia 6 / 3` · `Fontes primárias citadas em fatos 144 / 69` | A justificativa ("trajetórias diferentes") não explica o dobro de controvérsias nem a diferença de primárias. O checklist exige registrar diferenças acima de 30%. | Registrar em `docs/DECISOES.md` e resumir na página. | `src/pages/metodologia.astro` |
| M48 | fontes | 68 fontes sem "publicado em" (por exemplo `Poder360 · Saiba quais são os problemas de saúde já enfrentados por Lula`); cabeçalho `Flávio Bolsonaro (181)` / `Lula (186)` × perfis `152 fontes distintas` / `166 fontes distintas` | O briefing pede data de publicação. As contagens divergem sem explicação. | Preencher as datas (ou "sem data na fonte") e explicar a base de cada contagem. | `src/lib/fontes.ts`; `src/components/CandidateHeader.astro` |
| M49 | linha-do-tempo | `01/02/1987 · Lula · Carreira · Eleito deputado federal constituinte por São Paulo em 1986` · `12/2002 · Lula · Realização · Reservas internacionais…` · prisão em "Carreira" e em "Justiça" | Data do evento diferente da do título; "realização" de Lula datada antes da posse; evento duplicado. | Usar a data da eleição (15/11/1986); datar as reservas a partir de 2003; remover a duplicata. | `fatos/lula.json` (item da Constituinte), `lula-reservas-internacionais-2002-2010`, `lula-prisao-2018` |

---

## 4. Itens BAIXA (28)

| # | Página | Trecho | Correção | Origem |
|---|---|---|---|---|
| B1 | flavio / lula | `Carreira· 1 de outubro de 2006` · `1 de fevereiro de 2019 a 31 de janeiro de 2027` · `1 de setembro de 2026` | "1º de …" | `src/lib/format.ts` → `dataExtenso` |
| B2 | flavio | `Anunciou em 5/12/2025 que foi escolhido…` · `oficializou a candidatura em 25/7/2026` | Data por extenso no texto | `fatos/flavio.json` (itens de Eleição 2026) |
| B3 | flavio | `Assumiu na Alerj em 2003` · `financiamento do BRB` · `relatórios do Coaf` | Sigla por extenso na 1ª ocorrência | `fatos/flavio.json`, `juridico/flavio.json` |
| B4 | flavio | `Fontes (1)` seguido de `Fontes` | Título duplicado no bloco de fontes (leitor de tela lê duas vezes) | `src/components/SourceFootnotes.astro` / `FactCard.astro` |
| B5 | lula | `Lula obteve 27% … com 54,3%` × `31,71% … 53,06%` × `No 1º turno, obteve 48,4%` | Mesma precisão (2 casas) | `fatos/lula.json` |
| B6 | lula / eleicao | `Federação Psol-Rede` × `Federação PSOL Rede` | Grafia única ("Federação PSOL REDE", conforme o TSE) | `fatos/lula.json` → `lula-registro-candidatura-2026`; `eleicao-2026.json` |
| B7 | lula | `10 de novembro de 2025 a 22 de novembro de 2025` | "10 a 22 de novembro de 2025" | `src/lib/format.ts` |
| B8 | lula | `Política semelhante vigorou nos governos petistas anteriores.` | "nos governos anteriores do PT" | `fatos/lula.json` → item da Lei 14.663 |
| B9 | comparar | `-2,03` · `-0,93` (cartões) × `−7,0 p.p.` (tabelas) | Sinal de menos tipográfico em todo o site | `src/lib/format.ts` → `numero` |
| B10 | comparar | `Resultado primário … 3,46 · 2,78 · -2,03 · -0,93` | Uma casa decimal, como os demais indicadores | `src/lib/indicador.ts` |
| B11 | comparar | `Leilão do 5G movimentou R$ 47 bilhões` × `R$ 46,79 bilhões` | Usar o mesmo valor (R$ 46,8 bilhões) | `fatos/governos.json` (item do 5G) |
| B12 | comparar | `Fontes: Agência Brasil · Agência Brasil · Agência Brasil · Agência Brasil · …` | Mostrar o título ou a data para distinguir as fontes | `src/components/GovernoCard.astro` |
| B13 | economia | `Lula I (2006–2006): 55,5` · `Lula II (2010–2010): 14,2` · `Bolsonaro (2019–2019): 560` | "Lula I (só 2006)" ou "(dez/2006)" | `src/lib/indicador.ts` |
| B14 | economia | Navegação `Investimento estrangeiro` / `Renda do trabalho` × títulos `Investimento direto no país (IDP)` / `Rendimento médio real…` | Mesmo nome na navegação e no título | `src/pages/economia.astro` |
| B15 | desenvolvimento | `Lula I (2005–2005): 3,8` · `Lula III (2023–2023; mandato em curso): 0,786` | Idem B13 | `src/lib/indicador.ts` |
| B16 | desenvolvimento | `os mais recentes disponíveis em 2026-10-07` · `snapshot 2026-10-06` | Datas no formato dd/mm/aaaa | `src/data/series/*.json` |
| B17 | desenvolvimento | `milhões de t CO2e` | "CO₂e" | `src/data/series/emissoes_gee.json` |
| B18 | justica | `Linha do tempo (1 eventos)` | Plural condicional ("1 evento") | `src/components/CaseCard.astro` |
| B19 | justica (também index, perfis) | Ordem Flávio: home/perfil `Rachadinha · Dark Horse · CPI` × /justica `Rachadinha · CPI · Dark Horse`; Lula: home `Triplex…` × /justica `Portugal Telecom…` | Ordem única (por exemplo, data do status) | `src/pages/index.astro`, `justica.astro`, `CandidatePage.astro` |
| B20 | justica | `CPI da Covid` × `CPI da Pandemia` | Nome único ("CPI da Pandemia [Covid-19]") | `juridico/flavio.json`, `fatos/governos.json` |
| B21 | index | `Desmatamento Amazônia` · `Homicídios — homicídios por 100 mil habitantes` | "Desmatamento na Amazônia"; "por 100 mil habitantes" | `src/pages/index.astro` / `comparar.astro` |
| B22 | eleicao-2026 | `AVANTE` · `MISSÃO` · `DEMOCRATA` × `PSD` · `Missão` (perfil) | Grafia única das siglas | `src/data/eleicao-2026.json` |
| B23 | eleicao-2026 | `5 de janeiro de 2027 Início do mandato presidencial (posse), em 5 de janeiro, regra…` | Retirar a repetição "em 5 de janeiro" | `src/data/eleicao-2026.json` |
| B24 | eleicao-2026 | Fontes `[2]`, `[5]`, `[6]`, `[11]`, `[16]` listadas sem chamada no texto; `Comparecimento: 125.275.835` sem unidade | Remover as fontes não citadas ou citá-las; "eleitores" e % | `src/pages/eleicao-2026.astro` |
| B25 | fontes | `Planalto (gov.br)` · `Planalto` · `Presidência da República (Planalto)` · `Planalto (Presidência da República)` | Um único nome de veículo | `src/lib/fontes.ts` / campo `veiculo` nos JSON |
| B26 | posicoes | `(Planalto (Presidência da República))` | Parênteses aninhados | `src/pages/posicoes.astro` |
| B27 | metodologia | `Lula III: 2023–2026` × no resto do site `2023–` / `(mandato em curso)` | Padronizar | `src/pages/metodologia.astro` |
| B28 | sobre | `Responsável: {{PREENCHER — nome completo do mantenedor}}.` | Placeholder previsto no briefing; preencher antes do lançamento | `src/lib/site.ts` / `sobre.astro` |

---

## 5. Verificação de simetria global

### Home
- **Ordem e espaço:** os cartões são idênticos, com Flávio primeiro (ordem alfabética do nome de urna, documentada na Metodologia). Não há assimetria de layout.
- **Rótulos:** o mesmo texto ("fatos verificados", "casos na Justiça…", "pautas…") para os dois. OK.
- **Assimetrias:**
  1. A seleção de indicadores favorece Lula III: entra o PIB, mas não a dívida nem o primário (A2).
  2. Os status de Justiça estão sem data dos dois lados (A1). O problema é simétrico, mas mais grave para Lula porque um status de 2017 aparece como atual (A8).
  3. A contagem de casos usa bases diferentes da dos perfis (M1).

### Perfis
- **Estrutura:** as seções têm os mesmos sete blocos, com nomes diferentes no segundo ("Atuação parlamentar" × "Realizações"). A diferença se justifica pela trajetória, mas leva a conteúdos diferentes: relatorias de Flávio contra atos e resultados de governo de Lula, incluindo um resultado do governo Dilma (M12).
- **Controvérsias:** Flávio 6 × Lula 3. Do lado de Flávio, o rótulo cobre itens sem controvérsia documentada (A5) e uma apuração da PF (A4). Do lado de Lula, só episódios de política externa com reação diplomática documentada. Falas equivalentes sobre os EUA e Trump recebem "Controvérsia" para Flávio e "Posição" para Lula.
- **Verbos e tom:** a mesma lei (Dosimetria) é descrita de forma diferente, com "atos golpistas" na voz do site no perfil de Lula (A7). "Recuou" aparece para Flávio (M6). Não há verbo equivalente de juízo no perfil de Lula.
- **Eventos judiciais na Trajetória:** só no perfil de Lula, como "Carreira" (M17).
- **Eleição 2026:** a situação do registro e os bens declarados aparecem só para Lula (M14).
- **Fontes:** a Agência Brasil é "primária" nos itens de Lula e "secundária" nos de Flávio (M15). Os resultados eleitorais de Lula (1994/1998) vêm da Folhapress; os de Flávio, do TSE (M19).

### /justica
- **Ordem:** Flávio e depois Lula. Mesma estrutura de cartão (status, órgãos, imputações, resumo, situação, valores, versões, linha do tempo e fontes).
- **Verbos de status:** a taxonomia é aplicada de forma consistente ("tornou-se réu", "foi denunciado", "absolveu", "trancou"). A falha comum é "Arquivado" cobrindo denúncia rejeitada e ação trancada sem explicação no glossário (M20).
- **Assimetrias de título nos casos de contexto:** do lado Flávio, os títulos afirmam condutas como fato (A10, A11, A12) e usam "trama golpista" (M22). Do lado Lula, os títulos são descritivos ("Mensalão (Ação Penal 470)", "Petrolão / Operação Lava Jato"). O qualificador "suposta" aparece só no caso de Carlos (M23).
- **Escopo:** o "Governo" de Flávio é o governo do pai, que ele não chefiou nem integrou como ministro. Somado ao escopo "Família", isso eleva o contexto de Flávio a 12 casos contra 5 de Lula. Recomenda-se explicar na página o critério que justifica tratar o governo Jair Bolsonaro como "governo" no perfil de Flávio, já que a Metodologia fala em "gestão que chefiou ou integrou".
- **Somatórias:** o critério do que entra no "valor alegado" pessoal varia (A13). O valor bloqueado no caso INSS entra só no escopo Governo de Lula (M26).
- **Versão da defesa:** ausente em casos dos dois lados (M30). A lacuna é simétrica.

### /comparar
- **Ordem:** nos números, ordem cronológica (Lula I, Lula II, Bolsonaro, Lula III). Nos atos e posições, Bolsonaro/Flávio primeiro. Consistente com a Metodologia.
- **Volume:** a Metodologia informa Bolsonaro 29 × Lula III 31 itens, o que está equilibrado por mandato.
- **Enquadramento:**
  - Os itens do governo Bolsonaro trazem a crítica no título (A16).
  - A pandemia aparece como contagem de mortes, sem ações do governo (A17).
  - No desmatamento, troca-se a fonte e a metodologia (A18).
  - Do lado Lula, há resultados com causalidade sugerida a favor (IPI → PIB 7,5%, M31; Fundo Amazônia → queda de 2004–2012, M32).
  - As duas direções de viés coexistem. Ambas devem ser corrigidas pela regra "resultado medido do próprio ato; contexto como contexto".
- **Fontes dos números:** ausentes por indicador (A14).
- **Posições:** os resumos são simétricos em estrutura (ato ou voto mais plano). As evidências de Lula em "STF e instituições" e "Reforma política" são mais fracas e menos alinhadas que as de Flávio (M38).

---

## 6. Observações finais
- O texto revisado é o de `dist/` de 07/10/2026, 06:14. Depois de corrigir `src/data`, rodar `npm run build` e repetir a extração antes de encerrar o critério "zero itens alta" (briefing §9.3).
- Nenhum arquivo do projeto foi alterado além deste relatório. Não houve commit.
