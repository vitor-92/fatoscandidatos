---
name: checagem-fatos
description: Use when writing, verifying or reviewing any fact, legal case, status or amount on the Fatos Candidatos site — evidence threshold, legal-status taxonomy, common traps (accusation vs conviction, scheme total vs amount attributed), symmetry checklist, contested facts.
---

# Checagem de fatos

## Limiar de evidência
- Fato entra só com **≥ 1 fonte primária** ou **≥ 2 secundárias independentes**, todas abertas nesta execução, com `trecho` literal.
- `verificado_em` = data da última abertura da fonte que sustenta o fato.
- Na dúvida, **não publicar**: registrar em `docs/LACUNAS.md`.

## Taxonomia de status jurídico
Valores e exemplos em `references/taxonomia.md`. Resumo: `investigado` · `denunciado` · `reu` · `condenado_1a_instancia` · `condenado_2a_instancia` · `condenado_transito_em_julgado` · `condenacao_anulada` · `absolvido` · `arquivado` · `prescrito` · `acordo` · `improcedente` · `sem_envolvimento_pessoal`.
- Status sempre com `status_atualizado_em` (data da fonte mais recente que confirma o status).
- Se o processo teve várias fases, o status é a **última**; o histórico vai em `linha_do_tempo`.
- Anulação: informar motivo (incompetência do juízo, suspeição, nulidade de provas).
- Arquivamento: informar motivo (falta de provas, pedido do MP, decisão de tribunal, prescrição).

## Armadilhas
| Armadilha | Correto |
|---|---|
| "Denunciado" escrito como "condenado" | Usar o status exato da fase atual. |
| Valor total do esquema atribuído ao candidato | Separar: valor que a acusação atribui **ao candidato** vs valor total do esquema (escopo `governo`/`partido`). |
| Valor nominal de 2005 somado com valor de 2024 | Gravar `ano_referencia`; somatória corrige pelo IPCA. |
| "Investigado" ≠ "réu" | Réu só após recebimento da denúncia. |
| Manchete ≠ decisão | Ler a decisão ou nota do tribunal; manchete pode exagerar. |
| Delação ≠ prova | Afirmação de delator é "segundo a delação de X"; nunca fato. |
| Condenação anulada apagada | Mostrar que houve condenação **e** que foi anulada, com motivo. |
| Parente/ministro tratado como o candidato | Escopo `familia_entorno` ou `governo`; status `sem_envolvimento_pessoal` se o candidato não foi parte. |
| Valor "bloqueado" somado como "desviado" | Tipos separados: `alegado`, `condenacao_vigente`, `condenacao_anulada`, `recuperado`, `bloqueado`. |

## Fato contestado
Quando há versões conflitantes (defesa nega, tribunais divergem, números diferentes entre fontes):
```json
"contestado": true,
"versoes_conflitantes": "MP-RJ afirma X [fonte 0]; a defesa afirma Y [fonte 1]."
```
Sempre registrar a versão da defesa quando publicada em fonte de referência.

## Checklist de simetria (rodar ao fim de cada trilha)
- [ ] Mesmas categorias preenchidas para os dois candidatos.
- [ ] Mesma profundidade (nº de fatos e fontes primárias) por categoria; diferença > 30% justificada em `docs/DECISOES.md`.
- [ ] Mesmo tratamento para casos análogos: arquivamentos e anulações dos dois lados com o mesmo nível de detalhe.
- [ ] Versão da defesa presente nos dois lados quando existir.
- [ ] Mesmo vocabulário (verbos de status idênticos).
- [ ] Realizações e controvérsias presentes para os dois.

## Re-verificação amostral (F2.2)
Sortear 20% por arquivo; reabrir cada URL; confirmar que o `trecho` existe (busca de substring normalizada: sem acento, minúsculas, espaços colapsados) e sustenta o `resumo`. Falha > 5% obriga revisar 100% do arquivo.
