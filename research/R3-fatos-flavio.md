# R3 — fatos-flavio (rodada 3, 2026-10-07)

Arquivos alterados: `src/data/fatos/flavio.json` (84 → 95 itens) e `src/data/posicoes/flavio.json` (20 pautas; 12 evidências novas em 9 pautas).
`npm run validate:data`: 0 erros. Os 7 avisos restantes são de `fatos/governos.json`, fora deste escopo.
Todo `trecho` novo foi extraído por script da cópia salva da página aberta nesta sessão (substring exata, ≤ 300 caracteres). As cópias e os scripts estão no scratchpad (`fatos-flavio/`).

## 1. Itens "Fonte única" (6 → 0)
| id | antes | reforço | situação |
|---|---|---|---|
| `flavio-convencao-pl-2026` | Agência Brasil | CNN Brasil (25/07) e O Tempo (25/07: convenção no Pacaembu) | resolvido. O resumo passou a dizer "com a presença de" Milei, como na CNN. |
| `flavio-filiacao-missao-incidente-2026` | Gazeta do Povo | Correio Braziliense (13/08: vínculo registrado em 12/08) e CNN Brasil (13/08: o TSE diz que não houve hackeamento e que a mudança partiu de credenciais do Missão; Nunes Marques restabeleceu a filiação) | resolvido. A nota oficial do TSE não foi aberta: tse.jus.br bloqueia acesso automatizado, como já constava em LACUNAS. |
| `flavio-declaracao-fim-reeleicao-stf-2026-10` | Agência Brasil | PlatôBR (04/10: compromisso de um só mandato e indicação de "ao menos quatro ministros") | resolvido |
| `flavio-declaracao-paulo-guedes-2026-03` | CNN Brasil (24/03) | Jovem Pan (16/12/2025, entrevista à Revista Oeste) e IstoÉ Dinheiro/Estadão Conteúdo (06/01/2026, entrevista a Paulo Figueiredo) | resolvido. Agora são declarações repetidas em três datas; `data_inicio` passou a 2025-12-16. |
| `flavio-declaracao-tarifa-2026-carta-rubio` | CNN Brasil | Poder360 (02/06, com a íntegra da carta), Gazeta do Povo (02/06) e Poder360 (26/06, resposta de Rubio de 23/06) | resolvido. A carta é de **2 de junho** (`data_inicio` corrigida; antes era 03/06, data da reportagem da CNN). Novo título: "Em carta a Marco Rubio, pediu que EUA não taxassem o Brasil". **Fonte única parcial:** a frase "Essa taxa, essa tarifa, é do Lula" (03/06) só aparece na CNN, e o resumo a atribui à CNN. |
| `flavio-preco-candidatura-2025-12` | Al Jazeera | SBT News (07/12/2025, com a fala literal "eu tenho um preço") | resolvido. A data de 7/12 agora vem direto do SBT, e o `detalhes` com a inferência de data foi removido. **Fonte única parcial:** a retratação ("Bolsonaro livre e nas urnas") segue só na Al Jazeera, atribuída no resumo. |

Varredura completa: nenhum item de `fatos/flavio.json` fica abaixo do limiar (sem fonte primária e com menos de dois veículos).

## 2. Lacunas de conteúdo — Alerj (2003–2019)
Fonte primária principal: a base Lotus Notes da Alerj (`alerjln1.alerj.rj.gov.br`). Pontos práticos:
- A visão por autor `contlei.nsf/flaviobolsonaroint?OpenForm&ExpandView` lista 13 leis em que Flávio aparece como autor único. Leis em coautoria, como a 7.454/2016, não entram nessa visão.
- O servidor recusa `SearchView`, `OpenView` e parâmetros `Count=` (resposta vazia). Só `OpenDocument` e `OpenForm&ExpandView` funcionam.
- As datas da Alerj vêm no formato mês/dia.

Itens novos:
- `flavio-alerj-presidencias-comissoes` (carreira). Fontes:
  - perfil oficial da Alerj (presidências de comissões em 2003–2007 e 2007–2011);
  - ata da Comissão de Defesa Civil de 08/12/2014;
  - Folha de S.Paulo via Acessa.com/Folhapress (30/05/2026): "51 de 208" propostas viraram lei; presidiu o colegiado que investigou Chiquinho da Mangueira.
- `flavio-alerj-lei-4359-2004-matricula-filhos-policiais` (realização, educação): Alerj.
- `flavio-alerj-lei-4916-2006-esterilizacao-gratuita` (realização, saúde): Alerj.
- `flavio-alerj-lei-4941-2006-isencao-cnh-policiais` (realização, segurança): Alerj. Foi promulgada pelo presidente da Alerj e **declarada inconstitucional pelo TJ-RJ em 26/11/2007** (Representação 15/2007), o que está no título e no resumo. A Folha cita essa lei entre as aprovadas, sem mencionar a derrubada.
- `flavio-alerj-lei-7454-2016-jornada-servidor-pcd` (realização, trabalho): Alerj. Coautoria de Bernardo Rossi; está em vigor, mas foi submetida a representação de inconstitucionalidade (RI 0052217-20.2020.8.19.0000).
- `flavio-alerj-pl-2974-2014-escola-sem-partido` (posição, educação): Alerj. Inclui o texto e a tramitação: CCJ pela constitucionalidade com emendas, Educação contrária, arquivamentos.
- `flavio-alerj-voto-privatizacao-cedae-2017` (posição, economia): g1 e Jornal do Brasil, ambos com a lista nominal (41 a 28; Flávio votou contra). O registro nominal da Alerj não foi localizado.
- `flavio-alerj-discurso-milicias-2007` (controvérsia, segurança). Fontes:
  - discurso taquigrafado na Alerj (sessão de 07/02/2007);
  - Terra (16/03/2007): voto contra a instalação da CPI das Milícias e crítica do Tortura Nunca Mais à sua indicação para a Comissão de Direitos Humanos.

  Está classificado como controvérsia porque há contestação pública documentada (regra 8).

