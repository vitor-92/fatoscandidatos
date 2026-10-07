# Ship gate (pré-deploy)

Executado em 2026-10-07 com o skill `ship-gate`.

**Stack detectada:** Astro 7 (estático) + ilhas React · servidor Express · deploy Railway (Dockerfile). Sem banco de dados, sem autenticação, sem IA/LLM, sem formulários, sem cookies.

## Resultado por categoria

| Categoria | Resultado |
|---|---|
| Segurança (SEC) | PASS: sem segredos no repositório e sem `.env` versionado (`.env*` no `.gitignore`); CSP por página com hashes no build (`security.csp`) + `frame-ancestors 'none'` no header; HSTS, `nosniff`, `Referrer-Policy`, `Permissions-Policy`, COOP; sem `eval`/`innerHTML`/`set:html`; URLs de fontes restritas a http(s) pelo schema; *path traversal* retorna 404. SKIP: autenticação, CSRF, senhas, JWT, cookies, upload, rate limiting (não há endpoints que alteram estado). |
| Banco de dados (DB) | SKIP: não há banco. |
| Código (CODE) | PASS: lockfile versionado; sem versões curinga; TypeScript estrito; sem `eslint-disable`; `npm audit` sem vulnerabilidades; único `console.log` é a mensagem de inicialização do servidor (desejada em logs do Railway). Sem TODO/FIXME (a busca casou só a palavra "todos"). |
| Dependências (DEP) | PASS: sem dependências por URL/git; `npm audit` 0; script de instalação só do `esbuild` (aprovado explicitamente); imagem de produção instala só `express` e `compression`. |
| IA (AI) | SKIP. |
| Deploy (DEPLOY) | PASS: `/healthz` configurado no `railway.json`; build Docker testado localmente (imagem de 246 MB; todas as rotas 200; 404 com página); processo reinicia em falha (`restartPolicyType: ON_FAILURE`). MANUAL: ver abaixo. |
| Frontend (FE) | PASS: título, descrição, Open Graph e Twitter por página; canonical; favicon; 404 personalizada (noindex); `robots.txt` e sitemap; imagens com `alt`; fotos reduzidas; Lighthouse mobile ≥ 86 desempenho e 100 em acessibilidade/boas práticas/SEO em todas as rotas. Sem analytics por decisão do projeto (sem rastreadores). |
| Observabilidade (OBS) | ADVISORY: sem monitoramento de erros (site estático, sem backend de dados). Logs do Railway capturam a saída do servidor. |

## Itens manuais (para o responsável confirmar no Railway)

- [ ] HTTPS: o Railway emite certificado automaticamente para o domínio gerado; confirmar após o deploy.
- [ ] Variáveis: nenhuma obrigatória; opcional `SITE_URL` com o domínio final.
- [ ] Rollback: no Railway, *Deployments → (deploy anterior) → Redeploy*; ou `git revert` + push.
- [ ] Teste após deploy: abrir `/healthz` e as rotas principais; rodar `npm run check:routes -- --base https://<domínio>`.
- [ ] Monitoramento de disponibilidade (opcional): healthcheck do Railway já reinicia o serviço; um monitor externo (ex.: UptimeRobot) pode alertar quedas.
- [ ] Preencher responsável e contato em `src/lib/site.ts` antes de publicar.

## Veredito

**CLEAR TO SHIP** — nenhum item crítico ou alto pendente nas checagens automáticas. Itens manuais acima dependem do painel do Railway e do responsável.
