# ARCHITECTURE — Plataforma Educacional Porto Bank

## Diagrama
```
Frontend (HtmlService) — SPA por hash (#/, #/cursos, #/curso/:id, #/aula/:id, #/progresso)
  → google.script.run / doGet-doPost
  → Router (único doGet/doPost, actions listCursos/getCurso/concluirAula/getProgresso/enqueueEmail/emailStatus)
  → Services (CourseCatalog, ProgressService, EmailService)
  → Repositories (Sheets, Drive)
  → Sheets (fonte operacional) + Drive (arquivos)
  → Jobs (trigger tempo 30 min + fila EmailQueue em Sheet + checkpoint em PropertiesService)
  → GmailApp (envio em lote, com cota diária)
Conteúdo: content/courses/*.json (fonte de verdade no Git) — embutido no
frontend no build manual, pois o clasp só envia .gs/.html (ver abaixo).
```

## Decisões (ver ADRs em docs/adrs/)
- Sheets como fonte operacional, não banco relacional.
- Envelope JSON único em todos os endpoints.
- Batch em Sheets; LockService em escrita concorrente.
- clasp + Git como fonte da verdade; GAS como destino.
- E-mail nunca é enviado no request: fila em Sheet + trigger em lote,
  com cota diária e parada antes de 5 min (G01). Templates com variáveis
  escapadas; só o escopo `gmail.send` (já presente desde a v0.1).
- Progresso: Sheet `Progresso` como fonte de verdade (ADR 0001);
  `localStorage` só como fallback fora do GAS (modo demonstração).
- Conteúdo de curso em JSON no repositório: o `clasp` ignora `.json`
  (`.claspignore` só envia `.gs`/`.html`/manifest), então o JSON do curso
  Copilot é embutido em `src/web/index.html` e o catálogo do backend
  espelha os metadados. Sincronizar os três ao editar o curso; um passo
  de build automatizado pode substituir a cópia manual no futuro.

## Contratos
Ver `API_CONTRACT.md` e `DATA_MODEL.md`.
