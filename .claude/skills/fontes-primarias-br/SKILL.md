---
name: fontes-primarias-br
description: Use when researching any fact, number, legal case or quote for the Fatos Candidatos site — defines source hierarchy, where to find Brazilian primary sources (STF, STJ, TSE, Senado, IBGE, BCB), the Fonte object format, and Wayback archiving.
---

# Fontes primárias (Brasil)

## Hierarquia (use a mais alta disponível)
1. **Primária**: documento oficial, decisão judicial, acórdão, denúncia, Diário Oficial (DOU), PDF do TSE, API estatística oficial (BCB, IBGE, Ipea, INPE), dados abertos do Senado/Câmara, notícia institucional do próprio órgão (stf.jus.br/noticias, tse.jus.br, agencia.senado.leg.br).
2. **Agência pública**: Agência Brasil (EBC), Agência Senado, Agência Câmara.
3. **Imprensa de referência**: g1, Folha, Estadão, O Globo, Valor, Reuters, BBC Brasil, Poder360, Nexo, CNN Brasil, UOL.
4. **Checadores**: Aos Fatos, Lupa, Comprova, Estadão Verifica, Fato ou Fake.

Regra: fato sustentado por **≥ 1 primária** ou **≥ 2 secundárias independentes** (veículos diferentes que não citam um ao outro como única base).

## Não serve como fonte única
Redes sociais (só servem como prova de que a declaração existiu, se o post oficial for acessível), blogs partidários, sites de partidos/candidatos (servem para "o candidato afirma X", nunca para fato), Wikipédia (só para achar a fonte original), sites sem autoria, agregadores.

## Onde achar
Ver `references/onde-achar.md`.

## Objeto Fonte (obrigatório)
```json
{
  "titulo": "Título exato da página ou documento",
  "veiculo": "STF",
  "url": "https://...",
  "tipo": "primaria",
  "data_publicacao": "2021-03-08",
  "data_acesso": "2026-10-07",
  "arquivo_url": "https://web.archive.org/web/2026.../https://...",
  "trecho": "Trecho literal copiado da página, até 300 caracteres, que sustenta o fato."
}
```
- `tipo`: `primaria` | `secundaria` | `checagem`.
- `trecho` é **literal** (copiado, não parafraseado). Se a página está em outra língua, copiar no original.
- `data_acesso` = data em que você abriu de fato a URL nesta execução.
- Nunca construir URL "provável". Só gravar URL que você abriu e que respondeu com o conteúdo.

## Como verificar
1. WebSearch (modo extended para 2024–2026 ou nicho) para localizar.
2. WebFetch da URL exata; confirmar que o conteúdo sustenta o fato; copiar trecho.
3. Se WebFetch falhar (403, JS), tentar `curl -sL -A "Mozilla/5.0" URL`; tentar versão AMP, versão de impressão, ou o mesmo fato em Agência Brasil/Senado.
4. Paywall: procurar mesma informação em fonte aberta. Se não houver, não usar; registrar em `docs/LACUNAS.md`.

## Wayback (opcional, não bloqueante)
- Consultar snapshot existente: `https://archive.org/wayback/available?url=<url>` (JSON com `archived_snapshots.closest.url`).
- Pedir novo: `curl -s -I "https://web.archive.org/save/<url>"` (pode demorar/falhar; não repetir mais de 1 vez).
- Se falhar, deixar `arquivo_url` ausente. Nunca inventar URL de snapshot.

## Registro de falhas
`docs/LACUNAS.md`: `- [área] o que faltou · onde procurou · data`.
