# BRIEFING — Fatos Candidatos

Site comparativo, factual e com fontes sobre os dois candidatos do 2º turno da eleição presidencial brasileira de 2026: **Luiz Inácio Lula da Silva (PT)** e **Flávio Bolsonaro (PL)**.

Este documento é a **fonte única de verdade** do projeto para o agente autônomo (Claude Code) que vai construí-lo sem supervisão. Releia-o por inteiro no início de **toda** iteração do loop e sempre que o contexto for compactado. Em caso de conflito entre este briefing e qualquer outra coisa no repositório, este briefing vence.

---

## 0. Parâmetros editáveis (preencher antes de rodar)

| Parâmetro | Valor |
|---|---|
| NOME_DO_SITE | Fatos Candidatos |
| RESPONSAVEL | {{PREENCHER — nome completo do mantenedor}} |
| CONTATO | {{PREENCHER — e-mail para correções}} |
| REPO_PUBLICO | https://github.com/vitor-92/fatoscandidatos |
| PUSH_PARA_ORIGIN | nao  (se "sim": `git push` após cada fase concluída) |
| STACK | Astro (SSG, construído sobre Vite) + ilhas React + TypeScript strict + Tailwind CSS + Recharts + Zod + Vitest |
| IDIOMA | pt-BR (conteúdo, dados, documentos). Código e identificadores em inglês. |
| LICENCA_CONTEUDO | CC BY 4.0 (dados/textos) · MIT (código) |
| PLATAFORMA_DEPLOY | Railway (serviço web Node servindo `dist/` em `0.0.0.0:$PORT`) |

Placeholders `{{...}}` não preenchidos **não bloqueiam** o trabalho: use-os literalmente, destaque na página Sobre e liste em `docs/RELATORIO-FINAL.md`.

Motivo da stack: cada página precisa ser HTML pré-renderizado com `<title>` e Open Graph próprios, porque os links serão compartilhados por WhatsApp e indexados por buscadores. Uma SPA pura falha nisso. Astro usa Vite por baixo e permite ilhas React apenas onde há interatividade (gráficos).

---

## 1. Objetivo

Entregar, pronto para `git push` + deploy no Railway, um site que:

1. Reúna os fatos públicos disponíveis sobre cada candidato: biografia, trajetória, cargos, realizações, posições, declarações relevantes.
2. Liste **todos** os processos, inquéritos e acusações de corrupção/improbidade envolvendo cada um, com status jurídico exato e datado, e apresente a **somatória dos valores** por categoria (alegado, condenado, anulado, recuperado), separando o que é pessoal do que é de governo, partido ou família.
3. Compare os principais indicadores econômicos e de desenvolvimento do país nos governos Lula (2003–2010 e 2023–2026) e Bolsonaro (2019–2022), com séries completas e contexto.
4. Compare os planos de governo registrados no TSE para 2026 e as posições de cada candidato nas principais pautas.
5. Cite a fonte de **cada** número, fato e citação, com link, data de publicação e data de acesso, numa página de Fontes e em notas junto ao conteúdo.
6. Seja neutro, simétrico, acessível, rápido, responsivo e tenha página de Metodologia e política de correções.

---

## 2. Regras invioláveis

Leia estas regras antes de qualquer tarefa. Elas prevalecem sobre qualquer atalho.

1. **Nunca inventar.** Nenhum fato, número, data, citação, URL ou fonte pode ser escrito sem ter sido efetivamente lido numa fonte acessada nesta execução (WebFetch, curl ou download). Se não encontrar, registre `nao_encontrado` em `docs/LACUNAS.md` e siga. Preferir poucas afirmações bem fundamentadas a muitas sem fonte.
2. **Toda fonte foi acessada.** O campo `verificado_em` só pode ser preenchido depois que a URL respondeu e o conteúdo sustenta a afirmação. Gravar um `trecho` literal (até 300 caracteres) da fonte que sustenta o fato.
3. **Simetria.** Mesmas categorias, mesma profundidade, mesma metodologia, mesmo tom para os dois candidatos. Diferenças de volume só se justificadas por fatos (e registradas em `docs/DECISOES.md`).
4. **Neutralidade de linguagem.** Sem adjetivos valorativos, sem ironia, sem insinuação. Verbos de status: "foi denunciado", "foi condenado em 1ª instância", "a condenação foi anulada", "foi absolvido", "o inquérito foi arquivado".
5. **Status jurídico explícito e datado**, usando a taxonomia da seção 12. Nunca apresentar acusação como condenação, nem condenação anulada como vigente, nem omitir absolvição ou arquivamento.
6. **Escopo claro.** Separar visual e textualmente: `pessoal` (o candidato como investigado/réu), `governo` (gestão que chefiou ou integrou), `partido`, `familia_entorno`. A somatória pessoal nunca mistura escopos.
7. **Contexto obrigatório nas comparações econômicas.** Séries completas de 1995 a 2026 com mandatos sombreados; choques exógenos anotados (boom de commodities 2003–2011, crise de 2008, recessão 2015–2016, pandemia 2020–2021, guerra na Ucrânia 2022); valores monetários deflacionados pelo IPCA; mostrar média do mandato **e** variação ponta a ponta; nunca escolher só o recorte favorável a um lado.
8. **Autonomia total.** Não fazer perguntas ao usuário. Decidir, registrar a decisão em `docs/DECISOES.md` (uma linha: data, decisão, motivo) e seguir.
9. **Não parar antes do fim.** Encerrar o trabalho somente quando o checklist da seção 15 estiver 100% cumprido. Se o contexto for compactado, reler este briefing e `docs/PROGRESSO.md` e continuar.
10. **Conhecimento interno é desatualizado.** Para qualquer fato de 2024 a 2026, pesquisar na web (busca estendida). Fatos anteriores também precisam de fonte.
11. **Commits pequenos.** Commit após cada tarefa concluída, mensagem no padrão Conventional Commits. Push apenas se `PUSH_PARA_ORIGIN = sim`.
12. **Sem rastreadores, anúncios, cookies não essenciais ou pesquisas de intenção de voto.**
13. **Imagens só com licença verificada** (CC BY, CC BY-SA, domínio público, Agência Brasil/EBC com crédito, Agência Senado/Câmara com crédito). Registrar autor, licença e URL em `src/data/imagens.json` e exibir crédito. Na dúvida, usar avatar com iniciais.
14. **Scripts têm de rodar no Windows** (PowerShell) e no Linux (Railway). Nada de sintaxe bash em `package.json`; usar scripts Node/tsx e `cross-env` para variáveis de ambiente.
15. **Relatar com honestidade.** O que não foi verificado fica marcado como tal. O relatório final lista lacunas e itens para revisão humana.

