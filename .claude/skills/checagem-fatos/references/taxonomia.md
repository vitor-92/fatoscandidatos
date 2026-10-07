# Taxonomia de status jurídico — exemplos

| Valor | Quando usar | Exemplo de redação |
|---|---|---|
| `investigado` | Inquérito aberto (PF, MP, STF), sem denúncia. | "É investigado no Inquérito X, aberto em [data]." |
| `denunciado` | MP ofereceu denúncia; juiz ainda não decidiu se recebe. | "Foi denunciado pelo MP-RJ em [data]; a denúncia ainda não foi analisada." |
| `reu` | Denúncia recebida; ação penal em curso. | "Tornou-se réu em [data], quando o [tribunal] recebeu a denúncia." |
| `condenado_1a_instancia` | Sentença condenatória de juiz de 1º grau. | "Foi condenado em 1ª instância em [data] a [pena]; cabe recurso." |
| `condenado_2a_instancia` | Tribunal (TRF/TJ) confirmou. | "A condenação foi confirmada pelo [TRF4] em [data]." |
| `condenado_transito_em_julgado` | Sem recurso possível. | "A condenação transitou em julgado em [data]." |
| `condenacao_anulada` | Tribunal superior anulou. Informar motivo. | "A condenação foi anulada pelo STF em [data], por [incompetência da 13ª Vara Federal de Curitiba]." |
| `absolvido` | Absolvição por mérito. | "Foi absolvido em [data] pelo [juízo]." |
| `arquivado` | Inquérito/ação arquivados. Informar motivo. | "O inquérito foi arquivado em [data], a pedido do [MP], por [motivo]." |
| `prescrito` | Punibilidade extinta pela prescrição. | "A punibilidade foi extinta por prescrição em [data]." |
| `acordo` | Colaboração, leniência, ANPP. | "Firmou acordo de [tipo] em [data]." |
| `improcedente` | Ação cível/eleitoral julgada improcedente. | "A ação foi julgada improcedente em [data]." |
| `sem_envolvimento_pessoal` | Caso do governo/partido/família sem o candidato como parte. | "O candidato não figura como investigado nem réu neste caso." |

## Quando um caso volta a andar
Ex.: condenação anulada e processo remetido a outro juízo → status = situação atual no novo juízo (ex.: `arquivado` se o novo juízo arquivou; `prescrito` se prescreveu). A anulação fica na `linha_do_tempo`.

## Somatória — o que entra em cada tipo
- `alegado`: valor que a acusação (denúncia/MP/PF) atribui ao candidato pessoalmente.
- `condenacao_vigente`: valor fixado em condenação ainda válida (multa, reparação, vantagem indevida reconhecida).
- `condenacao_anulada`: valor que constava de condenação posteriormente anulada.
- `recuperado`: valor efetivamente devolvido aos cofres públicos (acordos, leniências) no caso.
- `bloqueado`: valor bloqueado/sequestrado judicialmente (não é valor desviado).
Nunca somar tipos diferentes num mesmo total.
