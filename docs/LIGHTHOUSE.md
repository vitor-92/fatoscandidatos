# Lighthouse (mobile)

Executado em 2026-10-07 14:17 UTC contra http://localhost:5055. Metas: desempenho ≥ 85, acessibilidade ≥ 95, boas práticas ≥ 95, SEO ≥ 95.

| Rota | Desempenho | Acessibilidade | Boas práticas | SEO | Metas |
|---|---|---|---|---|---|
| / | 100 | 100 | 100 | 100 | ok |
| /justica | 100 | 100 | 100 | 100 | ok |
| /flavio-bolsonaro | 89 | 100 | 100 | 100 | ok |
| /lula | 87 | 100 | 100 | 100 | ok |
| /economia | 97 | 100 | 100 | 100 | ok |

## Auditorias abaixo de 0,9 por rota

- /: Use efficient cache lifetimes; Improve image delivery; Network dependency tree; Render-blocking requests
- /justica: Network dependency tree; Render-blocking requests
- /flavio-bolsonaro: Cumulative Layout Shift; Avoid large layout shifts; Use efficient cache lifetimes; Layout shift culprits; Improve image delivery; Network dependency tree; Render-blocking requests
- /lula: Cumulative Layout Shift; Avoid large layout shifts; Use efficient cache lifetimes; Layout shift culprits; Improve image delivery; Network dependency tree; Render-blocking requests
- /economia: Cumulative Layout Shift; Avoid large layout shifts; Layout shift culprits; Network dependency tree; Render-blocking requests