---

## 3. Modo de operação

### 3.1 Loop
O projeto roda sob `/loop` em modo dinâmico. Em cada iteração:

1. Ler `docs/BRIEFING.md` inteiro e `docs/PROGRESSO.md`.
2. Escolher a primeira tarefa pendente, na ordem das fases.
3. Trabalhar continuamente até concluir a fase atual ou até o máximo possível. Não encerrar o turno cedo só para agendar o próximo wakeup.
4. Marcar cada tarefa concluída em `PROGRESSO.md` com `[x]` e data/hora, e fazer commit.
5. Ao encerrar a iteração com pendências: agendar o próximo wakeup com o menor atraso permitido (60 s), `noop: false`, mesmo prompt.
6. Quando a seção 15 estiver 100% cumprida e `docs/RELATORIO-FINAL.md` existir: commit final e encerrar o loop (`stop`).

Se o loop não estiver ativo por qualquer motivo, não pare: continue no mesmo turno até concluir.

### 3.2 Arquivos de estado
| Arquivo | Função |
|---|---|
| `docs/PROGRESSO.md` | Checklist de tarefas (Apêndice B). Único lugar que define "o que falta". |
| `docs/DECISOES.md` | Registro de decisões (data · decisão · motivo). |
| `docs/LACUNAS.md` | Fatos/fontes procurados e não encontrados, APIs que falharam, itens para revisão humana. |
| `research/` | Notas brutas por trilha (`T1-lula-trajetoria.md` etc.) e PDFs baixados em `research/raw/`. |
| `docs/RELATORIO-FINAL.md` | Entregável de encerramento (seção 10). |

### 3.3 Paralelismo e subagentes
- Pesquisa (Fase 1) e revisão editorial (Fase 5) usam subagentes `general-purpose` em paralelo (até 6 simultâneos).
- Cada subagente recebe: a trilha, os arquivos de saída, o schema da seção 11, a taxonomia da seção 12 e a instrução de **ler primeiro** os skills relevantes em `.claude/skills/<nome>/SKILL.md`.
- Subagente escreve direto nos arquivos de saída e devolve um resumo curto. Nunca confiar só no resumo: o agente principal valida os arquivos (schema, fontes, trecho).
- Time-box por trilha: cerca de 90 minutos ou 150 chamadas de ferramenta. Ao estourar, registrar pendência em `LACUNAS.md` e seguir.

### 3.4 Recuperação
- Build quebrado tem prioridade sobre qualquer nova feature.
- API externa falhou 3 vezes: usar fonte alternativa do Apêndice A e registrar.
- Fonte com paywall: procurar versão em agência pública, checador ou documento oficial; se não houver, registrar e não usar.
- Skill ou ferramenta indisponível: seguir com o equivalente mais simples e registrar.

### 3.5 Skills existentes a usar
| Momento | Skill |
|---|---|
| Fase 0, criar skills do projeto | `write-a-skill:write-a-skill` (alternativa: `anthropic-skills:skill-creator`) |
| Antes de qualquer gráfico | `dataviz` |
| Fase 5, screenshots | `engineering-advanced-skills:full-page-screenshot` (Chrome local); fallback Playwright |
| Fase 5, revisão de código | `code-review` (nível medium) e depois `simplify` |
| Fase 5, segurança | `security-review` |
| Fase 6, auditoria pré-deploy | `engineering-advanced-skills:ship-gate` |
| Rodar o app localmente | `run` |

---

## 4. Fase 0 — Infraestrutura e skills do projeto

**F0.1** Criar `.gitignore` (node, dist, .astro, PDFs > 50 MB em research/raw), `README.md` mínimo, `docs/PROGRESSO.md` (Apêndice B), `docs/DECISOES.md`, `docs/LACUNAS.md`. Commit.

**F0.2** Criar os skills do projeto em `.claude/skills/<nome>/SKILL.md` (≤ 100 linhas cada; detalhes em `references/`). Frontmatter com `name` e `description` começando por "Use when...". Conteúdo mínimo de cada um:

