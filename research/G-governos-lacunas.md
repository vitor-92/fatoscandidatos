# G — Lacunas da trilha T8 (o que cada governo fez)

Data da coleta: 2026-10-07. Arquivo editado: `src/data/fatos/governos.json` (94 → 99 itens). `npm run validate:data`: 0 erros, 0 avisos.

## Contagem depois desta rodada

| Governo | Itens | Com `resultado` | Com `critica` |
|---|---|---|---|
| Lula I | 18 | 8 (44%) | 6 (33%) |
| Lula II | 21 | 11 (52%) | 9 (43%) |
| Lula I+II | 39 | 19 (49%) | 15 (38%) |
| Bolsonaro | 29 | 16 (55%) | 13 (45%) |
| Lula III (parcial) | 31 | 16 (52%) | 12 (39%) |

Antes: Lula I/II 6 R / 6 C; Bolsonaro 5 R / 8 C; Lula III 6 R / 8 C.
Lula I continua com proporção menor de críticas (33%). Não encontrei mais críticas atribuídas e abertas para itens de 2003–2006 (ver Lacunas).

## Método
- **WebSearch indisponível**: o limite de buscas da sessão já estava esgotado quando comecei. Não usei buscadores por outros meios.
- Localizei as fontes de outro jeito: (1) páginas de tags da Agência Brasil (`agenciabrasil.ebc.com.br/tags/<tema>`), que listam as matérias; (2) referências de artigos da Wikipédia, usadas só para achar a fonte original; (3) URLs de padrão conhecido (Planalto, BCB SGS, SIDRA, Senado).
- Todas as URLs gravadas foram baixadas nesta sessão (curl). Cada `trecho` foi conferido por script como substring literal do texto baixado (espaços normalizados), com até 300 caracteres. O script recusava a gravação se não encontrasse o trecho.
- Fontes primárias novas: BCB SGS 3546 (reservas de dez/2002, dez/2005 e dez/2010), OMS (CSV de mortes por Covid), MEC (Reuni e Rede Federal), Agência Senado (CPMF), Planalto (MP 1.219/2024, MP 1.313/2025, Lei 15.348/2026, LC 201/2023) e Comissão Europeia (IP/19/3396, via API do presscorner).

## Decisões
- **Resultado tirado do resumo**: em seis itens o número de resultado já estava no `resumo` com fonte. Passei esse número para `resultado` e deixei no resumo só o ato: Eletrobras, leilão 5G, CPI da Covid, pandemia, mensalão e COP30. Não houve fonte nova nesses casos, exceto pandemia (OMS) e mensalão (BBC).
- **Desmatamento Bolsonaro**: os números Prodes de 2019 (9.762 km²), 2020 (11.088 km²) e 2021 (13.235 km²) são as estimativas divulgadas em novembro, não as taxas consolidadas. O título mudou para "Desmatamento na Amazônia subiu de 2019 a 2021 (Prodes/Inpe)". O ano de 2022 continua com o Imazon, porque não achei a taxa Prodes de 2022 em fonte aberta.
- **Desmatamento Lula III**: incluí o Prodes 2024 (6.288 km²) e o Deter de ago/2025 a jul/2026 (2.874 km² sob alerta), marcado como sistema de alertas. A crítica usa a alta de 3% no Cerrado em 2023 (Inpe).
- **Luz para Todos**: o único número aberto foi "mais de 16 milhões de pessoas até dezembro de 2017" (MME via Agência Brasil). O texto informa que esse total inclui Dilma e Temer. O total até 2010 não foi achado.
- **Institutos Federais**: 140 unidades até 2002 e 644 campi em 2016, segundo o MEC. O texto informa que o período inclui Dilma e Temer.
- **Reservas em 2010**: entraram como resultado do item `lula1-quitacao-fmi-2005`, com três pontos da série do BCB, em vez de virarem um item novo.
- **Mercosul–UE**: dois itens. `bolsonaro-acordo-mercosul-ue-2019` registra o acordo político de 28/06/2019 e, como crítica, as reações de França, Irlanda e Áustria ligadas à Amazônia. `lula3-acordo-mercosul-ue-2026` registra a assinatura em 17/01/2026, a promulgação pelo Congresso em março e a vigência provisória em 01/05/2026, com a crítica dos agricultores franceses e o envio ao TJUE. Nenhum dos dois tem `resultado`: ainda não há efeito medido.
- **Gás do Povo**: item sem `resultado`. O "1 milhão de famílias" é a meta da primeira etapa e os "15 milhões" são previsão do MDS; os dois ficaram no resumo como previsão.
- **Enchentes RS**: registrado como `crise` em `social`. O instrumento é a MP 1.219/2024. O resultado tem 350 mil famílias atendidas (declaração do ministro Paulo Pimenta) e a estimativa de impacto do relatório BID/Cepal/Banco Mundial.
- **G20**: sem crítica. Não achei crítica atribuída à presidência brasileira; a resistência da Argentina não é crítica ao Brasil.
- **ICMS**: o resultado usa os 20 estados que reduziram o ICMS e a compensação de R$ 27,01 bilhões (LC 201/2023). Não liguei a deflação do IPCA de jul–set/2022 à lei: não havia fonte que fizesse essa ligação. O dado do SIDRA foi baixado, mas não foi usado.
- **Crédito consignado (Lula I)**: a crítica é a alta de 683% nas reclamações em 2020 (Senacon). O texto deixa claro que o dado é de 2020.
- **Pandemia**: a crítica vem de coluna do g1 (Octavio Guedes, 27/04/2021), atribuída ao colunista.

