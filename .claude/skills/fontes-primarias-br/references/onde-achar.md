# Onde achar cada tipo de fonte

## Jurídico
| O quê | Onde |
|---|---|
| Processos no STF (andamento, decisões) | portal.stf.jus.br/processos (busca por número: HC, Pet, Inq, AP, Rcl) · stf.jus.br/portal/cms/verNoticiaDetalhe.asp · noticias.stf.jus.br |
| STJ | processo.stj.jus.br · stj.jus.br/sites/portalp/Paginas/Comunicacao/Noticias |
| TRF4 (Lava Jato) | trf4.jus.br (notícias e consulta processual) |
| MPF | mpf.mp.br/grandes-casos/lava-jato (valores recuperados, denúncias) |
| MP-RJ | mprj.mp.br/noticias |
| TJRJ | tjrj.jus.br/noticias |
| Cobertura jurídica | conjur.com.br · jota.info · migalhas.com.br |
| Diário Oficial | in.gov.br |

## Eleitoral
| O quê | Onde |
|---|---|
| Candidaturas, bens declarados, plano de governo (PDF) | divulgacandcontas.tse.jus.br/divulga/#/candidato/2026/... — API: `https://divulgacandcontas.tse.jus.br/divulga/rest/v1/candidatura/listar/2026/BR/<idEleicao>/1/candidatos` |
| Resultados | resultados.tse.jus.br · tse.jus.br/comunicacao/noticias |
| Dados abertos TSE | dadosabertos.tse.jus.br |

## Legislativo
| O quê | Onde |
|---|---|
| Senador (Flávio Bolsonaro, código no Senado) | `https://legis.senado.leg.br/dadosabertos/senador/lista/atual` (achar código) · `/senador/{codigo}` · `/senador/{codigo}/autorias` · `/senador/{codigo}/votacoes` · `/senador/{codigo}/comissoes` (acrescentar `.json` ou header `Accept: application/json`) |
| Página humana do senador | www25.senado.leg.br/web/senadores/senador/-/perfil/{codigo} |
| Matérias | www25.senado.leg.br/web/atividade/materias/-/materia/{codigo} |
| Câmara | dadosabertos.camara.leg.br/api/v2/ |
| Alerj | alerj.rj.gov.br |

## Executivo e governo
| O quê | Onde |
|---|---|
| Atos, leis | planalto.gov.br/ccivil_03 (texto da lei) |
| Notícias oficiais | gov.br/planalto/pt-br/acompanhe-o-planalto/noticias · agenciagov.ebc.com.br |
| Bolsa Família | gov.br/mds · aplicacoes.cidadania.gov.br/vis/data3 |

## Estatística
Ver skill `dados-economicos-br`.

## Imagens
commons.wikimedia.org (ver "Licensing" do arquivo) · flickr.com/photos/palaciodoplanalto · flickr.com/photos/agenciasenado · agenciabrasil.ebc.com.br (CC BY 3.0 BR, crédito "Fotógrafo/Agência Brasil").