| Skill | Conteúdo obrigatório |
|---|---|
| `fontes-primarias-br` | Hierarquia de fontes (1º documento oficial, decisão judicial ou API estatística; 2º agência pública; 3º imprensa de referência; 4º checadores). Onde achar cada tipo (Apêndice A). Formato do objeto `Fonte`. Como arquivar no Wayback (`https://web.archive.org/save/<url>`) e o que fazer se falhar. O que não serve como fonte única (redes sociais, blogs partidários, Wikipédia). |
| `checagem-fatos` | Regra "≥ 1 primária ou ≥ 2 secundárias independentes". Taxonomia jurídica (seção 12) com exemplos. Armadilhas: denúncia ≠ condenação; valor do esquema ≠ valor atribuído ao réu; nominal ≠ real; "investigado" ≠ "réu"; manchete ≠ decisão. Checklist de simetria. Como registrar fato contestado (`contestado: true` + `versoes_conflitantes`). |
| `dados-economicos-br` | APIs e exemplos de URL: BCB SGS, IBGE SIDRA, Ipeadata OData, Tesouro Transparente, INPE TerraBrasilis, Banco Mundial, ComexStat, DataSUS, INEP. Como descobrir o código de uma série e registrá-lo. Formato `SerieIndicador`. Deflação pelo IPCA, per capita, média por mandato, variação ponta a ponta. Quebras de série (PME → PNAD Contínua em 2012; Caged → Novo Caged em 2020). |
| `analise-comparativa-governos` | Períodos (seção 13.1). Choques exógenos e como anotá-los. Texto-padrão de ressalvas. Regras anti-cherry-picking. Como redigir o parágrafo de leitura de cada indicador (fato, contexto, ressalva). |
| `redacao-editorial` | Guia de estilo pt-BR: frases curtas, voz ativa, zero adjetivos valorativos, verbos de status, números no formato pt-BR, datas por extenso, citação inline `[n]`, estrutura de um card de fato (título ≤ 12 palavras, resumo ≤ 60 palavras, fontes). Glossário de termos jurídicos e econômicos para tooltips. |
| `design-sistema-site` | Tokens: tipografia (uma família para texto, uma para números), escala de espaçamento, cores neutras por candidato (**não** usar cores partidárias: evitar vermelho PT e verde/amarelo/azul-marinho), paleta segura para daltônicos, dark mode. Componentes (seção 14.2). Layout comparativo lado a lado que empilha no mobile. WCAG 2.2 AA. SEO e Open Graph por página. |
| `dataviz-eleitoral` | Deriva do skill `dataviz`. Gráfico de série temporal com faixas de mandato sombreadas e rotuladas; mesma escala para comparações; anotações de choques; fonte e código da série no rodapé do gráfico; tabela acessível equivalente (toggle); ilhas React carregadas com `client:visible`. |
| `qa-deploy-railway` | Checklist técnico (seção 9.1), checklist visual, checklist editorial, Lighthouse, `railway.json`, `Dockerfile`, servidor Node com `PORT`, teste com curl de todas as rotas, README de deploy. |

Commit: `chore: add project skills`.

**F0.3** Scaffold do site, de modo não interativo: Astro com template mínimo e TypeScript strict; adicionar React, Tailwind, Recharts, Zod, tsx, Vitest, cross-env, express + compression (servidor de produção). Estrutura:

```
src/
  content.config.ts        # coleções com schemas Zod (seção 11)
  data/
    fatos/                 # um JSON por candidato por categoria
    juridico/              # casos por candidato
    posicoes/
    planos/
    series/                # séries de indicadores (saída de fetch:series)
    mandatos.json
    imagens.json
  components/              # Astro + ilhas React
  layouts/
  pages/                   # rotas da seção 14.1
  styles/
scripts/
  fetch-series.ts          # coleta de APIs -> src/data/series
  validate-data.ts         # falha se faltar fonte/status/trecho
  check-links.ts           # HEAD/GET de todas as URLs + Wayback
  compute-aggregates.ts    # médias por mandato e somatórias
  screenshots.ts           # capturas mobile/desktop de todas as rotas
server.mjs                 # produção: serve dist/ em 0.0.0.0:$PORT, 404.html, cache
railway.json
Dockerfile
```

Scripts npm obrigatórios: `dev`, `build`, `preview`, `start` (= `node server.mjs`), `check` (astro check + tsc), `lint`, `test`, `fetch:series`, `validate:data`, `check:links`, `aggregates`, `screenshots`, `lighthouse`.

**F0.4** `railway.json` (schema `https://railway.com/railway.schema.json`) com `build.buildCommand: "npm ci && npm run build"`, `deploy.startCommand: "npm start"`, `deploy.healthcheckPath: "/"`, `deploy.restartPolicyType: "ON_FAILURE"`. `Dockerfile` multi-stage (node:22-alpine: estágio de build; runtime só com `dist/`, `server.mjs` e dependências de produção). `engines.node >= 22`. Confirmar localmente: `npm run build`, depois `npx cross-env PORT=5055 npm start` e `curl -I http://localhost:5055/` retorna 200.

**F0.5** Página inicial provisória, layout base, 404, `robots.txt`, sitemap (integração oficial do Astro). Commit `chore: scaffold astro site`.

---

## 5. Fase 1 — Pesquisa (subagentes em paralelo)

Cada trilha produz: `research/<trilha>.md` (notas, dúvidas, fontes descartadas e por quê) e os arquivos JSON indicados, no schema da seção 11. Cada item precisa de `fontes[]` com `url`, `data_acesso`, `trecho` e `verificado_em`.

