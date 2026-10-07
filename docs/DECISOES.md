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
