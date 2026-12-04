# ADR 0001 — Sheets como fonte operacional

- **Status:** Aceito (Fase 0)
- **Contexto:** precisamos de um backend sem servidor, integrado ao Workspace, para volume moderado.
- **Decisão:** Google Sheets como fonte operacional; Drive para arquivos; jobs em trigger com checkpoint.
- **Consequências:** limite de 6 min/execução e de escala; se o volume passar de poucos milhares de linhas com alta concorrência, migrar para banco dedicado e sincronizar a partir do Sheets.