| Trilha | Escopo | Saída | Mínimo |
|---|---|---|---|
| **T1 Lula — trajetória e realizações** | Biografia datada; carreira sindical e política; mandatos 2003–2006, 2007–2010, 2023–; principais políticas e programas por área com resultado medido (Bolsa Família, ProUni, Luz para Todos, Minha Casa Minha Vida, PAC, pré-sal, política externa, arcabouço fiscal, reforma tributária, Pé-de-Meia, Desenrola etc.); fatos processuais da prisão 2018–2019 e anulação 2021 (só o processual; o mérito vai para T3); registro da candidatura 2026 no TSE (número, vice, coligação). | `src/data/fatos/lula.json` | 40 fatos |
| **T2 Flávio Bolsonaro — trajetória e realizações** | Biografia datada; deputado estadual RJ (2003–2018) e senador (2019–); projetos de lei de autoria e relatorias (API Dados Abertos do Senado); 25 votações nominais relevantes com voto registrado (reforma da Previdência, autonomia do BC, arcabouço fiscal, reforma tributária, PEC dos Precatórios, marco temporal etc.); comissões; posições públicas; registro da candidatura 2026 (número, vice, coligação). | `src/data/fatos/flavio.json` | 40 fatos |
| **T3 Lula — processos e investigações** | Cada caso em que foi pessoalmente investigado, denunciado ou réu (ex.: triplex do Guarujá, sítio de Atibaia, Instituto Lula/terreno, "quadrilhão do PT", obstrução de Justiça, Zelotes, outros): acusação, valores alegados, decisões por instância com datas, status atual com data da checagem, documentos. Seção separada `escopo: governo` ou `partido`: Mensalão, Petrolão/Lava Jato (valores de propina estimados pelo MPF, acordos de leniência, valores recuperados), com atribuição clara de quem foi condenado. | `src/data/juridico/lula.json` | todos os casos encontrados |
| **T4 Flávio Bolsonaro — processos e investigações** | Cada caso em que foi pessoalmente investigado, denunciado ou réu (ex.: "rachadinha" na Alerj/Fabrício Queiroz: denúncia do MP-RJ, decisões do STJ sobre quebras de sigilo, anulações, arquivamento; imóveis e loja; homenagens a Adriano da Nóbrega; outros inquéritos): mesma estrutura de T3. Seção separada `escopo: familia_entorno` ou `governo`: casos de Jair Bolsonaro (condenação no STF em 2025 pela trama golpista, pena e status; joias; cartão de vacinação; outros), irmãos, e casos de ministros do governo 2019–2022, com atribuição clara. | `src/data/juridico/flavio.json` | todos os casos encontrados |
| **T5 Indicadores econômicos** | Coletar as séries da seção 13.2 (grupo A) via APIs, 1995–2026, com metadados. | `src/data/series/*.json` | 15 séries |
| **T6 Indicadores sociais, ambiente e segurança** | Coletar as séries da seção 13.2 (grupos B, C, D). | `src/data/series/*.json` | 10 séries |
| **T7 Planos de governo 2026 e posições** | Baixar os PDFs oficiais do DivulgaCandContas (TSE) para `research/raw/`; extrair propostas por tema com número de página. Coletar a posição de cada candidato nas 20 pautas da seção 13.3 com evidência datada (voto nominal, ato de governo, declaração em veículo de referência). | `src/data/planos/*.json`, `src/data/posicoes/*.json` | 20 pautas × 2 |
| **T8 Governos comparados: o que fizeram** | Governo Bolsonaro 2019–2022 (reforma da Previdência, autonomia do BC, Lei de Liberdade Econômica, marco do saneamento, Pix, Auxílio Emergencial, Eletrobras, gestão da pandemia e CPI da Covid, desmatamento, 8 de janeiro, só fatos) e Governo Lula III 2023–2026 (arcabouço fiscal, reforma tributária, Novo PAC, isenção do IR, política ambiental, relação com o Congresso etc.) e Lula I–II. Cada item com resultado medido quando houver. | `src/data/fatos/governos.json` | 25 por governo |
| **T9 Eleição 2026, imagens e glossário** | Calendário oficial, resultado do 1º turno (TSE, por candidato), chapas; fotos oficiais com licença verificada; glossário de termos. | `src/data/eleicao-2026.json`, `src/data/imagens.json`, `src/data/glossario.json` | — |

Ordem: disparar T1–T4 juntas; depois T5–T9. Enquanto os subagentes rodam, o agente principal avança a Fase 3 (schemas e scripts).

Para fatos de 2025–2026 e documentos judiciais, usar busca estendida. Preferir sempre o documento oficial (acórdão, decisão, denúncia, DOU, PDF do TSE) e, só depois, a notícia que o descreve.

---

## 6. Fase 2 — Verificação e simetria

**F2.1** `npm run validate:data` sem erros (schema, fontes ≥ 1, `trecho`, `verificado_em`, status com data, escopo, candidato válido, datas não futuras).

**F2.2** Re-verificação independente: um subagente com `checagem-fatos` sorteia 20% dos fatos de cada arquivo, abre cada fonte de novo e confirma que o `trecho` existe e sustenta o `resumo`. Taxa de falha acima de 5% obriga re-verificação de 100% daquele arquivo.

**F2.3** Status jurídico: para cada caso, confirmar o status **atual** em fonte de 2026 (portal do tribunal ou notícia de referência) e gravar `status_atualizado_em`.

**F2.4** Auditoria de simetria: tabela em `docs/DECISOES.md` com nº de fatos e nº de fontes primárias por candidato e categoria. Diferença acima de 30% em qualquer categoria exige nova rodada de pesquisa para o lado menor ou justificativa escrita.

