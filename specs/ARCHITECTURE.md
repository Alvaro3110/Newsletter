# ARCHITECTURE — Plataforma Educacional Porto Bank

## Diagrama
```
Frontend (HtmlService) — logo Porto + tokens
  → google.script.run / doGet-doPost
  → Router (único doGet/doPost)
  → Services (Curso, Aluno, Progresso, Avaliacao, Email, Form)
  → Repositories (Sheets, Drive)
  → Sheets (fonte operacional) + Drive (arquivos)
  → Jobs (trigger tempo + fila em PropertiesService)
```

## Decisões (ver ADRs em docs/adrs/)
- Sheets como fonte operacional, não banco relacional.
- Envelope JSON único em todos os endpoints.
- Batch em Sheets; LockService em escrita concorrente.
- clasp + Git como fonte da verdade; GAS como destino.

## Contratos
Ver `API_CONTRACT.md` e `DATA_MODEL.md`.
