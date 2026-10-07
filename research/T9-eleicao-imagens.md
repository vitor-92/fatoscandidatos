# T9 — Eleição 2026, imagens, glossário e choques

Coleta: 2026-10-07. Saídas: `src/data/eleicao-2026.json`, `src/data/imagens.json`, `public/img/candidatos/{flavio,lula}.jpg`, `src/data/glossario.json` (58 termos), `src/data/choques.json` (9 choques). `npm run validate:data`: 0 erros, 0 avisos. Todos os `trecho` foram conferidos por script como substring literal do texto baixado (scripts em scratchpad, não versionados).

## 1. Eleição 2026 (`eleicao-2026.json`)

### Resultado oficial do 1º turno (TSE)
- **resultados.tse.jus.br funciona** com User-Agent de navegador (tse.jus.br e divulgacandcontas seguem com 403).
- Estrutura descoberta:
  - Config geral: `https://resultados.tse.jus.br/oficial/comum/config/ele-c.json` → pleito 3220 (`ele2026`, 04/10/2026); eleição federal 1º turno `cd 6257` (2º turno `cdt2 6258`); cargo Presidente `cd 1`.
  - Totalização Brasil, Presidente: `https://resultados.tse.jus.br/oficial/ele2026/6257/dados/br/br-c0001-e006257-u.json` (o antigo `dados-simplificados/...-r.json` de 2022 não existe mais: 404).
  - Abrangência por UF: `.../ele2026/6257/dados/br/br-e006257-ab.json`.
- Arquivo gerado em 05/10/2026 12:51; `tf: "s"` (totalização finalizada), `and: "f"`, 100% das seções totalizadas (`pst 100,00`). **Número final, não parcial.**
- Campos usados: `vap`/`pvap` (votos e % válidos por candidato), `e.c` comparecimento 125.275.835 (78,92%), `e.a` abstenção 33.469.244 (21,08%), eleitorado 158.745.502, `v.vb` brancos 2.300.798, `v.tvn` nulos 3.674.249 (= 3.669.003 nulos + 5.246 nulos técnicos), válidos 119.300.788. Soma dos votos dos 12 candidatos = válidos (conferido).
- **Divergência com as fatos de T1/T2**: Lula tem **53.879.538** votos no arquivo final do TSE; T1 gravou 53.870.724 (Agência Brasil, 99,99% das urnas). Flávio: 56.104.503 (igual à CartaCapital). Recomenda-se atualizar `lula-primeiro-turno-2026` com o número oficial.
- Observações do arquivo: 12 candidatos com votos válidos. A chapa do PRTB (Pablo Marçal / Leonardo Avalanche, nº 28) aparece no `consulta_cand` mas não no resultado; não investigado (fora do escopo).
- Nomes de urna gravados com acentuação normal (TSE grava em caixa alta sem acento, ex.: "FLAVIO BOLSONARO").

### Chapas
- Fonte: Portal de Dados Abertos do TSE, `https://cdn.tse.jus.br/estatistica/sead/odsele/consulta_cand/consulta_cand_2026.zip` (CSV `consulta_cand_2026_BR.csv`, gerado 05/10/2026). Os `trecho` foram cortados para **não incluir CPF** nem e-mail.
- Flávio Nantes Bolsonaro, nº 22, PL, partido isolado; vice Alfredo Gaspar de Mendonça Neto (PL).
- Luiz Inácio Lula da Silva, nº 13, PT (Federação Brasil da Esperança: PT/PCdoB/PV), coligação "Brasil Pronto pra Mais" (PSB / PDT / Fe Brasil / Federação PSOL Rede); vice Geraldo José Rodrigues Alckmin Filho (PSB).
- O resultado do TSE confirma as mesmas chapas e o status "2º turno" para os dois.

