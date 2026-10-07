# R3 — fatos-lula (rodada 3, 2026-10-07)

Escopo: `src/data/fatos/lula.json`, `src/data/posicoes/lula.json`. Todas as URLs abaixo foram abertas nesta sessão (curl/WebFetch); os trechos novos foram conferidos por busca de substring normalizada contra o texto das páginas baixadas (50 trechos, 0 falhas). `npm run validate:data`: 0 erros.

## Observação de acesso (período eleitoral)
- Páginas de notícias do gov.br (Planalto, Casa Civil, Ministério das Cidades, Secom) retornam "Conteúdo Restrito" e várias páginas da Agência Gov/Agência Brasil retornam "Em respeito à legislação eleitoral vigente, esta página está desativada temporariamente". Quando a fonte primária só existia nesses endereços, usei a cópia do Internet Archive (URL do snapshot em `url` e `arquivo_url`).
- tse.jus.br continua bloqueando acesso automatizado (403 em curl, Chrome headless e WebFetch); a nota do TSE de 2018 foi lida no snapshot de 30/12/2019 do Internet Archive.

## 1. Itens "Fonte única" — todos acima do limiar agora
| Item | Fonte adicionada | Tipo |
|---|---|---|
| lula-convencao-2026 | Band (BandNews FM), 02/08/2026; Correio (Salvador), 02/08/2026 | secundária |
| lula-reacao-primeiro-turno-2026 | Band, 04/10/2026; O Tempo, 04/10/2026 | secundária |
| lula-posicao-venezuela-ataque-eua-2026 | Bloomberg Línea e Jovem Pan, 03/01/2026 (citam o post de Lula no X) | secundária |
| lula-posicao-eleicoes-interferencia-eua-2026 | Agência Brasil e CNN Brasil, 17/06/2026 (fala em português) | secundária |
| lula-posicao-gaza-genocidio-2025 | Poder360 e Metrópoles, 03/06/2025 | secundária |
| lula-posicao-china-relacoes-2023 | CNN Brasil, 14/04/2023 | secundária |
| lula-posicao-drogas-stf-2024 | Poder360, 26/06/2024 (entrevista ao UOL) | secundária |
| lula-posicao-aborto-2024 | InfoMoney (texto da Reuters) e Band, 15/06/2024 | secundária |
| lula-posicao-autonomia-banco-central-2023 | Rádio Itatiaia, 17/02/2023 | secundária |
| lula-posicao-veto-dosimetria-2026 (já tinha 2 veículos) | Congresso Nacional, Veto nº 3/2026 (Mensagem 17/2026; veto rejeitado em 30/04/2026; Lei 15.402 de 08/05/2026) | primária |

Resumos ajustados para atribuir aos veículos. Mudanças de texto:
- Interferência dos EUA: a citação passou a ser a fala em português ("não se meta nas eleições no Brasil", Agência Brasil). Retirado o local da coletiva: Agência Brasil diz "em Évian, na França"; a CNN Brasil diz "em Genebra, na Suíça". Divergência registrada aqui, não publicada.
- Autonomia do BC: Poder360 transcreve "vamos ter que mudar"; Itatiaia e Suno (Estadão Conteúdo) transcrevem "nós temos que mudar". O resumo agora parafraseia ("a autonomia teria de mudar").
- Gaza: Poder360 data a fala como "2ª feira (3.jun.2025)"; 3/6/2025 foi terça (Metrópoles: "terça-feira (3/6)"). A data 3 de junho é consistente.
- Venezuela: resumo informa que a declaração foi publicada nas redes sociais (X).
- Primária não encontrada para declarações (Planalto/gov.br fora do ar no período eleitoral). Nenhum item ficou só com um veículo.

Descartes: BP Money (convenção; veículo menor, substituído por Band/Correio); Suno (BC; é reprodução do Estadão Conteúdo — usada só como conferência); Tribuna de Jundiaí, Portal Democrata, rede98, Sul21, Brasil 247, Vermelho, blogs (partidários ou agregadores); Fundação Perseu Abramo e pt.org.br (fonte partidária).

