# R3 — justica-lula (rodada 3, 2026-10-07)

Arquivo editado: `src/data/juridico/lula.json`, que passou de 20 para 36 casos: 29 pessoais, 4 de governo e 3 de família e entorno. `npm run validate:data` terminou com 0 erros; os avisos restantes são de `fatos/governos.json`, fora do escopo.

## Método
- WebSearch (extended/standard) e abertura de cada página por `curl --compressed` ou Chrome headless. O STF e o TSE exigem Chrome com `--virtual-time-budget`, por causa do desafio AWS WAF.
- Um script (`scratchpad/justica-lula/apply.js`) conferiu cada `trecho` novo contra o texto da página baixada nesta sessão: substring normalizada, sem acento, com aspas unificadas e espaços colapsados. Também conferiu o limite de 300 caracteres. Resultado: 0 falhas.
- Para conferir a completude, usei duas listas, só para localizar casos: a do Consultor Jurídico (21/06/2021, com base na defesa, 15 procedimentos) e a do site do PT (12/08/2022, 26 "vitórias"). Nenhum caso entrou com base só nelas.

## Casos adicionados (escopo pessoal, critério CRITERIO-CASOS-PESSOAIS.md)
| id | status | fontes |
|---|---|---|
| lula-improbidade-cartas-inss-2004 | arquivado (2017-09-14), extinção sem mérito | Correio Braziliense 2011, Conjur 2017 |
| lula-obstrucao-nomeacao-casa-civil | prescrito (2022-08-11) | Meon/Estadão 2017, Gazeta do Povo 2020 e 2022, Conjur, Correio, site do PT (só versão da defesa) |
| lula-inquerito-lsn-2019 ("miliciano") | arquivado (2020-05-21) | Conjur, CNN Brasil, Meon |
| lula-odebrecht-touchdown | arquivado (2020-12-07) | Poder360, Conjur |
| lula-costa-rica-oas | arquivado (2021-09-10) | Poder360, CNN Brasil |
| lula-sonegacao-reformas-triplex-sitio | arquivado (2021-10-18) | Metrópoles, Gazeta do Povo |
| lula-stf-pet3651-garanhuns-2006 | arquivado (2006-09-15) | STF (primária) |
| lula-stf-noticias-crime-moro-2023 | arquivado (mar/2023) | Revista Oeste, SBT News |
| lula-stf-representacao-honra-bolsonaro-2026 | arquivado (2026-05-07) | Jornal de Brasília (Estadão Conteúdo), Brasil de Fato |
| lula-tse-dossie-2006 (Rp 1176) | improcedente (2007-04-24) | Congresso em Foco (x2), Conjur |
| lula-tse-aijes-2022 (Aijes 0601312-84 e 0601382-04) | improcedente (recurso negado, notícia de 2026-06-22) | TSE (x2, primária), Agência Brasil, Revista Oeste |
| lula-tse-aije-2026-desfile-carnaval (Novo) | investigado (2026-08-26) | Gazeta do Povo, Conjur |
| lula-tse-aije-2026-estrutura-governo (coligação de Flávio) | investigado (2026-09-28) | TSE (primária), Conjur |
| lula-lsn-greve-abc-1980 | prescrito (fonte de 2018-01-25) | Diário do Grande ABC, InfoMoney |

Valores: entrou só um `alegado`, de R$ 9,5 milhões (2004), no caso das cartas do INSS: é o valor que a ação de improbidade vincula ao ato e cujo ressarcimento foi pedido (regra 1). No caso Touchdown, os "R$ 10 milhões" recebidos pela empresa são afirmação da PF, sem vínculo explícito com o crime imputado, e não entraram em `valores[]`.

Decisões de data: nos casos LSN, Moro/2023 e Vaccari, as fontes divergem em um dia. O texto registra as duas datas e a fonte de cada uma.

