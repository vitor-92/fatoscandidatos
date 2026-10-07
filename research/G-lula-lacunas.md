# G — Lacunas do lado Lula (2ª rodada)

Data: 2026-10-07. Arquivos editados: `src/data/fatos/lula.json` (61 → 73 fatos), `src/data/juridico/lula.json` (20 casos, 6 revisados), `src/data/posicoes/lula.json` (20 pautas, 5 revisadas). `npm run validate:data`: 0 erros, 0 avisos.

## Método e limitação desta rodada
- **A cota de WebSearch da sessão estava esgotada** desde a primeira chamada. Nenhuma busca web foi feita. As fontes foram localizadas por navegação: referências de verbetes da Wikipédia (pt/en), usadas só para achar a fonte original; páginas de tags e matérias relacionadas de veículos; APIs e arquivos oficiais (Câmara, TSE, Planalto).
- Toda URL gravada foi baixada nesta sessão (curl) e o `trecho` foi conferido por script contra o texto da página (normalizado). Exceções conferidas à mão: o ZIP do TSE de 1989 (a linha foi conferida no TXT extraído) e o Diário do Nordeste (a página tem uma tag HTML entre "aborto" e a vírgula; o texto é o mesmo).
- O site do STF (portal.stf.jus.br) respondeu 403 ao curl.

## Jurídico — o que mudou
- **INSS / Operação Sem Desconto** (pedido do agente principal): saiu de `valores[]` o `alegado` de R$ 6,3 bi, que cobre 2019–2024 e, portanto, dois governos. Entraram dois `alegado` só do período Lula III: R$ 1,2 bi (2023) e R$ 2,8 bi (2024). Os dois vêm da série anual de descontos associativos apresentada pelo ministro da CGU (Agência Brasil, 23/04/2025). A descrição diz que a série é do **total** de descontos associativos e que a CGU afirma que nem todo o valor é ilegal. A soma da série de 2019 a 2024 (R$ 6,36 bi) bate com os R$ 6,3 bi citados pela PF. O `bloqueado` de R$ 1 bi ficou. O resumo agora diz que os R$ 6,3 bi abrangem os governos Bolsonaro e Lula III. **Ressalva para o agente principal:** a série é do total de descontos, não do valor fraudado. Se preferir, remova os dois itens e deixe só o texto.
- **Mensalão (AP 470)**: há agora fonte explícita. O g1 (15/08/2012) diz: "A Procuradoria-Geral da República informou desde o princípio do caso que não incluiu Lula na denúncia porque não encontrou evidência do envolvimento dele". Diz também que o STF negou pedidos para incluí-lo como réu em 2008, 2010 e 2012. Somam-se a BBC (2007: "Lula has not been personally implicated"; 2013: "Lula was not implicated in the case"). O resumo e o `status_motivo` foram reescritos com atribuição.
- **Obstrução (Cerveró)**: denúncia do MPF-DF em 21/07/2016 (Estadão). Recebimento da denúncia (Lula réu) em 29/07/2016 (Folha: "Essa é a primeira denúncia recebida pela Justiça contra o ex-presidente Lula").
- **Invasão do triplex**: o trecho da fonte 1 (Conjur, 01/09/2020) apontava para o parágrafo errado, sobre Angola. Foi trocado pelo trecho da nota da defesa que trata do caso ("denúncia sumariamente rejeitada"). Continua sendo um só veículo (Conjur).
- **Portugal Telecom**: o resumo agora registra a divergência de moeda. A Agência Brasil fala em R$ 7 milhões e o JB, em US$ 7 milhões.

