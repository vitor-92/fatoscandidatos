# T2 — Flávio Bolsonaro: trajetória e realizações (notas de pesquisa)

Data da pesquisa: 2026-10-07. Saída: `src/data/fatos/flavio.json` (78 fatos).

| Categoria | Nº |
|---|---|
| biografia | 9 |
| carreira | 14 |
| realizacao | 7 |
| posicao | 38 (24 votos nominais + 10 declarações + 4 proposições de autoria/coautoria) |
| controversia | 5 |
| eleicao_2026 | 5 |

## Método
- Código do senador no Senado: **5894** (`/senador/lista/atual.json`).
- Endpoints usados (todos abertos via curl nesta sessão; cópias em scratchpad):
  - `/dadosabertos/senador/5894.json`, `/mandatos.json`, `/filiacoes.json`, `/cargos.json`, `/liderancas.json`, `/comissoes.json`, `/autorias.json`, `/relatorias.json`, `/votacoes.json`, `/discursos.json`.
  - `/dadosabertos/processo/{id}`: situação, `normaGerada` (lei gerada) e `deliberacao` de cada matéria de autoria e de relatoria.
  - `/dadosabertos/votacao?codigoMateria={codigo}`: lista nominal por votação (o parâmetro `codigoSessaoVotacao` é ignorado pela API; filtrar por `codigoMateria`).
  - Pronunciamentos: `www25.senado.leg.br/web/atividade/pronunciamentos/-/p/texto/{codigo}`.
- Os endpoints `/senador/{cod}/votacoes`, `/autorias` e `/liderancas` aparecem como "descontinuados" nos metadados (desativação prevista para 2026-02-01), mas responderam em 2026-10-07.
- Votos: cada fato de voto tem 2 fontes primárias: (1) o registro literal do senador na lista nominal (`votacao?codigoMateria=`), (2) o trecho literal `DescricaoVotacao…SiglaDescricaoVoto` de `/senador/5894/votacoes.json`, que identifica qual votação da matéria. O placar no resumo é a contagem de registros "Sim"/"Não" da lista nominal (o presidente da sessão não vota).
- Votações do TSE (2002–2018): arquivos oficiais `votacao_candidato_munzona_{ano}.zip` (cdn.tse.jus.br), extraído só o CSV do RJ por leitura HTTP por intervalo. Totais = soma por município/zona calculada nesta pesquisa (o `trecho` é uma linha literal do arquivo; o total está declarado como cálculo em `detalhes`). Atenção: o arquivo de 2016 contém também Carlos Nantes Bolsonaro (vereador); foi filtrado.
- Todos os `trecho` foram conferidos automaticamente contra as cópias salvas (substring literal), exceto um da Gazeta do Povo (conferido via WebFetch).

## Decisões
- Votação de 2002: o TSE soma **31.293** votos; uma reportagem (encontrada via busca, não usada) citava 22.860. Prevalece o TSE.
- Senado Notícias (4/10/2026) diz que Flávio se reelegeu "quatro vezes seguidas" na Alerj; o TSE mostra 1 eleição (2002) + 3 reeleições (2006, 2010, 2014). Usado só o trecho sobre início em 2003 e saída em 2019.
- Filiação 2019–2021: o cadastro do Senado registra "Sem Partido" de 20/11/2019 a 30/05/2021; o Poder360 informa filiação ao Republicanos de março/2020 a 26/05/2021. Fato marcado `contestado: true` (divergência de registro).
- O pedido "PP" do enunciado foi confirmado como **PPB** (2002) → **PP** (2006–2014), via TSE. PSC (2016) e PSL (2018) também via TSE. Não houve filiação ao "Republicanos" antes de 2020.
- PL 2.903/2023 (marco temporal, lei): o registro do senador é **"AP – Atividade parlamentar"** (não votou). Em 2025 votou Sim na PEC 48/2023 (marco temporal constitucional).
- Títulos/resumos de votos seguem a ementa oficial; apelidos ("PEC da Transição", "PL das Fake News") evitados, salvo "PL da Dosimetria", nome usado pela própria Agência Senado.
- Relatoria do PL 1.482/2019 (virou Lei 15.517/2026) **não** incluída: o senador foi "substituído por ad hoc" na CSP.
- PL 3.190/2023 (virou Lei 15.364/2026, microcrédito) não incluído: Flávio é o 31º de 34 coautores; autor principal Esperidião Amin.
- PL 4.809/2024 (pacote anticrimes violentos) é de autoria da CSP (não do senador): entrou só como declaração dele.
- Caso Vorcaro/"Dark Horse": registrado só o pedido de patrocínio que o senador admitiu e a versão dele; relatórios da PF e decisões do STF são da trilha T4.
- Homenagens a Adriano da Nóbrega: mérito judicial (rachadinha, gabinete na Alerj) fica na T4.

