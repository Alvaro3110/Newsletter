# ARCHITECTURE — ver specs/ARCHITECTURE.md (fonte da verdade)

Este arquivo é o espelho vivo da arquitetura. Ao fim de cada fase, o @docs
atualiza este arquivo a partir do diff real — nunca do planejado.

Estado atual: v0.3.0 — backend GAS com Router por action, EmailService
(fila EmailQueue + trigger), ProgressService (aba Progresso, idempotente),
CourseCatalog (6 cursos) e SPA em `src/web/index.html` (Home, catálogo,
detalhe, aula, progresso; `google.script.run` com fallback mock/localStorage).
Conteúdo do curso Copilot em `content/courses/copilot-documentos-ia.json`.
