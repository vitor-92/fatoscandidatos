# Fatos Candidatos

Site comparativo, factual e com fontes sobre os dois candidatos ao 2º turno da eleição presidencial de 2026: **Flávio Bolsonaro (PL)** e **Luiz Inácio Lula da Silva (PT)**.

Reúne trajetória, atuação pública, processos e investigações (com situação jurídica datada e somatória de valores por tipo), indicadores econômicos e sociais dos governos Lula e Jair Bolsonaro comparados em séries de 1995 a 2026, planos de governo registrados no TSE e posições em 20 pautas. Cada informação traz a fonte, a data de publicação e a data de acesso.

Projeto independente, sem vínculo com partidos ou candidatos. Não é propaganda eleitoral.

## Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Resumo, destaques dos governos comparados, situação na Justiça |
| `/flavio-bolsonaro`, `/lula` | Perfil: trajetória, realizações/atuação, votos e declarações, controvérsias, Justiça, plano de governo, eleição |
| `/comparar` | Números dos governos, o que cada governo fez por área, posições por tema |
| `/economia`, `/desenvolvimento` | Séries com mandatos sombreados, tabela por mandato, leitura e fonte |
| `/justica` | Casos pessoais e de contexto, linha do tempo, somatórias |
| `/planos-de-governo`, `/posicoes` | Planos do TSE com citação e página; 20 pautas com evidências |
| `/linha-do-tempo`, `/eleicao-2026` | Cronologia filtrável; calendário, chapas e 1º turno |
| `/fontes`, `/metodologia`, `/sobre` | Bibliografia completa, critérios e política de correções |

## Stack

- [Astro](https://astro.build) 7 (geração estática, construído sobre Vite) com ilhas React apenas nos gráficos
- TypeScript estrito, Tailwind CSS 4, Recharts, Zod (validação de todos os dados no build), Vitest
- Servidor de produção: Express + compression servindo `dist/` (necessário porque o Railway espera um processo escutando `PORT`)
- CSP por página com hashes gerada no build (`security.csp` do Astro)

## Rodar localmente

Requer Node.js 22.12 ou superior.

```bash
npm ci
npm run dev          # desenvolvimento em http://localhost:4321
npm run build        # gera dist/
npm start            # serve dist/ em http://localhost:3000 (ou $PORT)
```

## Scripts

| Comando | O que faz |
|---|---|
| `npm run check` | `astro check` + `tsc` |
| `npm run lint` | ESLint |
| `npm test` | Testes (Vitest) |
| `npm run validate:data` | Valida todos os JSON de `src/data` (schema, fontes, datas, termos valorativos, simetria) |
| `npm run fetch:series` | Recoleta as séries via APIs (BCB, IBGE/SIDRA, Ipeadata, Banco Mundial) |
| `npx tsx scripts/series-manual.ts` | Regenera séries sem API a partir dos brutos em `research/raw/series/` |
| `npm run aggregates` | Recalcula as somatórias jurídicas e grava `docs/AGREGADOS.md` |
| `npm run check:links` | Testa todas as URLs citadas (com fallback no Wayback) e grava `docs/LINKS.md` |
| `npx tsx scripts/verify-trechos.ts` | Reabre as fontes e confere se cada trecho citado aparece na página |
| `npm run check:routes` | Com o servidor rodando: todas as rotas 200 e 404 com página |
| `npm run screenshots` | Capturas 390/1440 px, claro/escuro, em `qa/screenshots/` |
| `npm run lighthouse` | Lighthouse mobile em todas as rotas, grava `docs/LIGHTHOUSE.md` |

Os comandos que recebem `--base` usam `http://localhost:5055` por padrão. No Git Bash do Windows, prefixe com `MSYS_NO_PATHCONV=1` ao passar rotas como `/`.

## Dados

Tudo fica em `src/data`, em JSON validado por Zod (`src/lib/schemas.ts`). O build falha se algum dado for inválido.

| Arquivo | Conteúdo |
|---|---|
| `fatos/flavio.json`, `fatos/lula.json` | Fatos por candidato (biografia, carreira, realização, posição, controvérsia, eleição) |
| `fatos/governos.json` | O que cada governo fez (Lula I, II, III e Bolsonaro) |
| `juridico/*.json` | Casos jurídicos com status, linha do tempo, valores e fontes |
| `posicoes/*.json`, `planos/*.json` | 20 pautas com evidências; trechos dos planos do TSE |
| `series/*.json` | Séries de indicadores |
| `mandatos.json`, `choques.json`, `eleicao-2026.json`, `glossario.json`, `imagens.json` | Contexto |

### Como adicionar ou corrigir um fato

1. Abra a fonte e copie um trecho literal (até 300 caracteres) que sustente o fato.
2. Acrescente o objeto no arquivo certo seguindo o formato de `docs/BRIEFING.md` (seção 11) e os exemplos existentes. Toda fonte precisa de `url`, `veiculo`, `titulo`, `tipo`, `data_acesso` e `trecho`.
3. Para casos jurídicos, use a taxonomia de status (seção 12 do briefing) e atualize `status_atualizado_em`.
4. Rode `npm run validate:data` e `npm run build`.

### Atualizar as séries

```bash
npm run fetch:series      # séries por API
npm run build
```

## Publicar no Railway

O repositório já traz `railway.json` (builder `DOCKERFILE`, healthcheck em `/healthz`) e um `Dockerfile` multi-stage com Node 22.

**Pelo painel**
1. Envie o repositório para o GitHub (`git push`).
2. No Railway: **New Project → Deploy from GitHub repo** e escolha o repositório. O `railway.json` é lido automaticamente.
3. Opcional: em **Variables**, defina `SITE_URL` com o domínio final (ex.: `https://fatoscandidatos.up.railway.app`) para que canonical, Open Graph e sitemap usem o endereço certo. Sem ela, o build usa `https://fatoscandidatos.up.railway.app`.
4. Em **Settings → Networking**, clique em **Generate Domain** (ou configure um domínio próprio).
5. Abra o domínio e confira `/healthz`.

**Pela CLI**
```bash
railway login
railway init          # cria o projeto
railway up            # envia e faz o deploy
railway domain        # gera o domínio público
```

Variáveis de ambiente: nenhuma obrigatória. O Railway injeta `PORT`. `SITE_URL` é opcional (ver acima). Se mudar o domínio, atualize também `public/robots.txt`.

## Antes de publicar

- Preencha **responsável** e **contato** em `src/lib/site.ts` (página Sobre). A legislação eleitoral veda o anonimato em manifestações na internet.
- Leia `docs/RELATORIO-FINAL.md`, em especial os itens para revisão humana.

## Documentação do projeto

- `docs/BRIEFING.md` — especificação
- `docs/PROGRESSO.md`, `docs/DECISOES.md`, `docs/LACUNAS.md` — estado, decisões e lacunas
- `docs/RELATORIO-FINAL.md` — entrega e itens para revisão humana
- `research/` — notas de pesquisa por trilha e arquivos brutos
- `.claude/skills/` — skills usados para pesquisa, checagem, redação, design, dataviz e QA

## Licenças

Textos e dados organizados pelo projeto: [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/deed.pt-br). Código: MIT. Imagens: licença indicada em `src/data/imagens.json` e junto a cada uma. Documentos e dados de terceiros pertencem às respectivas fontes.
