---
name: qa-deploy-railway
description: Use when testing, auditing or preparing the Fatos Candidatos site for deployment on Railway — technical, visual and editorial checklists, Lighthouse targets, railway.json, Dockerfile, Node server bound to PORT, curl route checks, deploy README.
---

# QA e deploy no Railway

## Checklist técnico (tudo verde)
```powershell
npm run check; npm run lint; npm test; npm run validate:data; npm run build
npx cross-env PORT=5055 node server.mjs   # em background
npm run check:routes                        # curl/fetch em todas as rotas (200) + /nao-existe (404)
npm run lighthouse                          # mobile, todas as rotas
```
Metas Lighthouse mobile: Performance ≥ 85, Acessibilidade ≥ 95, Boas práticas ≥ 95, SEO ≥ 95. Resultados em `qa/lighthouse/*.json` (ignorado no git) e resumo em `docs/RELATORIO-FINAL.md`.
Lighthouse local: `npx lighthouse <url> --form-factor=mobile --only-categories=performance,accessibility,best-practices,seo --output=json --output-path=qa/lighthouse/<rota>.json --chrome-flags="--headless=new"` (Chrome em `C:/Program Files/Google/Chrome/Application/chrome.exe`; definir `CHROME_PATH` se preciso).

## Checklist visual
`npm run screenshots` → `qa/screenshots/<rota>-<390|1440>-<claro|escuro>.png`. Abrir **cada** imagem (Read) e procurar: sobreposição, texto cortado, tabela estourando (usar `overflow-x:auto` em wrapper com `tabindex="0"` e `role="region"` + `aria-label`), gráfico ilegível, contraste, rótulos colidindo, espaços vazios, imagens quebradas, flash de tema.

## Checklist editorial
Ver `checagem-fatos` e `redacao-editorial`. Toda afirmação com chamada de fonte; status com data; nenhum adjetivo valorativo; simetria; números com unidade e ano; gráficos com fonte.

## Servidor de produção (`server.mjs`)
- Express + compression, `express.static('dist', { extensions: ['html'], maxAge })`: assets com hash (`/_astro/*`) `max-age=31536000, immutable`; HTML `no-cache`.
- 404: enviar `dist/404.html` com status 404.
- Escutar `0.0.0.0` e `process.env.PORT ?? 3000`.
- Headers de segurança: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY` (ou CSP `frame-ancestors 'none'`), `Permissions-Policy` restritiva, CSP compatível com Astro (scripts inline de tema → usar hash ou `'unsafe-inline'` só se inevitável; documentar), `Strict-Transport-Security` (Railway serve HTTPS).
- `/healthz` retorna 200 `ok`.

## `railway.json`
Builder `DOCKERFILE` (RAILPACK aparece como experimental no schema oficial em 2026-10): build reprodutível com Node 22.
```json
{
  "$schema": "https://railway.com/railway.schema.json",
  "build": { "builder": "DOCKERFILE", "dockerfilePath": "Dockerfile" },
  "deploy": { "startCommand": "node server.mjs", "healthcheckPath": "/healthz", "healthcheckTimeout": 60, "restartPolicyType": "ON_FAILURE", "restartPolicyMaxRetries": 5 }
}
```

## `Dockerfile`
Multi-stage `node:22-alpine`: estágio `build` (`npm ci`, `npm run build`), estágio `runtime` (`npm ci --omit=dev`, copiar `dist/` e `server.mjs`), `ENV NODE_ENV=production`, `EXPOSE 3000`, `CMD ["node","server.mjs"]`, usuário `node`. `.dockerignore` com node_modules, dist, research/raw, qa. Variável `SITE_URL` pode ser passada como build arg/variável do serviço para canonical/OG.

## README de deploy
Duas vias: (1) Railway → New Project → Deploy from GitHub repo → selecionar repo → Railway lê `railway.json` → Settings → Networking → Generate Domain. (2) CLI: `railway login`, `railway init`, `railway up`, `railway domain`. Nenhuma variável obrigatória (Railway injeta `PORT`). Opcional: `SITE_URL` para canonical/OG absolutos (usado no build).