## Itens com fonte única secundária (decisão do agente principal)
- `flavio-homenagens-adriano-da-nobrega-alerj`: texto único de origem Estadão (republicado por Exame e Jornal do Brasil — não são independentes). Não foi encontrada fonte primária da Alerj (moção 2003 / resolução da Medalha Tiradentes 2005).
- `flavio-preco-candidatura-2025-12`: só Al Jazeera (veículo internacional de referência). A data 7/12/2025 foi inferida de "on Sunday" numa matéria de 10/12/2025.
- `flavio-declaracao-tarifaco-anistia-2025-07`: duas republicações do Estadão Conteúdo (DGABC e Folha de Pernambuco) — mesma origem.
- `flavio-declaracao-paulo-guedes-2026-03`, `flavio-declaracao-tarifa-2026-carta-rubio`: só CNN Brasil.
- `flavio-registro-candidatura-tse-2026`, `flavio-filiacao-missao-incidente-2026`: Gazeta do Povo + Terra + Agência Senado (vice); TSE inacessível.
- `flavio-convencao-pl-2026`: só Agência Brasil (agência pública).

## Fontes consultadas e descartadas
- tse.jus.br (notícias) e divulgacandcontas.tse.jus.br: HTTP 403 ("Access Denied") para acesso automatizado. Resultado do 1º turno e registro de candidatura vieram de Agência Brasil, Agência Senado, CartaCapital, Gazeta do Povo e Terra.
- Totais do 1º turno divergem por momento da apuração: Agência Senado 56.098.457 (99,97% urnas, 47,04%), Agência Brasil 56.103.033 (99,99%, 47,03%), CartaCapital 56.104.503 (apuração encerrada, 47,03%). Resumo usa 47,03% e "cerca de 56,1 milhões".
- Wikipédia, revistaplaneta, nsctotal, investidor10, buscabiografias, Brasil 247, Brasil de Fato, Revista Fórum, PT.org.br, O Cafezinho, Vermelho: usados só para localizar fatos; não citados (não são referência ou são partidários).
- Exame (2019) veio comprimido (gzip) no primeiro curl; refeito com `--compressed`.

## Lacunas
- Leis estaduais de autoria de Flávio na Alerj (2003–2019): não pesquisadas a fundo; nenhuma fonte primária da Alerj aberta.
- Moção de 2003 e resolução da Medalha Tiradentes (2005) no site da Alerj: não localizadas.
- Página do TSE com registro (número 22, CNPJ, bens) e resultado oficial do 1º turno: bloqueadas (403).
- PL 1.087/2025 (isenção do IR até R$ 5 mil): não há votação nominal na lista do senador; resultado da votação no Senado não verificado (orçamento de buscas esgotado). Registrada só a declaração dele no Plenário.
- Saidinha: além do voto e da relatoria, não verificado o voto na derrubada do veto à Lei 14.843/2024 (sessão do Congresso).
- Candidatura à Presidência do Senado: nenhuma encontrada nos dados do Senado (cargos só de 3º secretário da Mesa).
- PL do aborto (PL 1.904/2024): não houve votação nominal no Senado na lista do senador.
- Votações em sessões do Congresso (vetos), como o Veto 3/2026 (dosimetria): o endpoint de votações do senador cobre apenas o Plenário do Senado; registrada só a orientação de bancada (discurso).
- Atuação após 8/1/2023 além da CPMI (suplente) e da PEC 70/2023: não aprofundada.
- Viagens aos EUA em 2025: só declarações sobre o tarifaço; a viagem de 2026 (Casa Branca) e a audiência do USTR estão registradas.
- Limite de buscas web (200 por turno, compartilhado) atingido no fim da pesquisa; itens acima ficaram pendentes por isso.
