# API_CONTRACT — Web App (doGet / doPost)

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
| `matricular` | `{aluno_email, curso_id}` | `{matricula}` |
| `getProgresso` | `{matricula_id}` | `{progresso}` |
| `concluirAula` | `{matricula_id, aula_id}` | `{progresso}` |
| `avaliar` | `{matricula_id, nota, comentario}` | `{avaliacao}` |

## Erros
`VALIDATION_ERROR` (400) · `NOT_FOUND` (404) · `UNAUTHORIZED` (401) ·
`QUOTA_EXCEEDED` (429) · `INTERNAL_ERROR` (500). Nunca devolver stack trace.