### Calendário
- **Correção importante**: a posse do presidente eleito em 2026 será em **5 de janeiro de 2027**, não 1º de janeiro. CF art. 82 (redação da EC 111/2021) e EC 111/2021 art. 5º ("serão aplicadas somente a partir das eleições de 2026"). Gravado `2027-01-05`.
- Convenções 20/7–5/8, registro até 19h de 15/8 e propaganda após 15/8 (gravado 16/8 como início): Lei 9.504/1997, arts. 8º, 11 e 36 (Planalto).
- 1º turno 04/10/2026: CSV do TSE (`DT_ELEICAO`) e CF art. 77.
- 2º turno 25/10/2026: Agência Brasil (04/10/2026). Retomada da campanha 05/10, horário gratuito do 2º turno 09/10 a 23/10: Agência Brasil (05/10/2026).
- **Diplomação: não gravada.** A data está só na resolução do calendário eleitoral do TSE (tse.jus.br: 403). Lacuna.
- Não encontrei o número da Resolução TSE do calendário 2026 em fonte acessível.

## 2. Imagens (`imagens.json`)
- **Lula**: Commons `File:Foto_oficial_do_Presidente_da_República_Luiz_Inácio_Lula_da_Silva_(3x4).jpg`, recorte do retrato oficial (Ricardo Stuckert/PR, fev/2023), **CC BY 2.0**. A página do arquivo-mãe no Commons tem `{{FlickreviewR|status=passed|reviewlicense=cc-by-2.0|reviewdate=2023-03-07}}`. O Flickr do Planalto (`flickr.com/photos/palaciodoplanalto/52715235994`) respondeu 403 nesta coleta; a licença foi verificada só pelo registro do Commons e pela revisão automática FlickreviewR.
- **Flávio**: Commons `File:Foto_oficial_do_senador_Flávio_Bolsonaro_(v._AgSen)_(3x4).jpg`, foto oficial do Senado (Agência Senado, 01/02/2019), template `Attribution-AgenciaSenadoBr`. Licença conferida em `https://www12.senado.leg.br/noticias/politica-de-uso`: "A reprodução de matérias e fotografias é livre, desde que não haja descaracterização de conteúdo e mediante a citação da Agência Senado e do autor."
- Ambas: retrato oficial 3x4, baixadas da miniatura de 960 px do Commons e redimensionadas com Pillow para **800×1066 px**, JPEG q85. Sem recorte adicional (para não "descaracterizar" a foto do Senado).
- Assimetria registrada: a foto de Flávio é de 2019; a de Lula, de 2023. Não há retrato oficial de Flávio mais recente com licença verificada nesta coleta.

## 3. Glossário (`glossario.json`, 58 termos)
- Fontes: Glossário Legislativo do Senado (`www12.senado.leg.br/noticias/glossario-legislativo`), legislação no Planalto (CF, CP, CPP, Leis 9.504, 9.613, 12.846, 12.850, 14.208, 4.923, LCs 135 e 200, EC 95), IBGE (API de metadados), Banco Central (dados abertos), Ipeadata (metadados de séries), Banco Mundial (API de indicadores), Inep, PNUD (HDR), INPE (DETER e TerraBrasilis), SEEG.
- Definições redigidas por esta trilha em linguagem neutra, coerentes com o trecho; o `trecho` é sempre literal.
- `rachadinha`: única fonte **secundária** (IstoÉ, descrição da denúncia do MP-RJ). Não há definição em glossário oficial; a definição deixa claro que não é tipo penal.
- `prescricao`: usado o Código Penal (art. 107, IV) em vez do glossário do Senado, que define prescrição no sentido civil.
- `reu`: CPP art. 396 (recebimento da denúncia e citação do acusado); a palavra "réu" não está no trecho.
- `deflacionar`: trecho do Banco Mundial sobre preços constantes (definição genérica).
- `prodes`: trecho do TerraBrasilis (INPE) em inglês; a página do PRODES no site da OBT/INPE exige login.
- **Termos do glossário-base sem fonte, não incluídos**: "pontos percentuais" (sem definição oficial acessível) e "DivulgaCandContas" (tse.jus.br: 403).
- Não acessíveis: glossário do STF (`portal.stf.jus.br/glossario/`: 404), glossário do CNJ (a URL devolveu um JPEG), glossário do BCB (aplicação JS; API 500), páginas do IBGE (`ibge.gov.br`, `educa`, `agenciadenoticias`: 403; a API `servicodados` funciona).