## Casos adicionados (família e entorno)
- `lula-familia-lulinha-mapa-da-mina`: Operação Mapa da Mina (69ª fase da Lava Jato, dez/2019). O inquérito foi arquivado em 17/01/2022, a pedido do MPF, por ilicitude por derivação. Fontes: InfoMoney, Conjur, Metrópoles. As fontes não indicam Lula como investigado; a PF citou um decreto de 2008 assinado por ele.
- `lula-familia-filhos-sonegacao-g4-flexbr`: inquérito contra Fábio Luís, Marcos Cláudio e Sandro Luís por sonegação, arquivado em nov/2021 a pedido do MPF. Fontes: Conjur, Migalhas.
- Com o caso de 2026 já existente, Lula passa a ter 3 casos de família, contra 6 do lado Flávio. Não encontrei outros casos com fonte suficiente (ver descartes).

## Atualizações em casos existentes
- **Triplex**: entraram a denúncia do MP-SP (promotor Cássio Conserino e outros, 09/03/2016, lavagem e falsidade ideológica, caso Bancoop) e a decisão da 4ª Vara Criminal de SP (14/03/2016) de enviar o caso a Curitiba. É o mesmo fato, por isso não virou card próprio. O órgão e os crimes imputados foram ampliados.
- **Janus/Angola**: entrou o PIC do MPF-DF de julho de 2015 (tráfico de influência internacional pró-Odebrecht). Segundo a nota do MPF-DF reproduzida no Jusbrasil, a investigação de 2015 deu origem à ação Janus. **Pista 1 já estava coberta.**
- **MTST/ocupação do triplex**: entrou uma segunda fonte independente (Jornal de Brasília, 04/02/2020). `status_atualizado_em` passou para a data da decisão, 2020-02-03. O resumo e a linha do tempo citam a transação penal oferecida a Boulos.
- **Palestras**: entraram duas fontes novas (Conjur, 02/10/2020; Jovem Pan, 03/10/2020). Em sentença de 24/09/2020, a juíza Gabriela Hardt registrou que o MPF, na linha do relatório final da PF, promoveu o arquivamento. Saiu a ressalva "não confirmado". A fonte primária (decisão) não foi aberta.
- **Quadrilhão**: entrou a segunda denúncia, rejeitada em 20/11/2020 porque os réus já haviam sido absolvidos da mesma acusação (CNN Brasil).
- **Petrolão**: entrou a decisão de Toffoli de agosto de 2025, que anulou todos os atos da Lava Jato contra Vaccari (Agência Brasil; Conjur). `status_envolvidos` foi atualizado.
- **INSS** (pedido do agente principal): o resumo foi harmonizado com `governos.json` ("segundo a investigação, parte desse valor pode ter sido descontada ilegalmente; o ministro da CGU, Vinicius de Carvalho, afirmou que seria precipitado considerar ilegal todo o montante"). Conferi o texto na Agência Brasil de 23/04/2025 e acrescentei uma fonte com o trecho literal.
- **Lulinha 2026**: entrou o andamento de 09/09/2026 (Poder360): Mendonça ainda não havia decidido o pedido da PGR de envio dos casos à 1ª instância. Observação: o Poder360 fala em "2 inquéritos" sob Mendonça; a CNN, em três no total (um com Dino).
- **Portugal Telecom/Valério**: sem mudança. Três buscas não acharam informação posterior a agosto de 2017; a imprensa portuguesa (Público, DN, Sol) só cobre o desarquivamento de 2017.
- **Juscelino Filho**: sem mudança. Duas buscas não acharam decisão do STF sobre o recebimento da denúncia.

