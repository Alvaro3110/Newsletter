# RUNBOOK (rascunho — Fase 4 completa)

- Ambientes: dev / staging / prod (3 scriptId distintos).
- Deploy: `clasp push` → `clasp version` → `clasp deploy -i <id>` → teste na URL.
- Rollback: voltar o deployment para a versão anterior (`clasp deploy -i <id>` na versão anterior) — meta < 15 min.
- Incidentes de cota: verificar `docs/TRIGGERS.md` e logs estruturados; pausar job, não retentar em loop.