**F2.5** Somatórias: `npm run aggregates` gera, por candidato e por escopo, a soma de valores por tipo (`alegado`, `condenacao_vigente`, `condenacao_anulada`, `recuperado`, `bloqueado`), em reais nominais e corrigidos pelo IPCA até o último mês disponível, cada parcela com referência à fonte. Texto de metodologia explicando exatamente o que entra e o que não entra em cada total.

**F2.6** `npm run check:links`: 100% das URLs testadas; meta ≥ 95% respondendo 200 ou com snapshot do Wayback; restantes em `LACUNAS.md`.

---

## 7. Fase 3 — Camada de dados e scripts

- Schemas Zod em `src/content.config.ts` (coleções Astro) refletindo a seção 11; o build falha com dado inválido.
- `scripts/fetch-series.ts`: coleta idempotente; grava `coletado_em`, `serie_id`, `url_api`; cache em `src/data/series/` versionado no git (o build **não** depende de API externa).
- `scripts/validate-data.ts`, `scripts/check-links.ts`, `scripts/compute-aggregates.ts` com testes Vitest (casos felizes e de erro).
- `src/data/mandatos.json` com os períodos da seção 13.1.
- Utilitários: formatação pt-BR de números e datas, deflator IPCA, média por mandato e variação ponta a ponta.

---

## 8. Fase 4 — Design e construção do site

Carregar `design-sistema-site`, `dataviz-eleitoral` e o skill `dataviz` antes de escrever componentes.

**F4.1** Design system: tokens em CSS/Tailwind, tipografia, dark mode via `prefers-color-scheme` + toggle, componentes base, estados de foco visíveis, contraste AA.

**F4.2** Componentes (seção 14.2). Todo número exibido vem de `src/data`, nunca escrito direto em componente.

**F4.3** Páginas (seção 14.1), uma a uma, cada uma com `<title>`, `description`, tags Open Graph e Twitter, `canonical`, breadcrumb, rodapé "dados atualizados em" e links para Fontes e Metodologia.

**F4.4** Gráficos: ilhas React com `client:visible`; tabela equivalente acessível; faixas de mandato; anotações de choques; rodapé com fonte e código da série.

**F4.5** Imagem Open Graph padrão 1200×630 gerada em build (ou estática) + título e descrição por página.

**F4.6** Performance: imagens otimizadas pela integração de imagens do Astro, fontes locais com `font-display: swap`, JavaScript só nas ilhas, sem bibliotecas de UI pesadas.

---

## 9. Fase 5 — QA

### 9.1 Técnico
`npm run check`, `npm run lint`, `npm test`, `npm run validate:data`, `npm run check:links`, `npm run build` todos verdes. `npx cross-env PORT=5055 npm start` e `curl -I` em **todas** as rotas (200) e em uma rota inexistente (404 com página). Lighthouse (`npm run lighthouse`, Chrome local) em mobile para todas as rotas: Performance ≥ 85, Acessibilidade ≥ 95, SEO ≥ 95, Boas práticas ≥ 95. Corrigir até atingir.

### 9.2 Visual
`npm run screenshots` (skill `full-page-screenshot` ou Playwright) em 390 px e 1440 px, claro e escuro, para todas as rotas. **Abrir e olhar cada imagem** (Read). Corrigir sobreposições, textos cortados, gráficos ilegíveis, contraste, tabelas que estouram no mobile.

### 9.3 Editorial
Subagente revisor com `checagem-fatos` + `redacao-editorial` lê o texto renderizado de cada página (HTML em `dist/`) e lista, com severidade `alta`, `media` ou `baixa`: afirmações sem nota de fonte, palavras valorativas, status jurídico impreciso ou sem data, assimetrias, números sem unidade ou ano, gráficos sem fonte. Zero itens `alta` para encerrar.

### 9.4 Código e segurança
Skill `code-review` (medium) e correções; `simplify`; `security-review` (headers do servidor, `npm audit`, nenhum segredo no repositório).

---

## 10. Fase 6 — Prontidão para o Railway e relatório final

**F6.1** Skill `ship-gate`. Corrigir itens críticos.

**F6.2** `README.md` completo: o que é, stack, como rodar, como atualizar dados (`npm run fetch:series`), como adicionar um fato (schema + validação), como publicar no Railway (duas vias: "New Project → Deploy from GitHub repo" com `railway.json` detectado; ou `railway init` + `railway up`), variáveis de ambiente (nenhuma obrigatória além de `PORT`, fornecida pelo Railway), licenças.

**F6.3** `docs/RELATORIO-FINAL.md`: resumo do que foi entregue; tabela de páginas; nº de fatos, casos, posições e fontes por candidato; nº de séries e gráficos; resultados do Lighthouse por página; lista priorizada de **itens para revisão humana** (fatos contestados, status jurídicos que podem mudar até o 2º turno, placeholders não preenchidos, lacunas); instruções de publicação em 5 passos; como manter atualizado até 25/10/2026.

**F6.4** Commit final `release: v1.0.0`. Se `PUSH_PARA_ORIGIN = sim`, push. Marcar tudo em `PROGRESSO.md`. Encerrar o loop.

---

## 11. Modelo de dados (schemas Zod; nomes em inglês no código, valores em pt-BR)