## 4. Choques (`choques.json`, 9)
| id | período | fonte |
|---|---|---|
| boom-commodities | 2003–2011 | ONU/DESA Working Paper 110 (Erten e Ocampo, 2012): preços reais de energia e metais "more than doubled in five years from 2003 to 2008". O recorte 2003–2011 é convenção do briefing; a descrição diz isso. |
| crise-financeira-global | 2008-10 a 2009-03 | CODACE/FGV IBRE, comunicado de 28/12/2009: recessão de 2 trimestres (4T2008 e 1T2009). Datas no Brasil, não do início da crise global (set/2008, quebra do Lehman, sem fonte nesta coleta). |
| recessao-2014-2016 | 2014-04 a 2016-12 | CODACE, comunicado de 30/10/2017 (2T2014–4T2016, 11 trimestres, −8,6% do PIB). |
| crise-hidrica-2014-2015 | 2014–2015 | ANA, Conjuntura dos Recursos Hídricos 2022: seca iniciada em 2012, auge em 2014, reservatórios do Sudeste/São Paulo. O fim em 2015 vem do Encarte Especial sobre a Crise Hídrica (ANA, 2015), que registra restrições de captação em jan/2015 (`snirh.gov.br/.../crisehidrica2014.pdf`); não é a fonte gravada. |
| pandemia-covid-19 | 2020-01-30 a 2023-05-05 | OPAS/OMS, "Histórico da emergência internacional de COVID-19" (ESPII 30/01/2020, pandemia 11/03/2020, fim da ESPII 05/05/2023). |
| crise-hidrica-2021 | 2021 | ANA, Conjuntura 2022 (bacia do Paraná). A MP 1.055/2021 (CREG) foi aberta no Planalto, mas não foi gravada porque o choque tem fonte única. |
| guerra-ucrania | 2022-02-24 | Resolução A/RES/ES-11/1 da Assembleia Geral da ONU (2/3/2022). |
| enchentes-rs-2024 | 2024-05 | Decreto Legislativo nº 36, de 7/5/2024 (Senado, Legislação Federal). |
| tarifas-eua-2025 | 2025-08 | Ordem Executiva 14323 da Casa Branca (30/7/2025): tarifa adicional de 40%, em vigor 7 dias depois; exceções no Anexo I. |
- A pandemia e as enchentes do RS e as tarifas dos EUA não têm `fim`, ou o fim é o declarado pela OMS (pandemia). As reduções de tarifas posteriores a 2025 não foram verificadas.
- Descartados: press.un.org (JS challenge), Reuters/USA Today (401/402), federalregister.gov (CAPTCHA), IMF (403), Agência Brasil de 24/02/2022 (URL não localizada).

## Lacunas
- [eleição] Data da diplomação (Resolução TSE do calendário 2026): tse.jus.br 403 · 2026-10-07.
- [eleição] Número da resolução do calendário eleitoral do TSE: não localizado.
- [imagens] Licença do Flickr do Planalto não reconferida na origem (403); vale o registro do Commons + FlickreviewR.
- [glossário] "pontos percentuais" e "DivulgaCandContas" sem fonte acessível.
- [choques] Início da crise global (set/2008) sem fonte; usado o período da recessão brasileira (CODACE).
- WebSearch indisponível nesta trilha (limite de buscas do turno esgotado). Todas as URLs vieram de navegação direta (índices de sites oficiais, APIs, referências em páginas já abertas).

## Fonte única secundária
- `glossario.json` → `rachadinha` (IstoÉ).
- `eleicao-2026.json` → as datas de 25/10 (2º turno), 05/10 (retomada da campanha) e 09/10–23/10 (horário gratuito) vêm só da Agência Brasil (agência pública). O 2º turno no "último domingo de outubro" também é sustentado pela CF, art. 77 (fonte presente em `fontes[]`).