Outras leis de autoria única encontradas na visão da Alerj e não incluídas, por relevância menor:
- 4250/2003 (certidão negativa de crédito);
- 4917/2006 (câmeras em pedágios);
- 4936/2006 (prazo de cobrança de contas);
- 5019/2007;
- 5022/2007 (contracheque por via postal);
- 5124/2007 (benefícios a inativos da PM/CBM);
- 7693/2017 ("Encontre seu Amigo", animais);
- 7877/2018 (recifes artificiais);
- 8371/2019 (CRLV por via postal).

Também não incluída: 5315/2008 (Conselho de Economia Solidária), em coautoria com 14 deputados.

## 2b. 2026 (pautas do 2º turno)
- `flavio-voto-pl-896-2023-misoginia` (posição, costumes): votou Sim em 24/03/2026 (67 Sim, nenhum Não). Fontes: dados abertos do Senado (votação e processo).
- `flavio-declaracao-escala-6x1-2026-10` (posição, trabalho): em 06/10, chamou de "oportunista" o debate e propôs que o trabalhador escolha a carga horária, sem dizer como votaria. Fontes: Gazeta do Povo e ND Mais.
- `flavio-declaracao-maioria-mudar-constituicao-2026-10` (posição, instituições): em 06/10, em Goiânia, disse que usará maioria no Congresso para "mudar a Constituição". Fontes: Jornal de Brasília e Brasil de Fato. As citações literais diferem um pouco entre os dois veículos; cada trecho reproduz o seu veículo.
- Votos de 2026 descartados:
  - indicações (Messias ao STF, TCU, embaixadas) tiveram votação secreta, sem voto individual;
  - PLPs tributários e setoriais de baixa relevância para o 2º turno;
  - na PEC 14/2021 (agentes de saúde), o voto de Flávio aparece com a sigla "AP", sem voto registrado.

## 3. Posições (`posicoes/flavio.json`)
Evidências acrescentadas, todas antes das evidências de plano de governo:
- `trabalho-clt`: declarações de 30/08 (Terra, entrevista à Record) e de 06/10 (Gazeta do Povo) sobre a escala 6x1. Antes, a pauta tinha só um voto e o plano.
- `politica-externa`: carta a Rubio (Poder360). Antes, a pauta tinha uma única declaração e o plano.
- `reforma-politica-voto`: declaração de 04/10 (PlatôBR) sobre cumprir um só mandato. Antes, a pauta tinha só a proposição e o plano.
- `stf-instituicoes`: declarações de 04/10 (PlatôBR, quatro ministros) e de 06/10 (Jornal de Brasília, "mudar a Constituição").
- `aborto`: declaração de 30/08 (Terra/Record), segunda fonte para "ministros contra o aborto".
- `estatais-privatizacoes`: voto contra a privatização da Cedae na Alerj (g1, voto).
- `educacao`: PL Escola sem Partido (Alerj, proposição).
- `lgbtqia-costumes`: voto no PL 896/2023 (Senado, voto).
- `economia-regra-fiscal`: declarações sobre continuidade de Guedes (CNN e Jovem Pan).

Os resumos dessas pautas foram reescritos com até 50 palavras. Observação: `anistia-8-de-janeiro` já tinha 59 palavras antes desta rodada; não foi alterada.

## Fontes consultadas e descartadas
- Tecnoblog (Lei 5.784/2010, multa por trote): é a única fonte que atribui a lei a Flávio, e o documento não foi localizado na Alerj. A lei não aparece na visão de autoria única. Não foi incluída.
- Wikipédia: usada só para localizar URLs da Alerj (discurso de 2007, voto da Cedae).
- Brasil de Fato (14/08, Missão): aberta, mas não usada; CNN e Correio bastaram.
- Revista Fórum, Brasil 247 e ICL: não usados (preferência por veículos de referência).
- Discurso da CPI das Milícias (2008, `taqalerj2006`): não aberto, por limitação de requisições à Alerj. Pode reforçar o item de 2007.

## Lacunas restantes
- Lista completa das 51 leis aprovadas (número da Folha): a visão da Alerj só mostra 13 leis de autoria única. Faltam as coautorias.
- Lei 5.784/2010 (trote): falta fonte primária.
- Nota oficial do TSE sobre o caso Missão: tse.jus.br inacessível por automação.
- Votação nominal da Cedae no registro oficial da Alerj: não localizada.
- Frase "a tarifa é do Lula" (CNN) e retratação do "preço" (Al Jazeera): continuam com um só veículo cada, dentro de itens que já passam do limiar.