```ts
type Candidato = 'lula' | 'flavio';
type Escopo = 'pessoal' | 'governo' | 'partido' | 'familia_entorno';

interface Fonte {
  titulo: string;
  veiculo: string;                 // ex.: "STF", "IBGE", "Folha de S.Paulo", "Agência Brasil"
  url: string;                     // acessada nesta execução
  tipo: 'primaria' | 'secundaria' | 'checagem';
  data_publicacao?: string;        // ISO 8601
  data_acesso: string;             // ISO 8601
  arquivo_url?: string;            // snapshot Wayback, se obtido
  trecho: string;                  // <= 300 chars, literal, sustenta o fato
}

interface Fato {
  id: string;                      // slug único
  candidato: Candidato;
  escopo: Escopo;
  categoria: 'biografia' | 'carreira' | 'realizacao' | 'posicao' | 'controversia' | 'eleicao_2026';
  tema?: string;                   // economia, seguranca, saude, educacao, ambiente, ...
  titulo: string;                  // <= 12 palavras
  resumo: string;                  // <= 60 palavras, neutro
  detalhes?: string;               // markdown
  data_inicio?: string;
  data_fim?: string;
  contestado?: boolean;
  versoes_conflitantes?: string;   // obrigatório se contestado
  fontes: Fonte[];                 // >= 1
  verificado_em: string;
}

interface ValorCaso {
  tipo: 'alegado' | 'condenacao_vigente' | 'condenacao_anulada' | 'recuperado' | 'bloqueado';
  brl_nominal: number;
  ano_referencia: number;
  descricao: string;               // o que o valor representa, segundo a fonte
  fonte_idx: number;               // índice em fontes[]
}

interface CasoJuridico {
  id: string;
  candidato: Candidato;
  escopo: Escopo;                  // 'pessoal' só se o candidato foi investigado/denunciado/réu
  nome: string;                    // ex.: "Triplex do Guarujá"
  orgao: string;                   // tribunal ou MP responsável
  crimes_imputados: string[];
  resumo: string;                  // <= 80 palavras, neutro
  linha_do_tempo: { data: string; evento: string; fonte_idx: number }[];
  status: StatusJuridico;          // seção 12
  status_atualizado_em: string;
  valores: ValorCaso[];
  envolvidos_relevantes?: string[];
  contestado?: boolean;
  versoes_conflitantes?: string;
  fontes: Fonte[];
  verificado_em: string;
}

interface SerieIndicador {
  id: string;                      // ex.: "ipca_anual"
  nome: string;
  grupo: 'A' | 'B' | 'C' | 'D';    // seção 13.2
  unidade: string;                 // "% a.a.", "R$ de 2026", "por 100 mil hab."
  frequencia: 'mensal' | 'trimestral' | 'anual';
  fonte: { orgao: string; url_api: string; serie_id: string; url_humana: string; coletado_em: string };
  dados: { periodo: string; valor: number | null }[];
  quebras?: string[];              // mudanças metodológicas
  observacoes?: string;
}

interface Posicao {
  tema: string;                    // seção 13.3
  candidato: Candidato;
  posicao_resumo: string;          // <= 50 palavras, neutro
  evidencias: (Fonte & { tipo_evidencia: 'voto' | 'ato_de_governo' | 'declaracao' | 'plano_de_governo' })[];
  verificado_em: string;
}

interface PlanoGoverno {
  candidato: Candidato;
  url_pdf_tse: string;
  arquivo_local: string;           // research/raw/...
  paginas: number;
  temas: { tema: string; propostas: { texto: string; pagina: number }[] }[];
  verificado_em: string;
}

interface Mandato { id: string; presidente: string; inicio: string; fim: string | null; rotulo: string }
```

---

## 12. Taxonomia de status jurídico (`StatusJuridico`)

| Valor | Significado (exibir como tooltip) |
|---|---|
| `investigado` | Inquérito em curso; sem denúncia. |
| `denunciado` | MP ofereceu denúncia; ainda não recebida. |
| `reu` | Denúncia recebida; ação penal em curso. |
| `condenado_1a_instancia` | Condenação em 1ª instância, cabe recurso. |
| `condenado_2a_instancia` | Condenação confirmada em 2ª instância, cabe recurso. |
| `condenado_transito_em_julgado` | Condenação definitiva. |
| `condenacao_anulada` | Condenação anulada por tribunal superior (informar motivo: incompetência, nulidade, suspeição). |
| `absolvido` | Absolvição por mérito. |
| `arquivado` | Inquérito ou ação arquivada (informar motivo). |
| `prescrito` | Extinção por prescrição. |
| `acordo` | Colaboração premiada, leniência ou acordo de não persecução. |
| `improcedente` | Ação cível ou eleitoral julgada improcedente. |
| `sem_envolvimento_pessoal` | Caso de governo, partido ou família em que o candidato não foi parte; exibido só como contexto. |

Toda exibição de status traz a data de `status_atualizado_em`.

---

## 13. Comparações

### 13.1 Períodos (`src/data/mandatos.json`)
FHC I 1995–1998 · FHC II 1999–2002 · Lula I 2003–2006 · Lula II 2007–2010 · Dilma I 2011–2014 · Dilma II 2015–ago/2016 · Temer ago/2016–2018 · Bolsonaro 2019–2022 · Lula III 2023–. Nos gráficos, sombrear por presidente; nas tabelas, destacar as colunas Lula I–II, Bolsonaro e Lula III, mantendo as demais visíveis como contexto.

