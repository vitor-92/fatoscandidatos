# Relatório final — Fatos Candidatos v1.0.0

Data: 7 de outubro de 2026. Construído de forma autônoma a partir de `docs/BRIEFING.md`.

## 1. O que foi entregue

Site estático (Astro 7 + ilhas React) que compara Flávio Bolsonaro (PL) e Lula (PT), candidatos ao 2º turno de 25 de outubro de 2026, com fonte em cada informação. Pronto para publicar no Railway: `railway.json` (builder Dockerfile, healthcheck `/healthz`), `Dockerfile` multi-stage testado localmente (imagem de 246 MB) e servidor Express que escuta `PORT`.

### Páginas

| Rota | Conteúdo |
|---|---|
| `/` | Cartões dos candidatos, 8 destaques de governos em pares por área, situação na Justiça com data, atalhos |
| `/flavio-bolsonaro`, `/lula` | Trajetória, realizações/atuação, votos e declarações, controvérsias, Justiça, plano de governo, eleição |
| `/comparar` | Indicadores por governo com fonte, o que cada governo fez por área (99 itens), posições por tema |
| `/economia` | 21 séries econômicas, cada uma com gráfico de 1995 em diante com mandatos sombreados, tabela por mandato, leitura e fonte |
| `/desenvolvimento` | 20 séries sociais, ambientais e de segurança no mesmo formato |
| `/justica` | Casos pessoais e de contexto, status datado, linha do tempo, somatórias por tipo e escopo, taxonomia |
| `/planos-de-governo` | Trechos literais dos planos registrados no TSE, por tema, com página |
| `/posicoes` | 20 pautas, com evidências (voto, ato de governo, projeto, decisão, declaração, plano) |
| `/linha-do-tempo` | Cronologia unificada com filtro por candidato e categoria |
| `/eleicao-2026` | Calendário, chapas, resultado oficial do 1º turno (TSE, 100% das seções) |
| `/fontes`, `/metodologia`, `/sobre` | Bibliografia completa, critérios, política de correções |
| `/404` | Página de erro com navegação |

### Números

Atualizado após a rodada 3 de pesquisa (busca na web restabelecida).

| Item | Flávio Bolsonaro | Lula |
|---|---|---|
| Fatos verificados | 95 | 67 |
| Casos na Justiça — pessoais | 14 | 29 |
| Casos na Justiça — contexto (governo, partido, família) | 12 | 7 |
| Pautas com posição documentada (de 20) | 20 (73 evidências) | 20 (83 evidências) |
| Plano de governo: temas / trechos | 21 / 70 | 21 / 66 |
| Fontes distintas (fatos, casos, posições) | 278 | 280 |
| Fatos com selo "Fonte única" | 0 | 0 |

Outros: 99 itens sobre o que cada governo fez (Lula I 18, Lula II 21, Bolsonaro 29, Lula III 31) · 43 séries de indicadores com gráfico e tabela · 63 termos no glossário · 9 choques anotados.

Situação dos casos pessoais (fonte mais recente em cada card):
- **Flávio (14):** 7 investigado (Inq 5070 "Dark Horse"/Banco Master; inquérito originado na CPI da Pandemia; Inq 5045 por suposta calúnia contra Lula; AIJE de 2022 sobre desinformação; AIJEs de 2026 sobre o discurso em Barretos, a rede de publicações conjuntas e a suposta interferência estrangeira) · 6 arquivado (rachadinha; inquérito eleitoral sobre declaração de bens; notícias-crime sobre uso da Abin/GSI/Receita; imóveis em dinheiro vivo; queixa-crime por injúria; representação por desobediência) · 1 improcedente (ação popular do financiamento do BRB).
- **Lula (29):** 17 arquivado · 4 prescrito (triplex, sítio, nomeação para a Casa Civil, Lei de Segurança Nacional de 1980) · 3 absolvido · 3 investigado (Portugal Telecom, sem informação pública depois de 2017; AIJEs de 2026 sobre o desfile de Carnaval e o uso da estrutura do governo) · 2 improcedente (AIJEs de 2022; dossiê de 2006).

