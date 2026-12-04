# API_CONTRACT — Web App (doGet / doPost) — v0.3.0

## Envelope (obrigatório)
```json
{"success": true, "data": {}, "error": null}
{"success": false, "data": null, "error": {"code": "VALIDATION_ERROR", "message": "..."}}
```

## Actions (POST `{action, payload}`)
| Action | Payload | Retorno |
|---|---|---|
| `listCursos` | `{}` | `{cursos: [...]}` |
| `getCurso` | `{id}` | `{curso}` |
| `matricular` | `{aluno_email, curso_id}` | `NOT_IMPLEMENTED` (Fase 1/2) |
| `getProgresso` | `{matricula_id}` | `{matricula_id, aulas_concluidas: [...], total_concluidas}` |
| `concluirAula` | `{matricula_id, aula_id}` | `{progresso}` — idempotente |
| `completeProgress` | `{matricula_id, aula_id}` | alias de `concluirAula` |
| `avaliar` | `{matricula_id, nota, comentario}` | `NOT_IMPLEMENTED` (Fase 1/2) |
| `enqueueEmail` | `{to, template?, vars?, subject?, bodyHtml?}` | `{id, to, status: "pending", template}` |
| `emailStatus` | `{}` | `{total, pending, sent, failed, sentToday, dailyQuota, lastRun}` |

## Rotas HTTP (nomes amigáveis)
| Rota | Método | Action |
|---|---|---|
| `/api/email/enqueue` | POST | `enqueueEmail` |
| `/api/email/status` | GET (`?action=emailStatus`) | `emailStatus` |
| `/api/progress/complete` | POST | `concluirAula` |
| `/api/cursos` | GET (`?action=listCursos`) | `listCursos` |

O Web App do Apps Script só tem um `doGet`/`doPost`: as rotas acima são
mapeadas para `action` no `Router.gs` (o path não existe no GAS; o cliente
envia `{action, payload}` no corpo do POST ou `?action=` no GET).

## E-mail (`enqueueEmail`)
- `to`: e-mail válido obrigatório. `template`: um de `boas-vindas`,
  `lembrete-aula`, `certificado` (ver `src/gas/EmailService.gs`); sem
  template, `subject` (≤ 200 caracteres) e `bodyHtml` (≤ 100000) são
  obrigatórios. `vars`: objeto com as variáveis do template (`nome`,
  `curso`, `aula`, `link`).
- O e-mail **não** é enviado na hora: entra na fila `EmailQueue` com status
  `pending` e é enviado pelo trigger de tempo (`processEmailQueue`).
- Tentativas: até 3 por item; após a 3ª falha o item fica `failed` com o
  erro registrado (sem stack trace).

## Erros
`VALIDATION_ERROR` (400) · `NOT_FOUND` (404) · `UNAUTHORIZED` (401) ·
`QUOTA_EXCEEDED` (429) · `LOCK_BUSY` (429, fila ou progresso em processamento
concorrente) · `NOT_IMPLEMENTED` (501) · `INTERNAL_ERROR` (500).
Nunca devolver stack trace.
