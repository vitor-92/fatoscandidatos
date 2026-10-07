# R3 — Séries (rodada 3)

Data: 2026-10-07. Escopo: `matriculas_superior`, `cobertura_vacinal`, `carga_tributaria_bruta`, observação de `prodes_amazonia`.

Regenerar (sem rede): `npx tsx scripts/series-manual.ts`. Regenerar o bruto das sinopses do Inep (com rede, ~3 min): `npx tsx scripts/series-manual.ts --baixar matriculas_superior`.

## Resultado

| id | anos | situação |
|---|---|---|
| matriculas_superior | 1995–2024 | **nova** (grupo B, milhões de matrículas, maior_melhor true) |
| carga_tributaria_bruta | 2010–2025 | **nova** (grupo A, % do PIB, maior_melhor null); incluída em `ORDEM_ECONOMIA` após `carga_tributaria`, rótulo "Carga tributária bruta". A série antiga do Banco Mundial (`carga_tributaria`) foi mantida. |
| prodes_amazonia | 1995–2025 | só texto: 2025 confirmado como taxa **consolidada** |
| cobertura_vacinal | 1995–2022 | **não estendida** (ver Lacunas) |

## matriculas_superior

Matrículas em cursos de graduação (presencial + a distância; exclui sequenciais), Brasil.

| anos | fonte | onde | arquivo bruto |
|---|---|---|---|
| 2009–2024 | Sinopses Estatísticas da Educação Superior (Inep), zips `https://download.inep.gov.br/informacoes_estatisticas/sinopses_estatisticas/sinopses_educacao_superior/sinopse_educacao_superior_AAAA.zip` | planilha `Sinopse_Educação_Superior_Municipio_AAAA.xlsx`, aba "5.3" (Número de Matrículas nos Cursos de Graduação - Presenciais e a Distância...), linha "Total Brasil", célula E12 | `research/raw/series/matriculas_superior_sinopses.json` (gerado pelo script; registra URL, entrada do zip, aba, célula, título da tabela) |
| 2001–2008 | Resumo Técnico do Censo da Educação Superior 2010 — https://download.inep.gov.br/download/superior/censo/2010/resumo_tecnico_censo_educacao_superior_2010.pdf | Tabela 10, p. 41 do PDF (39 impressa) | `research/raw/series/matriculas_superior_transcricoes.json` (URL, página, trecho literal por ano) |
| 2000 | https://download.inep.gov.br/download/censo/2000/Superior/sinopse_superior-2000.pdf | tabela 5.1 (p. 237, presencial 2.694.245) + tabela 7.1 (p. 361, a distância 1.682) | idem |
| 1999 | https://download.inep.gov.br/download/censo/1999/superior/miolo1_Sinopse_Superior99.pdf | tabela 4.1, p. 111 | idem |
| 1997, 1998 | https://download.inep.gov.br/download/censo/1997/superior/miolo-Superior1-97.pdf e .../1998/superior/miolo-Superior1-98.pdf | tabela 3.1, p. 49 e p. 51 | idem |
| 1995, 1996 | https://download.inep.gov.br/informacoes_estatisticas/sinopses_estatisticas/sinopses_educacao_superior/sinopse_educacao_superior_1995.xls e _1996.xls | aba "3.1-OK" / "3.1-OK-Nova", célula B9 | idem |

Por que não versionar os arquivos completos: os zips 2009–2024 têm 112–397 MB cada. O modo `--baixar` lê, por HTTP Range, só o diretório central do zip e a planilha municipal (40–73 MB descomprimida) e extrai a tabela 5.3. Os .xls de 1995/1996 (4,7 MB) e PDFs antigos não foram copiados para o repositório; valores 1995–2008 estão no JSON de transcrições com URL, página/célula e trecho literal (lidos nesta sessão com `pdftotext`/`xlrd`).

Conferências feitas:
- 2001: sinopse 2001 (aba 5.1 presencial 3.030.754 + aba 7.1 a distância 5.359) = 3.036.113 = Tabela 10. 2002: 3.479.913 + 40.714 = 3.520.627 = Tabela 10.
- 2003–2012: Tabela Complementar B do Resumo Técnico 2012 (pp. 103–107) traz os mesmos totais.
- 2009–2010: Tabela 10 = tabela 5.3 das sinopses (5.954.021; 6.379.299).
- 2024: 10.226.873 = Resumo Técnico 2024 ("a graduação atinge o total de 10.226.873 matrículas em 2024"). Notícias citam 10.227.226/10.227.266 — este inclui sequenciais (tabela 5.1, linha "Total Brasil" sem filtro de nível).

Quebras registradas no JSON: só presencial em 1995–1999; data de referência 30/04 (até 2000) e 30/06 (2001–2002); coleta individualizada por aluno a partir de 2009 (Resumo Técnico 2010, p. 20); salto da rede estadual em 2008 por descredenciamento de cursos a distância (Resumo Técnico 2010, p. 41).

