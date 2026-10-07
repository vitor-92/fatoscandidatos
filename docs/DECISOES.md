# DECISÕES

Formato: `AAAA-MM-DD · decisão · motivo`

- 2026-10-07 · Stack Astro (SSG sobre Vite) + ilhas React + Tailwind + Recharts · HTML pré-renderizado com OG por página (briefing §0).
- 2026-10-07 · RESPONSAVEL e CONTATO mantidos como placeholders `{{PREENCHER}}` · usuário não preencheu antes de iniciar; regra §0 manda seguir e listar no relatório final.
- 2026-10-07 · PUSH_PARA_ORIGIN = nao · valor padrão do briefing; commits ficam locais.
- 2026-10-07 · Cores de candidato: Flávio laranja `#eb6834`/`#d95926`, Lula violeta `#4a3aa7`/`#9085e9` · neutras em relação a PT (vermelho) e PL/bolsonarismo (azul, verde-amarelo); par validado pelo validador do skill dataviz (CVD ΔE ≥ 26 nos dois modos). Governo Jair Bolsonaro usa a cor do Flávio e governos Lula a do Lula nos gráficos.
- 2026-10-07 · Ordem de exibição: Flávio Bolsonaro primeiro, Lula segundo · critério neutro: ordem alfabética do nome de urna.
- 2026-10-07 · 2016 atribuído a Dilma II nas médias anuais; Temer = 2017–2018 · Dilma governou 8 dos 12 meses.
- 2026-10-07 · Skills do projeto escritos direto, sem o fluxo interativo do write-a-skill · fluxo exige perguntas ao usuário (proibido pela regra 8); formato seguido: frontmatter name/description "Use when", ≤ 100 linhas, detalhes em references/.
- 2026-10-07 · Fatos de "o que cada governo fez" (T8) em `src/data/fatos/governos.json` com campo `governo` (lula_1, lula_2, lula_3, bolsonaro) em vez de `candidato` · governo Jair Bolsonaro não é fato pessoal do Flávio; schema próprio evita atribuição errada.
- 2026-10-07 · Servidor de produção Express + compression com healthcheck `/healthz` · Railway exige processo escutando PORT; Astro SSG gera só estáticos.
- 2026-10-07 · railway.json com builder DOCKERFILE · schema oficial marca RAILPACK como experimental; Dockerfile multi-stage dá build reprodutível com Node 22.
- 2026-10-07 · INSS (Operação Sem Desconto): totais anuais de descontos associativos (CGU) ficam só no texto, sem entrar nas somatórias, nos dois lados · são totais de descontos (autorizados ou não), não valor fraudado; o lado do governo Bolsonaro também não tem valor do período; mantido só o bloqueio de R$ 1 bi (ato de 2025).
- 2026-10-07 · Assimetria aceita na categoria 'posicao' dos fatos (Flávio ~40, Lula ~15) · Flávio tem votos nominais registrados um a um no Senado; Lula, como presidente, não vota — suas posições vêm de atos de governo (em posicoes/lula.json) e declarações. As 20 pautas de /posicoes têm evidências para os dois lados.
- 2026-10-07 · Fotos dos candidatos reduzidas para 448 px de largura (exibidas a até 112 px) · desempenho; licenças e créditos inalterados.

## Auditoria de simetria (F2.4) — 2026-10-07

| Categoria | Flávio: fatos / fontes primárias | Lula: fatos / fontes primárias | Diferença de fatos |
|---|---|---|---|
| biografia | 9 / 12 | 5 / 6 | 44% |
| carreira | 14 / 24 | 18 / 21 | 22% |
| realizacao | 10 / 23 | 28 / 34 | 64% |
| posicao | 40 / 71 | 15 / 3 | 62% |
| controversia | 6 / 3 | 3 / 0 | 50% |
| eleicao_2026 | 5 / 7 | 4 / 5 | 20% |
| jurídico (pessoal) | 3 | 15 | — |
| jurídico (governo) | 6 | 4 | — |
| jurídico (partido) | 0 | 0 | — |
| jurídico (familia_entorno) | 6 | 1 | — |
| pautas com evidência (de 20) | 20 (61 evidências) | 20 (64 evidências) | — |
| governos (itens) | Bolsonaro 29 | Lula I 18 · Lula II 21 · Lula III 31 | — |

Justificativas para diferenças acima de 30%:
- **realizacao**: Lula exerceu três mandatos presidenciais (leis, programas); Flávio foi parlamentar — nenhum projeto de sua autoria como primeiro autor virou lei (Senado, dados abertos); entram relatorias que viraram lei. A atuação equivalente do lado Flávio aparece em votos (categoria posicao) e cargos (carreira).
- **posicao**: Flávio tem votos nominais registrados um a um no Senado; Lula, como presidente, não vota. As 20 pautas de /posicoes têm evidências para os dois lados.
- **jurídico pessoal**: Lula foi alvo de mais investigações e ações (Lava Jato e desdobramentos); todos os casos pessoais encontrados nas fontes estão listados para os dois. Casos de contexto (governo, família) existem para os dois lados com o mesmo critério.
- **biografia/controvérsia**: diferenças pequenas em números absolutos.
- 2026-10-07 · Revisão de segurança feita manualmente (skill security-review exige origin/HEAD, inexistente com push desligado): npm audit 0 vulnerabilidades; sem segredos no repositório; sem set:html/innerHTML; links externos com rel=noopener; CSP por página com hashes (Astro security.csp) + frame-ancestors no header; headers nosniff, HSTS, Referrer-Policy, Permissions-Policy, COOP; path traversal retorna 404; container roda como usuário node.
- 2026-10-07 · Regra única de somatória pessoal (revisão editorial F5.3): o valor alegado é o que a acusação vincula aos crimes imputados ao candidato no caso em que ele foi denunciado/réu, inclusive vantagens destinadas a terceiros/partido em benefício dele e o total de esquema que a acusação diz que ele liderou; moeda estrangeira fica fora das somas · o critério anterior ("total de esquema nunca é atribuído") era aplicado de forma diferente nos dois lados. Regras completas em research/REGRAS-CORRECAO-F53.md.
- 2026-10-07 · Pandemia de Covid-19 anotada com as datas da OMS (30/01/2020 a 05/05/2023), não 2020–2021 do briefing · a fonte oficial define o período; nos gráficos só aparece o marco de início.
- 2026-10-07 · Destaques da home passam a 8 indicadores em pares por área (PIB e dívida; inflação e resultado primário; desemprego e extrema pobreza; desmatamento e homicídios) · regra anti-cherry-picking (revisão editorial A2).
- 2026-10-07 · Fatos abaixo do limiar de evidência (sem fonte primária e com um só veículo secundário) ficam publicados com o selo visível "Fonte única", calculado automaticamente no card · são, em sua maioria, declarações noticiadas por um veículo de referência (6 do lado Flávio, 9 do lado Lula na data); remover só parte deles criaria assimetria, e o selo dá transparência. Lista em docs/RELATORIO-FINAL.md.