## Segunda fonte para os itens que tinham fonte única secundária
| Item | Situação |
|---|---|
| lula1-mensalao-2005 | BBC News (Q&A) |
| lula1-minustah-2004 | Agência Brasil 2017 (duas matérias; o item tinha só IstoÉ reproduzindo a Agência Brasil) |
| lula2-fim-cpmf-2007 | Agência Senado, 13/12/2007 (primária) |
| lula2-declaracao-teera-2010 | The Guardian e BBC (Resolução 1929 do Conselho de Segurança) |
| bolsonaro-pandemia-covid-2020 | OMS (CSV, primária) |
| bolsonaro-saida-celac-2020 | Agência Brasil, 16/01/2020 |
| lula3-farmacia-popular-gratuita-2025 | Agência Brasil, 04/08/2025 |
| lula3-nova-industria-brasil-2024 | Agência Brasil, 22/01/2024 e 26/05/2025 |
| **bolsonaro-leilao-5g-2021** | **Continua com fonte única** (Agência Brasil). Não achei Anatel, TCU ou outro veículo sem busca. |
| **lula3-plano-safra-2025** | **Continua com fonte única** (Poder360). A tag da Agência Brasil não lista a matéria do lançamento de 01/07/2025. |

Atenção: o item `lula1-minustah-2004` agora tem três fontes, todas com conteúdo da Agência Brasil. O agente principal deve avaliar se isso atende ao critério de independência.

## Lacunas (não encontrado sem busca)
- Taxa Prodes 2022 da Amazônia (consolidada ou estimativa). TerraBrasilis só funciona com JavaScript, e o Wayback devolveu HTTP 429.
- Luz para Todos: número de ligações ou pessoas atendidas até 2010.
- Críticas atribuídas para itens de Lula I: ProUni (auditoria do TCU), Fundeb, Lei de Biossegurança (ADI 3510), quitação do FMI, Luz para Todos.
- Lula II: crítica ao piso do magistério (descumprimento pelos estados) e à Terra Legal (ADI 4269). Também falta resultado para o efavirenz (economia estimada).
- Bolsonaro: resultado e crítica do Casa Verde e Amarela; resultado do Novo Fundeb; resultado da autonomia do BC e da Lei de Liberdade Econômica.
- Lula III: resultado do Novo PAC com fonte independente, resultado da reforma tributária e crítica ao G20.
- A nota do Conselho de Segurança da ONU (press.un.org) não abriu: HTTP 406 no curl e erro de JavaScript no WebFetch. Usei Guardian e BBC no lugar.
- O PDF do relatório do BID sobre o RS não foi aberto. Os números vêm da Agência Brasil.

## Fontes consultadas e descartadas
- Folha (ult96u354415, sobre a CPMF): a página não carregou sem JavaScript. Usei a Agência Senado.
- NYT 2019 e Reuters 2026: bloqueio a curl.
- Estadão 2017 (falhas no MCMV): refere-se a obras de 2011–2014 (Dilma). Não usado em Lula II.
- Agência Brasil 2016 sobre a ampliação do Simples (perda de arrecadação): a ampliação é de 2014 (Dilma). Usei só o total de optantes.
- Wikipédia en "Deforestation of the Amazon rainforest": a tabela mistura fontes e não bate com o Prodes. Descartada.