Fontes descartadas: Ipeadata (catálogo completo de 3.606 séries baixado de `/api/odata4/Metadados`; não há série de matrículas do Censo da Educação Superior, só PNAD/Atlas); Resumo Técnico 2024 (série histórica só em gráfico sem números no texto extraído).

## carga_tributaria_bruta

- Página: https://www.tesourotransparente.gov.br/publicacoes/carga-tributaria-do-governo-geral/2025/114 ("Publicado em 10/04/2026").
- Boletim PDF: https://cdn.tesouro.gov.br/sistemas-internos/apex/producao/sistemas/thot/arquivos/publicacoes/54334_1699660/Boletim_CTB_2025.pdf — Tabela 1 (p. 4): governo geral 32,22% (2024) e 32,40% (2025), "Obs.: Dados preliminares"; Gráfico 1 (p. 5) com 2010–2025.
- Anexo baixado: https://thot-arquivos.tesouro.gov.br/publicacao-anexo/28024 ("Base CTB GG.xlsx") → `research/raw/series/carga_tributaria_bruta.xlsx`. Conversor lê aba "Tabela 1", linha "Governo Geral" em % do PIB (2ª ocorrência). Valores conferem com o Gráfico 1 do boletim (30,3 … 32,4).
- Revisões: boletins anteriores trazem níveis mais altos (2023 = 32,44% na página do boletim 2023, https://www.tesourotransparente.gov.br/publicacoes/carga-tributaria-do-governo-geral/2022/114, contra 30,3% no boletim 2025) por causa da revisão metodológica de 2024 (FGTS, PIS-Pasep e Sistema S fora do governo geral; boletim 2025, seção 2.4). Usada só a série do boletim mais recente.
- Receita Federal (dado oficial, https://www.gov.br/receitafederal/pt-br/centrais-de-conteudo/publicacoes/estudos/carga-tributaria, tabelas 2024): consultada e **não usada** — a série longa da tabela Tab_08 (2008–2023) não bate com a Tab_01 da mesma publicação para 2023 (32,11% vs 30,22%), indicando revisões sobrepostas; o próprio anexo do Tesouro mostra a RFB ~2 p.p. acima em 2010–2017. Mantida a série do Tesouro, consistente num único boletim.
- Lacuna: não há série do Tesouro antes de 2010 (FHC, Lula I e quase todo Lula II ficam sem dado nessa série).

## prodes_amazonia (2025)

- Nota do INPE "Sistema do INPE aponta 5.731 km² de desmatamento na Amazônia em 2025" (https://www.gov.br/inpe/pt-br/assuntos/ultimas-noticias/sistema-do-inpe-aponta-5-731-km2-de-desmatamento-na-amazonia-em-2025, datePublished 2026-08-18; HTML salvo em `research/raw/series/prodes_amazonia_consolidada_2025.html`): "A taxa consolidada de desmatamento na Amazônia Legal em 2025 é de 5.731 km² [...] representam uma redução de 12,07% em relação à taxa de 2024, que foi de 6.518 km2."
- Estimativa de out/2025 era 5.796 km² (nota técnica INPE de 15/10/2025, https://data.inpe.br/wp-content/uploads/sites/3/2025/10/20251015Nota_tecnica_EstimativaPRODES_2025_F.pdf: "O valor estimado do desmatamento no período de 01 de agosto de 2024 a 31 de julho de 2025 foi de 5.796 km²"). O valor do arquivo do painel (5.731) é, portanto, a taxa consolidada. `observacoes` atualizada; dados inalterados.

## cobertura_vacinal (2023+)

Não estendida. Motivos:
- TabNet (`bd_pni/cpnibr.def`) termina em 2022.
- O "Painel de coberturas vacinais" do Ministério da Saúde (https://infoms.saude.gov.br/extensions/SEIDIGI_DEMAS_VACINACAO_CALENDARIO_NACIONAL_COBERTURA_RESIDENCIA/index.html) é um mashup Qlik Sense: a exportação é feita no navegador ("Exportar Dados"), sem arquivo ou endpoint estável para download; além disso usa base por residência e outro cálculo, o que seria quebra de série.
- OpenDataSUS só tem microdados de doses (sem denominador; ~1,4 GB por mês), e segundo a documentação do pacote healthbR (CRAN) os arquivos 2020–2025 foram retirados do novo host em 2026. Calcular cobertura a partir deles seria estimativa própria, não dado oficial.
- Valores citados em notícias (ex.: VIP 84,63% em 2023, preliminar) não têm fonte primária com download; não usados.

## Pendências
- cobertura_vacinal 2023+: só via painel Qlik (exportação manual no navegador) — exige decisão editorial sobre quebra de série.
- carga_tributaria_bruta antes de 2010: inexistente na série do Tesouro; a série da Receita Federal cobre mais anos, mas com revisões entre tabelas — não emendar.
- matriculas_superior 2025: Censo 2025 ainda não divulgado em 07/10/2026 (sinopse mais recente no site é 2024). Ao sair, acrescentar 2025 a `SINOPSE_ANOS` e rodar `--baixar`.
