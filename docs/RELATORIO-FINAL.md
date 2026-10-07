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

| Item | Flávio Bolsonaro | Lula |
|---|---|---|
| Fatos verificados | 84 | 67 |
| Casos na Justiça — pessoais | 3 | 15 |
| Casos na Justiça — contexto (governo, partido, família) | 12 | 5 |
| Pautas com posição documentada (de 20) | 20 (61 evidências) | 20 (67 evidências) |
| Plano de governo: temas / trechos | 21 / 70 | 21 / 66 |
| Fontes distintas (fatos, casos, posições) | 184 | 196 |

Outros: 99 itens sobre o que cada governo fez (Lula I 18, Lula II 21, Bolsonaro 29, Lula III 31) · 41 séries de indicadores, cada uma com gráfico e tabela · 61 termos no glossário · 9 choques anotados · cerca de 630 URLs distintas.

Situação dos casos pessoais (data da fonte mais recente):
- **Flávio:**
  - "rachadinha" na Alerj: arquivado (06/03/2026);
  - "Dark Horse"/Banco Master (Inq 5070): investigado (02/10/2026);
  - inquérito originado na CPI da Pandemia: investigado (06/08/2026).
- **Lula:**
  - triplex e sítio: prescritos;
  - 9 casos arquivados (denúncias rejeitadas ou ações trancadas, com o motivo em cada caso);
  - 3 absolvições;
  - Portugal Telecom: "investigado", com última informação pública de agosto de 2017 (ver revisão humana).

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
3. Flávio — inquérito originado na CPI da Pandemia: o número do inquérito derivado não foi identificado. O Inq 5014 (relator Flávio Dino) transitou em julgado em 20/07/2026. Se for o mesmo, o status "investigado" está desatualizado.
4. Flávio — Inq 5070 ("Dark Horse"/Banco Master): ainda sem denúncia; está concluso ao relator desde 29/09/2026.
5. Lula — Portugal Telecom/Marcos Valério: status "investigado" sem informação pública posterior a agosto de 2017. O caso está marcado como contestado; o valor diverge entre R$ 7 milhões e US$ 7 milhões.
6. Lula — inquérito sobre palestras: o arquivamento não foi confirmado em fonte primária. A ressalva aparece em /justica, mas não na home.
7. Contexto: Juscelino Filho (recebimento da denúncia), AP 2782 de Eduardo Bolsonaro (versão da defesa e trânsito em julgado), joias de Jair Bolsonaro (decisão sobre o arquivamento pendente na Pet 11.645) e Milton Ribeiro depois de 2022.

**Fontes e conteúdo**
8. **15 fatos com o selo "Fonte única"** (6 de Flávio, 9 de Lula), quase todos declarações noticiadas por um só veículo:
   - Flávio: convenção do PL, incidente do Missão, fim da reeleição/STF, Paulo Guedes, carta de Rubio, "preço" da candidatura (só Al Jazeera).
   - Lula: convenção, reação ao 1º turno, Venezuela, interferência dos EUA, Gaza, China, drogas/STF, aborto, autonomia do BC.
   - Vale buscar uma segunda fonte para cada um.
9. **Assimetria em família e entorno:** Flávio tem 6 casos (Jair, Eduardo, Carlos) e Lula tem 1 (inquéritos de 2026 sobre Fábio Luís). Verificar outros casos de familiares de Lula, como a Operação Mapa da Mina (2019).
10. **INSS:** a ressalva de que nem todo desconto foi irregular aparece atribuída à CGU em /comparar e aos "investigadores" em /justica. As duas fontes existem; convém harmonizar.
11. **MTST (ocupação do triplex):** as três fontes são do Consultor Jurídico, e a data do badge (01/09/2020) não é a da decisão (03/02/2020).
12. **Rejeição da candidatura de Lula em 2018 pelo TSE:** está sem data, porque o tse.jus.br bloqueou acesso automatizado.
13. **Séries:**
    - faltam matrículas no ensino superior;
    - cobertura vacinal vai só até 2022;
    - a carga tributária usa o governo central (Banco Mundial);
    - o EMBI+ vai só até 2024;
    - o PRODES 2025 pode ser a taxa estimada, e não a consolidada.
14. Outras lacunas estão em `docs/LACUNAS.md`; o resíduo MÉDIA da 2ª rodada está em `research/F53-revisao-editorial-rodada2.md`.

**Limitação desta execução:** a cota de buscas na web da sessão esgotou durante a pesquisa. As rodadas de lacunas e de revisão usaram navegação direta, APIs oficiais e referências. Com cota nova, os itens 3 a 13 podem ser fechados mais rápido.

## 4. Publicar no Railway (5 passos)

1. Preencha responsável e contato em `src/lib/site.ts`, rode `npm run build` e faça commit.
2. `git push` para `https://github.com/vitor-92/fatoscandidatos` (o loop não fez push, `PUSH_PARA_ORIGIN = nao`).
3. No Railway: **New Project → Deploy from GitHub repo** e escolha o repositório. O `railway.json` e o `Dockerfile` são usados automaticamente.
4. **Settings → Networking → Generate Domain**. Opcional: em **Variables**, `SITE_URL=https://<domínio>`, depois **Redeploy**.
5. Confira `https://<domínio>/healthz` e rode `npm run check:routes -- --base https://<domínio>`.

Alternativa por CLI: `railway login`, `railway init`, `railway up`, `railway domain`.

## 5. Manter atualizado até 25 de outubro de 2026

- **Diariamente**, conferir os casos em andamento: Inq 5070 e o inquérito da CPI (Flávio), e o Portugal Telecom (Lula). Atualize `status`, `status_atualizado_em` e `linha_do_tempo` em `src/data/juridico/*.json`.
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
