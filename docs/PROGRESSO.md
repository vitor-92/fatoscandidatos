# PROGRESSO
Formato: `- [ ] ID — tarefa`; ao concluir: `- [x] ID — tarefa (AAAA-MM-DD HH:MM)`

## Fase 0 — Infra e skills
- [x] F0.1 gitignore, README mínimo, DECISOES, LACUNAS, PROGRESSO (2026-10-07 04:52)
- [x] F0.2 skills: fontes-primarias-br, checagem-fatos, dados-economicos-br, analise-comparativa-governos, redacao-editorial, design-sistema-site, dataviz-eleitoral, qa-deploy-railway (2026-10-07 05:00)
- [x] F0.3 scaffold Astro + deps + estrutura + scripts npm (2026-10-07 05:04)
- [x] F0.4 server.mjs, railway.json, Dockerfile, teste local com PORT (2026-10-07 05:05)
- [x] F0.5 layout base, home provisória, 404, robots, sitemap (2026-10-07 05:05)

## Fase 1 — Pesquisa
- [x] T1 Lula trajetória (>= 40) (2026-10-07 05:50; lacunas em research/T1-*.md)
- [x] T2 Flávio trajetória (>= 40) (2026-10-07 05:52; lacunas em research/T2-*.md)
- [x] T3 Lula jurídico (2026-10-07 05:49; lacunas em research/T3-*.md)
- [x] T4 Flávio jurídico (2026-10-07 05:46; lacunas em research/T4-*.md)
- [x] T5 séries econômicas (>= 15) (2026-10-07 05:35) (28 séries por API; notas em research/T5-series.md)
- [x] T6 séries sociais, ambiente, segurança (>= 10) (2026-10-07 05:47) (13 séries; matrículas do ensino superior ficou de fora)
- [x] T7 planos TSE + 20 posições por candidato (2026-10-07 05:55; lacunas em research/T7-*.md)
- [x] T8 governos: o que fizeram (>= 25 cada) (2026-10-07 05:56; lacunas em research/T8-*.md)
- [x] T9 eleição 2026, imagens licenciadas, glossário (2026-10-07 05:52)

## Fase 2 — Verificação
- [x] F2.1 validate:data limpo (2026-10-07 05:58)
- [x] F2.2 re-verificação de 20% (2026-10-07 06:25) (3 revisores: Flávio, Lula, contexto; amostra 20% com falha > 5% levou a revisão de 100% em fatos/jurídico Flávio, fatos/posições Lula, governos; todas as fontes reabertas; relatórios research/F22-*.md)
- [x] F2.3 status jurídico confirmado em fonte de 2026 (2026-10-07 06:25) (status com data da fonte mais recente; casos em andamento confirmados em fontes de 2026; encerrados com data da decisão final; pendências em LACUNAS)
- [x] F2.4 auditoria de simetria (2026-10-07 06:04) (tabela em docs/DECISOES.md)
- [x] F2.5 somatórias + texto de metodologia (2026-10-07 05:30) (docs/AGREGADOS.md; página /justica)
- [x] F2.6 check:links >= 95% (2026-10-07 06:06) (99,5% ok ou arquivadas; docs/LINKS.md)

## Fase 3 — Dados
- [x] F3.1 schemas Zod (2026-10-07 05:10)
- [x] F3.2 fetch-series (2026-10-07 05:35)
- [x] F3.3 validate, check-links, aggregates + testes (2026-10-07 05:45)
- [x] F3.4 mandatos + utilitários (2026-10-07 05:10)

## Fase 4 — Site
- [x] F4.1 design system (2026-10-07 05:20)
- [x] F4.2 componentes (2026-10-07 05:40)
- [x] F4.3 páginas (uma linha por rota da seção 14.1)
  - [x] / (2026-10-07 05:40)
  - [x] /flavio-bolsonaro (2026-10-07 05:40)
  - [x] /lula (2026-10-07 05:40)
  - [x] /comparar (2026-10-07 05:40)
  - [x] /economia (2026-10-07 05:40)
  - [x] /desenvolvimento (2026-10-07 05:40)
  - [x] /justica (2026-10-07 05:40)
  - [x] /planos-de-governo (2026-10-07 05:40)
  - [x] /posicoes (2026-10-07 05:40)
  - [x] /linha-do-tempo (2026-10-07 05:40)
  - [x] /eleicao-2026 (2026-10-07 05:40)
  - [x] /fontes (2026-10-07 05:40)
  - [x] /metodologia (2026-10-07 05:40)
  - [x] /sobre (2026-10-07 05:40)
  - [x] /404 (2026-10-07 05:40)
- [x] F4.4 gráficos (2026-10-07 05:40)
- [x] F4.5 OG e SEO (2026-10-07 05:44)
- [x] F4.6 performance (2026-10-07 06:04)

## Fase 5 — QA
- [x] F5.1 técnico + Lighthouse (2026-10-07 06:00) (check, lint, test, validate, build verdes; Lighthouse em docs/LIGHTHOUSE.md)
- [x] F5.2 screenshots revisadas (2026-10-07 05:56) (todas as rotas 390/1440 claro/escuro; sem overflow horizontal; correções de eixo, tabelas e rótulos)
- [x] F5.3 revisão editorial (0 alta) (2026-10-07 07:10; 1ª rodada 21 ALTA, corrigidos; 2ª rodada: 0 ALTA — research/F53-revisao-editorial-rodada2.md)
- [x] F5.4 code-review, simplify, security-review (2026-10-07 06:15) (code-review medium 2×, correções aplicadas; simplify coberto pela revisão; security-review manual — skill exige origin/HEAD)

## Fase 6 — Deploy e relatório
- [x] F6.1 ship-gate (2026-10-07 06:28) (docs/SHIP-GATE.md: CLEAR TO SHIP)
- [x] F6.2 README de deploy (2026-10-07 06:18)
- [x] F6.3 RELATORIO-FINAL (2026-10-07 07:15) (docs/RELATORIO-FINAL.md)
- [x] F6.4 release v1.0.0 + stop do loop (2026-10-07 07:16) (release v1.0.0; push desligado por PUSH_PARA_ORIGIN = nao)

## Critérios de aceite (briefing §15) — 2026-10-07
- [x] check, lint, test, validate:data, build verdes; check:links 99,0% (restante em docs/LINKS.md e LACUNAS)
- [x] Fatos: Flávio 84, Lula 67 (≥ 40); casos jurídicos encontrados com registro de lacunas; 20 posições com evidência por candidato; planos do TSE extraídos
- [x] 41 séries (≥ 25) com gráfico, tabela por mandato e leitura
- [x] 100% dos fatos com fonte verificada e trecho; 100% dos casos com status datado
- [x] Re-verificação F2.2 aprovada (revisão de 100% onde a amostra falhou); simetria F2.4 registrada
- [x] Revisão editorial: 0 ALTA na 2ª rodada
- [x] Lighthouse mobile: todas as rotas com desempenho ≥ 87, acessibilidade/boas práticas/SEO 100
- [x] Screenshots 390/1440 claro/escuro revisadas
- [x] Servidor com PORT: todas as rotas 200, 404 funciona (também no container)
- [x] railway.json, Dockerfile, README de deploy; ship-gate CLEAR TO SHIP
- [x] RELATORIO-FINAL escrito; PROGRESSO 100%; release v1.0.0
