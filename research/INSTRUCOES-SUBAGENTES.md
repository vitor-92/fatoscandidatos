# Instruções comuns para subagentes de pesquisa

Data de hoje: **2026-10-07**. O 1º turno da eleição presidencial de 2026 ocorreu em 4 de outubro de 2026; o 2º turno está marcado para 25 de outubro de 2026. Seu conhecimento interno pode estar desatualizado: **pesquise na web** tudo de 2024–2026 (WebSearch com `mode: "extended"` para fatos recentes/nicho) e confirme abrindo a página (WebFetch). As ferramentas WebSearch/WebFetch podem estar como "deferred": carregue com ToolSearch `select:WebSearch,WebFetch` antes de usar.

## Leia antes de começar (com cat/Read)
1. `docs/BRIEFING.md` — seções 2 (regras invioláveis), 11 (modelo de dados) e 12 (taxonomia jurídica).
2. `.claude/skills/fontes-primarias-br/SKILL.md` e `references/onde-achar.md`.
3. `.claude/skills/checagem-fatos/SKILL.md` e `references/taxonomia.md`.
4. `.claude/skills/redacao-editorial/SKILL.md`.
5. Para séries: `.claude/skills/dados-economicos-br/SKILL.md` e `references/apis.md`.

## Regras que não podem ser quebradas
- **Nunca inventar** fato, número, data, URL, citação ou trecho. Toda URL gravada foi aberta por você nesta sessão e o conteúdo sustenta a afirmação. Se não conseguir abrir, não grave.
- `trecho`: cópia **literal** (até 300 caracteres) do texto da fonte. Não parafrasear dentro de `trecho`.
- Limiar: ≥ 1 fonte primária **ou** ≥ 2 secundárias independentes por item. Se só tiver 1 secundária, inclua mesmo assim só se for veículo de referência e marque no `research/<trilha>.md` como "fonte única secundária" — o agente principal decide.
- Linguagem neutra, sem adjetivos valorativos. Atribuir alegações a quem as fez.
- Status jurídico com a taxonomia exata e a data da fonte mais recente.
- Registrar o que não encontrou em `research/<trilha>.md` na seção "Lacunas".
- **Não fazer `git commit`** e não editar arquivos fora dos seus arquivos de saída. O agente principal integra e commita.
- Não perguntar nada ao usuário. Decidir e registrar a decisão nas notas.
- Orçamento: cerca de 150 chamadas de ferramenta. Grave os JSON **incrementalmente** (a cada ~10 itens), para não perder trabalho se for interrompido.

## Formato dos arquivos JSON
- Cada arquivo de saída é um **array JSON** de objetos (UTF-8, indentação de 2 espaços).
- `id`: slug único em minúsculas com hífens, prefixado pelo candidato/governo (ex.: `lula-prouni-2005`, `flavio-eleito-senador-2018`).
- Datas ISO `AAAA-MM-DD` (ou `AAAA-MM` / `AAAA` se a fonte só der isso).
- Ao terminar, validar sintaxe: `node -e "JSON.parse(require('fs').readFileSync('<arquivo>','utf8')); console.log('ok')"`.

### Fato (src/data/fatos/lula.json, src/data/fatos/flavio.json)
```json
{
  "id": "lula-prouni-2005",
  "candidato": "lula",
  "escopo": "pessoal",
  "categoria": "realizacao",
  "tema": "educacao",
  "titulo": "Lei 11.096/2005 instituiu o ProUni",
  "resumo": "Texto neutro de até 60 palavras com o quê, quando, resultado medido.",
  "detalhes": "opcional, markdown curto",
  "data_inicio": "2005-01-13",
  "contestado": false,
  "fontes": [ { "titulo": "...", "veiculo": "Planalto", "url": "https://...", "tipo": "primaria", "data_publicacao": "2005-01-13", "data_acesso": "2026-10-07", "trecho": "..." } ],
  "verificado_em": "2026-10-07"
}
```
- `categoria`: `biografia` | `carreira` | `realizacao` | `posicao` | `controversia` | `eleicao_2026`.
- `escopo` nos fatos de trajetória: `pessoal` (atos do próprio candidato; para Lula, atos de governo que ele assinou como presidente também são `pessoal` na categoria `realizacao`).
- `tema` (quando aplicável): `economia` | `social` | `educacao` | `saude` | `seguranca` | `ambiente` | `infraestrutura` | `politica_externa` | `instituicoes` | `costumes` | `trabalho` | `previdencia` | `tributacao` | `agro`.
- Se `contestado: true`, `versoes_conflitantes` é obrigatório.

### CasoJuridico (src/data/juridico/lula.json, src/data/juridico/flavio.json)
```json
{
  "id": "lula-triplex-guaruja",
  "candidato": "lula",
  "escopo": "pessoal",
  "nome": "Triplex do Guarujá",
  "orgao": "13ª Vara Federal de Curitiba / TRF4 / STJ / STF",
  "crimes_imputados": ["corrupção passiva", "lavagem de dinheiro"],
  "resumo": "Até 80 palavras, neutro.",
  "linha_do_tempo": [ { "data": "2016-09-14", "evento": "MPF oferece denúncia.", "fonte_idx": 0 } ],
  "status": "condenacao_anulada",
  "status_motivo": "Texto curto: motivo da anulação/arquivamento, se aplicável.",
  "status_atualizado_em": "2026-10-07",
  "valores": [ { "tipo": "alegado", "brl_nominal": 3700000, "ano_referencia": 2016, "descricao": "O que o valor representa, segundo a fonte.", "fonte_idx": 0 } ],
  "envolvidos_relevantes": ["..."],
  "contestado": false,
  "fontes": [ ... ],
  "verificado_em": "2026-10-07"
}
```
- `escopo`: `pessoal` só se o candidato foi investigado/denunciado/réu; casos de governo/partido/família usam `governo` | `partido` | `familia_entorno`, e `status` reflete a situação **do candidato** (`sem_envolvimento_pessoal` se ele não é parte), com o status dos envolvidos descrito em `resumo`/`linha_do_tempo`. Para esses casos adicione `status_envolvidos` (texto curto, ex.: "Jair Bolsonaro: condenado_transito_em_julgado em AAAA-MM-DD").
- `valores[].tipo`: `alegado` | `condenacao_vigente` | `condenacao_anulada` | `recuperado` | `bloqueado`. `brl_nominal` em reais (número, sem formatação). `fonte_idx` aponta para `fontes[]`. Só valores que a fonte informa explicitamente.
- `status`: taxonomia do briefing §12 exatamente.

### Notas
`research/<trilha>.md`: fontes consultadas e descartadas (com motivo), decisões, lacunas, itens com fonte única, itens contestados.

## Resposta final ao agente principal
Curta (≤ 200 palavras): nº de itens gravados, arquivos escritos, principais lacunas. Não repita o conteúdo dos arquivos.