### 13.2 Indicadores (mínimo; adicionar se a fonte existir)
**Grupo A — Economia**: PIB (crescimento real anual); PIB per capita; IPCA anual e acumulado do mandato; Selic (meta, média do mandato); taxa de desocupação (PNAD Contínua desde 2012; PME antes, com aviso de quebra); rendimento médio real; salário mínimo real; dívida bruta do governo geral (% PIB); resultado primário (% PIB); câmbio médio (R$/US$); reservas internacionais; balança comercial; investimento direto no país; formação bruta de capital fixo (% PIB); produção industrial; carga tributária; risco-país (EMBI+); Ibovespa deflacionado; emprego formal (Caged/Novo Caged, com aviso de quebra).
**Grupo B — Social**: pobreza e extrema pobreza (IBGE, Banco Mundial, FGV Social); índice de Gini; famílias no Bolsa Família/Auxílio Brasil e valor médio real; mortalidade infantil; cobertura vacinal; IDEB (anos iniciais, finais, médio); matrículas no ensino superior; IDH.
**Grupo C — Ambiente**: desmatamento anual na Amazônia (PRODES/INPE) e no Cerrado; focos de queimadas (INPE); emissões (SEEG).
**Grupo D — Segurança e instituições**: taxa de homicídios (Atlas da Violência/DataSUS); mortes por intervenção policial (FBSP); população carcerária; Índice de Percepção da Corrupção (Transparência Internacional).

Cada indicador: gráfico da série completa + tabela com média por mandato e variação ponta a ponta + parágrafo de leitura (fato, contexto, ressalva) + fonte com código da série.

### 13.3 Pautas para "o que pensa cada um" (20)
Economia e regra fiscal · Impostos e isenção do IR · Petrobras, estatais e privatizações · Autonomia do Banco Central · Salário mínimo e programas sociais · Trabalho e CLT · Segurança pública e armas · Drogas · Aborto · Meio ambiente e Amazônia · Agronegócio e marco temporal · Educação · Saúde e SUS · Política externa (EUA, China, Venezuela, Israel e Oriente Médio, Mercosul) · STF e instituições · Anistia a condenados pelo 8 de janeiro · Reforma política e voto · Direitos LGBTQIA+ e pautas de costumes · Regulação de redes sociais e big techs · Previdência.

---

## 14. Mapa do site

### 14.1 Rotas
| Rota | Conteúdo |
|---|---|
| `/` | Resumo dos dois, 6 destaques comparativos com fonte, atalhos para as seções, "dados atualizados em". |
| `/lula` e `/flavio-bolsonaro` | Perfil: ficha, biografia, linha do tempo, realizações por área, posições (resumo), situação jurídica (resumo + link), plano de governo (resumo), fontes da página. |
| `/comparar` | Lado a lado por tema (economia, social, segurança, ambiente, educação, saúde, instituições, política externa), cada linha com fonte. |
| `/economia` | Governos comparados: Grupo A, um bloco por indicador. |
| `/desenvolvimento` | Grupos B, C e D no mesmo formato. |
| `/justica` | Corrupção e Justiça: metodologia e taxonomia; por candidato: casos pessoais (cards com status datado), seções governo/partido/família separadas, painel de somatórias por tipo e escopo, linha do tempo processual. |
| `/planos-de-governo` | Comparação por tema com citação literal e página do PDF do TSE. |
| `/posicoes` | As 20 pautas lado a lado com evidência (voto, ato, declaração). |
| `/linha-do-tempo` | Linha do tempo unificada dos dois, filtrável por candidato e categoria. |
| `/eleicao-2026` | Calendário, resultado do 1º turno (TSE), chapas, números. |
| `/fontes` | Bibliografia completa agrupada por página e candidato, com data de acesso e link de arquivo. |
| `/metodologia` | Coleta, critérios de fonte, taxonomia jurídica, somatórias, deflação, limites, o que não entrou. |
| `/sobre` | Responsável, contato, política de correções, "projeto independente, sem vínculo com partidos ou candidatos; não é propaganda eleitoral", licenças, link do repositório. |
| `/404` | Página de erro com navegação. |

### 14.2 Componentes
`CandidateHeader`, `ComparisonRow` (lado a lado, empilha no mobile), `FactCard` (título, resumo, escopo, fontes `[n]`), `StatusBadge` (status + data + tooltip), `SourceFootnotes` e `SourceList`, `TermShadedChart` (ilha React), `IndicatorBlock` (gráfico + tabela + leitura + fonte), `SumPanel` (somatórias por tipo e escopo), `Timeline`, `PositionGrid`, `PlanComparison`, `GlossaryTerm` (tooltip), `UpdatedAt`, `ThemeToggle`, `SkipLink`.

---

## 15. Critérios de aceite (todos obrigatórios para encerrar o loop)

- [ ] `npm run check`, `lint`, `test`, `validate:data`, `build` verdes; `check:links` ≥ 95% ok e restante em `LACUNAS.md`.
- [ ] Por candidato: ≥ 40 fatos de trajetória e realizações; todos os casos jurídicos encontrados (ou registro explícito de que não há mais); 20 posições com evidência; plano de governo extraído do PDF do TSE (ou lacuna registrada).
- [ ] ≥ 25 séries de indicadores com gráfico, tabela por mandato e leitura.
- [ ] 100% dos fatos com ≥ 1 fonte verificada e `trecho`; 100% dos casos com status datado.
- [ ] Re-verificação amostral (F2.2) aprovada; auditoria de simetria (F2.4) registrada.
- [ ] Revisão editorial com zero itens de severidade alta.
- [ ] Lighthouse mobile em todas as rotas: Performance ≥ 85, Acessibilidade ≥ 95, SEO ≥ 95, Boas práticas ≥ 95.
- [ ] Screenshots de todas as rotas (390/1440, claro/escuro) revisadas e problemas corrigidos.
- [ ] `npx cross-env PORT=5055 npm start` serve `dist/`; todas as rotas 200; 404 funciona.
- [ ] `railway.json`, `Dockerfile`, `README.md` de deploy prontos; `ship-gate` sem críticos.
- [ ] `docs/RELATORIO-FINAL.md` escrito; `PROGRESSO.md` 100%; commit `release: v1.0.0`.

