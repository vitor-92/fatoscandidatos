# Lighthouse (mobile)

Executado em 2026-10-07 09:07 UTC contra http://localhost:5055. Metas: desempenho ≥ 85, acessibilidade ≥ 95, boas práticas ≥ 95, SEO ≥ 95.

| Rota | Desempenho | Acessibilidade | Boas práticas | SEO | Metas |
|---|---|---|---|---|---|
| / | 100 | 100 | 100 | 100 | ok |
| /economia | 97 | 100 | 100 | 100 | ok |
| /linha-do-tempo | 100 | 100 | 100 | 100 | ok |
| /justica | 100 | 100 | 100 | 100 | ok |

## Auditorias abaixo de 0,9 por rota

- /: Use efficient cache lifetimes; Improve image delivery; Network dependency tree; Render-blocking requests
- /economia: Cumulative Layout Shift; Avoid large layout shifts; Layout shift culprits; Network dependency tree; Render-blocking requests
- /linha-do-tempo: Network dependency tree; Render-blocking requests
- /justica: Network dependency tree; Render-blocking requests
