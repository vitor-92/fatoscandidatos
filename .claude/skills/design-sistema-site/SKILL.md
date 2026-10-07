---
name: design-sistema-site
description: Use when building or styling any page or component of the Fatos Candidatos site — design tokens (type, spacing, neutral candidate colors validated for color blindness, dark mode), component inventory, side-by-side comparison layout, WCAG 2.2 AA, SEO/Open Graph per page.
---

# Design system — Fatos Candidatos

## Princípios
1. **Sobriedade de serviço público**: parecer referência/arquivo, não campanha. Muito branco, hierarquia tipográfica, dados em destaque.
2. **Simetria visual**: os dois candidatos sempre com o mesmo tamanho, peso e destaque. Ordem fixa em todo o site: **alfabética do nome de urna** — "Flávio Bolsonaro" à esquerda/primeiro, "Lula" à direita/segundo. Registrado em `docs/DECISOES.md`.
3. **Cores neutras**: nenhuma cor partidária. Vermelho (PT), azul/amarelo (PL) e verde-amarelo (bandeira usada em campanha) proibidos como cor de candidato.
4. **Fonte em todo lugar**: cada número tem chamada `[n]` ou rodapé de gráfico com a fonte.

## Tokens (CSS custom properties em `src/styles/tokens.css`)
Cor de candidato (validada com o validador do skill `dataviz`, adjacente, ambos os modos, ΔE CVD ≥ 26):
| Token | Claro | Escuro | Uso |
|---|---|---|---|
| `--c-flavio` | `#eb6834` (laranja) | `#d95926` | marca/linha/barra do Flávio e do governo Bolsonaro |
| `--c-lula` | `#4a3aa7` (violeta) | `#9085e9` | marca/linha/barra do Lula e governos Lula |
| `--c-flavio-wash` | laranja 10% | 14% | faixa de mandato, fundo de card |
| `--c-lula-wash` | violeta 10% | 14% | idem |
Texto **nunca** na cor do candidato (usar tinta primária/secundária com um marcador colorido ao lado).

Superfícies e tinta: `--surface-0` página `#f9f9f7`/`#0d0d0d` · `--surface-1` cartão `#fcfcfb`/`#1a1a19` · `--ink-1` `#0b0b0b`/`#ffffff` · `--ink-2` `#52514e`/`#c3c2b7` · `--ink-3` (muted, só ≥ 18px ou ícones) `#898781` · `--line` `#e1e0d9`/`#2c2c2a` · `--axis` `#c3c2b7`/`#383835` · `--focus` `#2a78d6`/`#3987e5`.
Status jurídico (sempre ícone + rótulo, nunca só cor): neutro cinza para investigação/denúncia; `--st-critical #d03b3b` para condenação vigente; `--st-warning #fab219` (com texto escuro) para condenação anulada/em recurso; `--st-good #0ca30c` para absolvido/arquivado; cinza para prescrito/sem envolvimento.

Tipografia: texto **Inter** (variável, local via `@fontsource-variable/inter`), números tabulares em tabelas (`font-variant-numeric: tabular-nums`). Escala: 14 / 16 (base) / 18 / 20 / 24 / 30 / 36 / 48. Altura de linha 1,6 texto, 1,2 títulos. Medida de leitura 65–75 caracteres.
Espaçamento: escala 4 px (4, 8, 12, 16, 24, 32, 48, 64, 96). Raio 8 px cartões, 4 px etiquetas. Sombras mínimas; preferir borda hairline.
Dark mode: `prefers-color-scheme` + toggle que grava `data-theme` no `<html>` (localStorage em try/catch, script inline no `<head>` para evitar flash).

## Componentes (briefing §14.2) — contratos em `references/componentes.md`

## Layout
- Container 1200 px, gutter 16 px no mobile, 24 px ≥ 768 px.
- **Comparação lado a lado**: grid 2 colunas ≥ 768 px; no mobile empilha com cabeçalho fixo do candidato em cada bloco (nome + marcador colorido), nunca depende da posição para identificar.
- Navegação: header com logo textual, menu (Candidatos, Comparar, Economia, Desenvolvimento, Justiça, Planos, Posições, Linha do tempo, Fontes), menu hambúrguer acessível no mobile (`<details>` ou botão com `aria-expanded`).
- Rodapé: "Projeto independente, sem vínculo com partidos ou candidatos. Não é propaganda eleitoral." + dados atualizados em + links Metodologia/Fontes/Sobre + licenças.

## Acessibilidade (WCAG 2.2 AA)
Contraste ≥ 4,5:1 texto, ≥ 3:1 elementos gráficos; foco visível 2 px `--focus` com offset; `SkipLink`; landmarks (`header`, `nav`, `main`, `footer`); um `h1` por página; tabelas com `<caption>` e `scope`; gráficos com tabela equivalente; alvos de toque ≥ 24×24 (preferir 44); `prefers-reduced-motion`; `lang="pt-BR"`.

## SEO / compartilhamento
Por página: `<title>` "Assunto · Fatos Candidatos", `meta description` ≤ 160 chars, `canonical`, OG (`og:title`, `og:description`, `og:image` 1200×630, `og:locale pt_BR`, `og:type`), Twitter `summary_large_image`, JSON-LD `WebSite`/`Dataset` onde couber. Sitemap e robots.