---

## Apêndice A — Fontes prioritárias e APIs

**Jurídico e eleitoral**: portal.stf.jus.br (acompanhamento processual e notícias) · stj.jus.br · trf4.jus.br · mpf.mp.br · mprj.mp.br · tse.jus.br e divulgacandcontas.tse.jus.br (candidaturas, planos de governo, resultados) · in.gov.br (DOU) · conjur.com.br, jota.info, migalhas.com.br (cobertura jurídica especializada).
**Legislativo**: legis.senado.leg.br/dadosabertos (senadores, autorias, votações nominais) · www25.senado.leg.br · dadosabertos.camara.leg.br · alerj.rj.gov.br.
**Estatísticas**: api.bcb.gov.br/dados/serie/bcdata.sgs.{codigo}/dados?formato=json&dataInicial=dd/mm/aaaa&dataFinal=dd/mm/aaaa · apisidra.ibge.gov.br · ipeadata.gov.br/api/odata4/ · tesourotransparente.gov.br · terrabrasilis.dpi.inpe.br (PRODES) · api.worldbank.org/v2/country/BR/indicator/{id}?format=json · comexstat.mdic.gov.br · aplicacoes.cidadania.gov.br/vis/data3 (Bolsa Família) · inep.gov.br (IDEB) · datasus.saude.gov.br · ipea.gov.br/atlasviolencia · forumseguranca.org.br · seeg.eco.br · transparency.org/cpi · hdr.undp.org.
**Imprensa de referência (secundária)**: agenciabrasil.ebc.com.br · agencia.senado.leg.br · g1 · Folha · Estadão · O Globo · Valor · Reuters · BBC Brasil · Nexo · Poder360 · Aos Fatos · Lupa · Comprova.
**Não usar como fonte única**: redes sociais, blogs partidários, Wikipédia (serve só para localizar fontes primárias), sites sem autoria.
**Imagens**: commons.wikimedia.org (verificar licença no arquivo) · Flickr do Palácio do Planalto e do Senado Federal (verificar licença) · Agência Brasil (CC BY 3.0 BR, com crédito).

## Apêndice B — Esqueleto de `docs/PROGRESSO.md`

```markdown
# PROGRESSO
Formato: `- [ ] ID — tarefa`; ao concluir: `- [x] ID — tarefa (AAAA-MM-DD HH:MM)`

## Fase 0 — Infra e skills
- [ ] F0.1 gitignore, README mínimo, DECISOES, LACUNAS, PROGRESSO
- [ ] F0.2 skills: fontes-primarias-br, checagem-fatos, dados-economicos-br, analise-comparativa-governos, redacao-editorial, design-sistema-site, dataviz-eleitoral, qa-deploy-railway
- [ ] F0.3 scaffold Astro + deps + estrutura + scripts npm
- [ ] F0.4 server.mjs, railway.json, Dockerfile, teste local com PORT
- [ ] F0.5 layout base, home provisória, 404, robots, sitemap

## Fase 1 — Pesquisa
- [ ] T1 Lula trajetória (>= 40)
- [ ] T2 Flávio trajetória (>= 40)
- [ ] T3 Lula jurídico
- [ ] T4 Flávio jurídico
- [ ] T5 séries econômicas (>= 15)
- [ ] T6 séries sociais, ambiente, segurança (>= 10)
- [ ] T7 planos TSE + 20 posições por candidato
- [ ] T8 governos: o que fizeram (>= 25 cada)
- [ ] T9 eleição 2026, imagens licenciadas, glossário

## Fase 2 — Verificação
- [ ] F2.1 validate:data limpo
- [ ] F2.2 re-verificação de 20%
- [ ] F2.3 status jurídico confirmado em fonte de 2026
- [ ] F2.4 auditoria de simetria
- [ ] F2.5 somatórias + texto de metodologia
- [ ] F2.6 check:links >= 95%

## Fase 3 — Dados
- [ ] F3.1 schemas Zod
- [ ] F3.2 fetch-series
- [ ] F3.3 validate, check-links, aggregates + testes
- [ ] F3.4 mandatos + utilitários

## Fase 4 — Site
- [ ] F4.1 design system
- [ ] F4.2 componentes
- [ ] F4.3 páginas (uma linha por rota da seção 14.1)
- [ ] F4.4 gráficos
- [ ] F4.5 OG e SEO
- [ ] F4.6 performance

## Fase 5 — QA
- [ ] F5.1 técnico + Lighthouse
- [ ] F5.2 screenshots revisadas
- [ ] F5.3 revisão editorial (0 alta)
- [ ] F5.4 code-review, simplify, security-review

## Fase 6 — Deploy e relatório
- [ ] F6.1 ship-gate
- [ ] F6.2 README de deploy
- [ ] F6.3 RELATORIO-FINAL
- [ ] F6.4 release v1.0.0 + stop do loop
```