Critério de inclusão, igual para os dois: procedimento em que o candidato figurou formalmente como investigado, indiciado, denunciado ou réu, inclusive petições e notícias-crime autuadas e decididas (`research/CRITERIO-CASOS-PESSOAIS.md`). Pedidos sem autuação nem decisão ficam de fora e estão listados nas notas `research/R3-justica-*.md` e `research/R3b-justica-flavio-simetria.md`.

## 2. Verificação e qualidade

| Verificação | Resultado |
|---|---|
| `npm run check` (astro check + tsc) | 0 erros |
| `npm run lint` | 0 problemas |
| `npm test` | 16 testes passando |
| `npm run validate:data` | 0 erros (7 avisos de trechos com mais de 300 caracteres, mantidos por serem literais) |
| `npm run build` | 15 páginas |
| `npm run check:routes` (servidor e container) | 14 rotas com 200, mais `/healthz`, sitemap, robots e imagem OG; 404 com página |
| `npm run check:links` | 99,0% ok ou arquivadas (624 de 630; 6 bloqueiam acesso automatizado) — `docs/LINKS.md` |
| Re-verificação F2.2 | 3 revisores independentes; a amostra de 20% exigiu revisão de 100% em vários arquivos. Todas as fontes de fatos e casos foram reabertas e todos os trechos conferidos — `research/F22-*.md` |
| Verificação automática de trechos | `scripts/verify-trechos.ts` reabre cada URL e procura o trecho literal |
| Auditoria de simetria F2.4 | Tabela e justificativas em `docs/DECISOES.md` |
| Revisão editorial F5.3 | 1ª rodada: 21 ALTA, 49 MÉDIA, 28 BAIXA; 2ª rodada: **0 ALTA** — `research/F53-*.md` |
| Revisão de código | Skill `code-review` em duas rodadas, correções aplicadas |
| Segurança | `npm audit` 0; CSP por página com hashes; headers; sem segredos — `docs/DECISOES.md` |
| Ship gate | CLEAR TO SHIP — `docs/SHIP-GATE.md` |
| Screenshots | 56 capturas (14 rotas × 390/1440 × claro/escuro), sem overflow horizontal, revisadas |

### Lighthouse (mobile)

| Rota | Desempenho | Acessibilidade | Boas práticas | SEO |
|---|---|---|---|---|
| / | 100 | 100 | 100 | 100 |
| /flavio-bolsonaro | 89 | 100 | 100 | 100 |
| /lula | 87 | 100 | 100 | 100 |
| /comparar | 90 | 100 | 100 | 100 |
| /economia | 97 | 100 | 100 | 100 |
| /desenvolvimento | 98 | 100 | 100 | 100 |
| /justica | 100 | 100 | 100 | 100 |
| /planos-de-governo | 100 | 100 | 100 | 100 |
| /posicoes | 100 | 100 | 100 | 100 |
| /linha-do-tempo | 100 | 100 | 100 | 100 |
| /eleicao-2026 | 100 | 100 | 100 | 100 |
| /fontes | 100 | 100 | 100 | 100 |
| /metodologia | 100 | 100 | 100 | 100 |
| /sobre | 100 | 100 | 100 | 100 |

## 3. Itens para revisão humana (priorizados)

**Antes de publicar**
1. **Responsável e contato:** preencher `responsavel` e `contato` em `src/lib/site.ts`. Hoje a página Sobre mostra `{{PREENCHER}}`. A legislação eleitoral veda o anonimato.
2. **Domínio:** depois de gerar o domínio no Railway, defina `SITE_URL` e atualize `public/robots.txt`, para que canonical, Open Graph e sitemap usem o endereço certo.