## Fatos — o que mudou
- Resultados medidos: **ProUni** (1,49 milhão de alunos em 10 anos, dados do MEC via ABMES, 2014: fonte única, associação do setor); **MCMV** (1 milhão de unidades contratadas, R$ 51,31 bi, Caixa via Agência Estado, fev/2011); **PAC** (82% das ações previstas para 2010 concluídas, R$ 444 bi, segundo a coordenadora Miriam Belchior, DOL, dez/2010: fonte única, e a afirmação é do governo); **Luz para Todos** (só a linha de base do MME: 2 milhões de domicílios sem energia no Censo 2000; nenhum número de ligações).
- Novos: `lula-fies-mudancas-2010` (Lei 12.202/2010, Planalto), `lula-brics-presidencia-2025` (CNN Brasil + The Guardian) e `lula-acordo-mercosul-ue-2026` (assinado em 17/01/2026, aplicação provisória em 01/05/2026; The Hill/AP + Politico Europe).
- **1º turno de 2026**: total oficial de 53.879.538 votos (45,16%), com 100% das seções, tirado do arquivo do TSE `br-c0001-e006257-u.json` (mesma fonte usada no lado Flávio). O número da Agência Brasil (53.870.724, 99,99% das urnas) está registrado como parcial.
- **2º turno de 1989**: soma das linhas por UF do arquivo oficial do TSE (`votacao_candidato_uf_1989.zip`, Dados Abertos). Lula teve 31.075.803 votos (46,97%) e Collor, 35.090.206 (53,03%). O número é **calculado** (soma); está explicado em `detalhes`. O trecho é a linha de SP do 2º turno.
- **Posições** (categoria `posicao`): passaram de 6 para 15. Novas: Venezuela/ataque dos EUA (g1, 03/01/2026), interferência dos EUA na eleição (Al Jazeera, 17/06/2026), Gaza 2025 (BBC Brasil, 03/06/2025), China (Estadão, 14/04/2023), veto à Dosimetria (g1, 08/01/2026 + CNN, 08/05/2026), drogas/STF (CNN, 2024), aborto (Diário do Nordeste, 2024), autonomia do BC (Poder360, 2023) e PEC 18/2025 da Segurança Pública (Dados Abertos da Câmara; autor: Poder Executivo).
- **Decisão**: a fala de Lula à Al Jazeera foi publicada em inglês. O resumo parafraseia em português e cita o original em inglês. Não pus entre aspas uma tradução minha.

## Posições (posicoes/lula.json)
- `trabalho-clt`: o PLP 12/2024 passou de `ato_de_governo` para `proposicao` (autoria do Executivo).
- `anistia-8-de-janeiro`: o veto (CNN) passou de `declaracao` para `ato_de_governo`. Entraram g1 (veto) e CNN (derrubada do veto e promulgação em 08/05/2026).
- `reforma-politica-voto`: entrou a Lei 12.034/2009 (`ato_de_governo`), sancionada por Lula, cujo art. 5º criava o voto impresso a partir de 2014 ("Vide ADIN 4543"). O texto não afirma o desfecho da ADI, que não foi conferido.
- `seguranca-armas`: entrou a PEC 18/2025 (`proposicao`, Câmara).
- `politica-externa`: entraram Venezuela 2026, Gaza 2025, adesão do Brasil ao caso da CIJ contra Israel (set/2025, `ato_de_governo`, Al Jazeera), EUA 2026 e China 2023.

## Itens com fonte única secundária
- ProUni (ABMES), PAC (DOL), MCMV 2009 (Agência Estado via Gazeta do Povo), BRICS (cada uma das duas fontes sustenta uma parte), Venezuela 2026 (g1), EUA 2026 (Al Jazeera), Gaza 2025 (BBC Brasil), China (Estadão), drogas (CNN), aborto (Diário do Nordeste), BC (Poder360), invasão do triplex e palestras (Conjur).

## Lacunas que restam
- **Portugal Telecom/Valério**: destino após o desarquivamento (jun/2017) não localizado. Indício indireto, não gravado: o levantamento do Conjur de 21/06/2021, que lista 15 procedimentos contra Lula com base na defesa, não inclui o caso. Status `investigado` (2017) mantido; **prioridade de revisão humana**.
- **Mensalão**: valores do esquema segundo STF/PGR não localizados. O PDF da denúncia (Inq 2245) citado pela Wikipédia está fora do ar (veja.abril.com.br, 404).
- **Juscelino Filho**: recebimento ou rejeição da denúncia não localizados. A página de tag da CNN não tem matéria posterior a abril de 2025.
- **Vaccari / Toffoli (2025)**: não confirmado em veículo de referência. A página de tag da CNN só tem a anulação de Fachin (2023).
- **Palestras e invasão do triplex**: sem segunda fonte independente.
- `status_atualizado_em`: nenhum caso pessoal teve status confirmado por fonte de 2025–2026 nesta rodada. Datas mantidas.
- Resultados sem número: Luz para Todos (ligações e pessoas atendidas), MCMV após 2023, Novo PAC (execução), Fies (contratos). As páginas do gov.br estão fora do ar no período eleitoral, e não houve busca.
- Posições sem declaração 2025–2026: regulação das redes/big techs (só o ECA Digital e o plano), segurança pública (só a PEC, sem fala), Banco Central (a fala da BM&C News continua com data a confirmar).
- **Simetria**: na categoria `posicao` de `fatos/`, Flávio tem 40 fatos (71 fontes primárias) e Lula, 15 (3 primárias). A diferença vem do método: votos nominais no Senado contra declarações em imprensa. Os atos de governo de Lula estão em `realizacao` e em `posicoes/`. Cabe registro em `docs/DECISOES.md`.