## Descartados (com motivo)
- **Bancoop/MP-SP (Conserino)**: é o mesmo fato do triplex; foi incorporado ao card existente.
- **PIC do MPF-DF de 2015 (tráfico de influência internacional)**: é a origem da ação Janus; foi incorporado ao card.
- **Caso "Carta Capital"** (PIC 0005345-13.2017.4.03.6181, arquivado): só aparece na lista do Conjur (2021, com base na defesa) e no site do PT. Não achei veículo independente que descreva o procedimento e o papel formal de Lula.
- **Pet 4572 (STF, 2009/2010)**: notícia-crime de radialista por crime de responsabilidade na compra da Brasil Telecom pela Oi, arquivada por Ayres Britto (fonte STF aberta). Ficou de fora: é crime de responsabilidade, não crime comum, e o STF não tem competência para ele. **O agente principal pode incluir se quiser critério mais amplo.**
- **Pet 3434 (STF, 2005)**: ação civil pública de associação de mutuários contra Lula por suposta omissão no mensalão, arquivada por Celso de Mello por incompetência (fonte STF aberta). Ficou de fora: não trata de dano ao erário e não houve apuração. Mesma observação acima.
- **Pet 4854 (STF, 2010)** e interpelações ou pedidos de explicação (crise mundial, PSDB): são pedidos de explicação, não investigação.
- **Queixa-crime de Bolsonaro por difamação (casa de US$ 8 milhões, 2024)**: a PGR pediu o arquivamento em 16/03/2024 por imunidade temporária (O Tempo, CNN). A decisão do relator Fux não foi localizada. **Pendente.**
- **Notícia-crime do desfile da Acadêmicos de Niterói (STF, fev/2026)**: Fux arquivou em 20/02, anulou o próprio arquivamento em 23/02 e enviou o caso à PGR. O desfecho não foi localizado e não há inquérito. **Pendente.** (A AIJE sobre o mesmo desfile entrou como caso.)
- **Notícia-crime do Novo à PGR (fala sobre o Holocausto, fev/2024)**: representação à PGR sem autuação ou decisão localizada.
- **Ação popular do deputado estadual Carmelo Neto (PL-CE) sobre uso de aviões da FAB por familiares**: rejeitada em 15/07/2025 pela juíza Iolete Maria Fialho de Oliveira. Só há fontes fracas: Aeroin (site de nicho que cita a Folha) e um blog partidário (PlantãoBrasil). Não atinge o limiar. **Lacuna: buscar a Folha ou a decisão.** A ação popular sobre as viagens de Janja (9ª Vara Cível do DF, 2025) não tem Lula como réu identificado.
- **Representação RP 1238 (TSE, 2006, Mantega/site da Fazenda)**: pedia multa e cassação por propaganda; foi julgada improcedente (Congresso em Foco, fonte única). Registrada só como nota de propaganda eleitoral.
- **Pedido de bloqueio de R$ 24 milhões (MPF-DF, 2017, caso Gripen)**: é cautelar dentro do caso Gripen. A decisão sobre o bloqueio não foi localizada; não houve mudança.
- **Luís Cláudio Lula da Silva: inquérito da Polícia Civil de SP por violência doméstica (2024)**: concluído em 15/07/2024 sem indiciamento (Correio Braziliense; Metrópoles). A decisão do MP-SP não foi localizada. **Não incluí:** é caso de vida privada, sem relação com cargo público nem com Lula, e envolve vítima particular. Decisão editorial para o agente principal: se o critério de família incluir casos privados, há duas fontes abertas.
- **Luís Cláudio na Zelotes**: já está no card Gripen (pessoal), como corréu.
- **Marisa Letícia (triplex), Frei Chico e Taiguara**: já estão nos cards pessoais existentes.

## Lacunas restantes
- Portugal Telecom/Valério após 2017; Juscelino Filho (recebimento da denúncia); decisão de Fux na queixa-crime de 2024; desfecho da notícia-crime do Carnaval; ação popular da FAB (falta segunda fonte de referência); decisão primária do arquivamento das palestras.
- Resumos com mais de 80 palavras: Janus (86) e Portugal Telecom (107), que não foram alterados nesta rodada, e INSS (85, após a frase pedida pelo agente principal).
- O caso Carta Capital pode ser recuperado se aparecer fonte independente.