## 2. Lacunas
- **TSE 2018 (fechada)**: nota do TSE (01/09/2018, 02h15): indeferimento por 6 a 1, relator Barroso, Ficha Limpa, sessão extraordinária de sexta-feira, 31/08/2018. `data_inicio` = 2018-08-31; título "TSE indeferiu a candidatura de 2018...". Agência Brasil (31/08/2018 23h17) confirma a maioria formada na noite de 31/08 (não gravada; não necessária).
- **Luz para Todos (parcial)**: artigo na revista Planejamento e Políticas Públicas (Ipea, n. 45, 2015): meta de 2 milhões de ligações atingida em maio de 2009 (10 milhões de pessoas). MME: 3,6 milhões de domicílios e 17,2 milhões de pessoas até os 20 anos (nov/2023, vários governos). O mesmo artigo cita "até julho de 2011 foram atendidos 2.804.669 milhões" — número com erro de unidade na fonte; não usado (regra 10). Total exato até dez/2010 não encontrado (e-book do MME "10 milhões de brasileiros saíram da escuridão" não tem texto extraível).
- **Minha Casa, Minha Vida pós-2023 (fechada, números do governo)**: Casa Civil (19/05/2026, via Internet Archive): 2 milhões de unidades contratadas em três anos; O Imparcial (30/03/2026, dados do Ministério das Cidades): meta atingida em dez/2025 e 1,4 milhão de unidades entregues entre 2023 e o início de 2026; Jornal de Brasília (24/02/2026): mais de 1,3 milhão entregues e 1,1 milhão em obras. Todos são números oficiais; não há auditoria independente nas fontes.
- **Novo PAC (fechada)**: Casa Civil (19/05/2026, via Internet Archive): 89,5% dos recursos previstos executados até mar/2026; Exame (10/04/2025): 16,6% das obras/projetos concluídos até dez/2024, com composição do valor executado (privado, financiamento, estatais, OGU); Forbes Brasil (out/2026): percentual financeiro não equivale a obras concluídas. A Agência Gov citou 10,7 mil empreendimentos concluídos de 38,2 mil, mas a página está desativada (não gravado).
- **Fies (fechada)**: relatório de auditoria do TCU (TC 011.884/2016-9): "expansão bastante expressiva" 2010–2014, "dissociada de instrumentos prévios de planejamento"; Gráfico 3 (dados FNDE): 32.654 contratos em 2009, 76.039 em 2010, 732.593 em 2014, 287.451 em 2015; estoque de 2,1 milhões; FNDE sem condições de aferir a inadimplência. Os números do gráfico estão no `detalhes` (o texto extraído do gráfico não serve como trecho literal legível; os trechos gravados são parágrafos do relatório). Removida a frase "Resultados medidos ... não foram localizados".
- **Regulação das redes 2025–2026 (fechada)**: declaração de 12/08/2025 à BandNews FM (Planalto, via Internet Archive); declaração de 19/06/2025 no podcast Mano a Mano (CNN Brasil); PL 4.675/2025 (mercados digitais/Cade), autor Poder Executivo, apresentado em 18/09/2025, pronto para pauta com urgência (Câmara, Dados Abertos). Agência Brasil (set/2025, "terra sem lei") desativada — não usada. Nenhuma declaração de 2026 sobre o tema foi gravada (plano de governo cobre 2026).
- **STF e instituições (fechada)**: nota de Lula de 30/07/2025 sobre a sanção dos EUA a Alexandre de Moraes (Poder360, Band); indicação de Jorge Messias ao STF rejeitada pelo Senado em 29/04/2026, 42 a 34 (Senado Notícias); Lula disse em 29/05/2026 que indicaria Messias de novo (CNN Brasil).

## 3. Posições reforçadas
- banco-central: + ato (indicação de Galípolo, aprovada pelo Senado em 08/10/2024, 66 a 5 — Senado Notícias) + Itatiaia.
- drogas: + Poder360 (segundo veículo). Continua só com declarações + plano: não há ato de governo de Lula sobre drogas localizado nesta rodada.
- aborto: + Reuters/InfoMoney; + ato: saída do Consenso de Genebra em 17/01/2023 (Poder360, Diário do Nordeste; nota conjunta MRE/Saúde/Mulheres/Direitos Humanos). Nota primária do Itamaraty não aberta (gov.br restrito).
- stf-instituicoes: ver item 2.
- redes-sociais-big-techs: ver item 2.
- anistia-8-de-janeiro: + Congresso Nacional (Veto 3/2026). O registro do Congresso data o documento do veto em 09/01/2026; CNN e g1 dizem que Lula assinou o veto em 08/01/2026, no evento sobre o 8 de janeiro. O resumo mantém 8 de janeiro (data da assinatura).
- politica-externa: + Agência Brasil (fala sobre a interferência dos EUA).
- lgbtqia-costumes, educacao, saude etc.: já têm ato + plano; sem mudança.

## Simetria
Mesmo critério do lado Flávio (segundo veículo de referência ou primária; resumos atribuídos aos veículos). Uso de snapshots do Internet Archive para páginas oficiais bloqueadas: decisão aplicável aos dois lados.

## Lacunas restantes
- Total de ligações do Luz para Todos em dez/2010 (fonte primária do MME).
- Primárias (vídeo/transcrição oficial) para as declarações: gov.br fora do ar até o fim do período eleitoral.
- Drogas: sem ato de governo de Lula.
- Nota oficial do Itamaraty sobre o Consenso de Genebra (gov.br restrito).