**Situações jurídicas que podem mudar até o 2º turno**
3. Flávio: Inq 5070 (Banco Master) sem denúncia; inquérito originado na CPI da Pandemia (número do inquérito derivado não confirmado); Inq 5045; três AIJEs de 2026 e a de 2022 em andamento.
4. Lula: AIJEs de 2026 (desfile de Carnaval; uso da estrutura do governo) em andamento; Portugal Telecom sem informação pública posterior a agosto de 2017 (marcado como contestado).
5. Contexto: joias de Jair Bolsonaro (sem decisão sobre o arquivamento na Pet 11.645), Milton Ribeiro (investigado em 15/08/2025), Juscelino Filho (recebimento da denúncia não confirmado).

**Decisões editoriais para revisar**
6. Representação de 2020 à PGR por desobediência (Flávio): incluída como caso pessoal por ser procedimento do Ministério Público, embora sem autuação no STF.
7. Petições sem decisão (Flávio: Pets 11.499, 14.817, 16.292, 16.727; Lula: queixa de 2024 e notícia-crime do Carnaval) ficaram de fora pelo critério; entram quando houver decisão.
8. Casos de família: Flávio tem 6 (Jair, Eduardo, Carlos); Lula tem 3 (Fábio Luís em 2019 e 2026; três filhos por sonegação). Um caso privado de Luís Cláudio não foi incluído.
9. Pets 4572 e 3434 (Lula) e a ADI 3510 como crítica a Lula I têm fonte aberta e ficaram de fora; podem entrar se você preferir.

**Fontes e conteúdo**
10. Nenhum fato está mais abaixo do limiar de evidência. Algumas declarações continuam sem fonte primária (vídeo ou transcrição oficial), com dois veículos independentes.
11. Séries: cobertura vacinal só até 2022 (depois só há painel sem download e com outra base de cálculo); carga tributária bruta do Tesouro começa em 2010; matrículas no ensino superior vão até 2024 (Censo 2025 ainda não publicado); EMBI+ até 2024.
12. Outras lacunas em `docs/LACUNAS.md` e nas notas `research/R3-*.md`.

## 4. Publicar no Railway (5 passos)

1. Preencha responsável e contato em `src/lib/site.ts`, rode `npm run build` e faça commit.
2. `git push` para `https://github.com/vitor-92/fatoscandidatos` (o loop não fez push, `PUSH_PARA_ORIGIN = nao`).
3. No Railway: **New Project → Deploy from GitHub repo** e escolha o repositório. O `railway.json` e o `Dockerfile` são usados automaticamente.
4. **Settings → Networking → Generate Domain**. Opcional: em **Variables**, `SITE_URL=https://<domínio>`, depois **Redeploy**.
5. Confira `https://<domínio>/healthz` e rode `npm run check:routes -- --base https://<domínio>`.

Alternativa por CLI: `railway login`, `railway init`, `railway up`, `railway domain`.

## 5. Manter atualizado até 25 de outubro de 2026

- **Diariamente**, conferir os casos em andamento: Inq 5070, inquérito da CPI, Inq 5045 e AIJEs (Flávio); AIJEs de 2026 e Portugal Telecom (Lula). Atualize `status`, `status_atualizado_em` e `linha_do_tempo` em `src/data/juridico/*.json`.
- **A cada novo fato**, seguir o roteiro do README:
  1. abrir a fonte;
  2. copiar o trecho literal;
  3. acrescentar o item no JSON;
  4. rodar `npm run validate:data` e `npm run build`.
- **Semanalmente**, rodar:
  - `npm run fetch:series`, para dados novos do BCB, IBGE e Ipea; depois, atualizar o mês de referência nas unidades das séries reais em `scripts/series-specs.ts`;
  - `npm run check:links`;
  - `npx tsx scripts/verify-trechos.ts`.
- **Depois de cada mudança:** `git push`. O Railway refaz o deploy sozinho.
- **Correções recebidas:** registrar no histórico do Git, que é público, e atualizar a data do item.
