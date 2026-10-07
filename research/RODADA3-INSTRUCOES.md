# Rodada 3 — instruções comuns (pesquisa com busca na web restabelecida)

Data: 2026-10-07. A cota de WebSearch voltou. Esta rodada fecha lacunas deixadas quando a busca estava esgotada.

## Leia antes de começar
1. `research/INSTRUCOES-SUBAGENTES.md` — formatos JSON e regras de pesquisa.
2. `research/REGRAS-CORRECAO-F53.md` — regras editoriais e de somatória (obrigatórias).
3. `research/CRITERIO-CASOS-PESSOAIS.md` — critério de inclusão de casos (trilhas jurídicas).
4. `.claude/skills/checagem-fatos/SKILL.md` (+ `references/taxonomia.md`), `.claude/skills/fontes-primarias-br/SKILL.md`, `.claude/skills/redacao-editorial/SKILL.md`.
5. `docs/LACUNAS.md` e `docs/RELATORIO-FINAL.md` (seção 3) — lista de pendências.
6. Schemas exatos em `src/lib/schemas.ts`.

## Ferramentas
- Carregue com ToolSearch `select:WebSearch,WebFetch`. Use `mode: "extended"` para fatos de 2019–2026, casos jurídicos e assuntos de nicho; `standard` para buscas simples.
- Abra cada página antes de gravar (WebFetch ou `curl -sL -A "Mozilla/5.0"`). Páginas do Planalto estão em windows-1252. Notícias do STF podem exigir Chrome headless: `"C:/Program Files/Google/Chrome/Application/chrome.exe" --headless=new --dump-dom URL`.
- Scripts próprios ficam em uma pasta sua dentro do scratchpad (`.../scratchpad/<seu-nome>/`), nunca na raiz do scratchpad (outros agentes usam).

## Regras
- Nunca inventar. Trecho literal (até 300 caracteres) de página aberta nesta sessão.
- Limiar: ≥ 1 fonte primária ou ≥ 2 veículos secundários distintos. Ao reforçar item "Fonte única", procure fonte primária (documento oficial, nota do órgão, vídeo/transcrição oficial) ou um segundo veículo de referência independente.
- Simetria: mesmo critério, mesma profundidade, mesmo vocabulário para os dois candidatos.
- Edite somente os arquivos do seu escopo. Preserve itens verificados; registre remoções com motivo.
- Ao final: `npm run validate:data` com 0 erros. Não faça `git commit`.
- Registre ações, fontes consultadas, descartes e lacunas restantes em `research/R3-<seu-escopo>.md`.
- Resposta final curta (≤ 200 palavras): o que mudou, o que ficou pendente.
