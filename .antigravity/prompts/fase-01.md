# Prompt /swarm — Fase 1 — Arquitetura e MVP

> Copie tudo abaixo (a partir de `/swarm`) e cole no Antigravity.
> Pré-requisito: `APROVADO FASE 0` registrado em docs/CHANGELOG.md.

```
/swarm Fase 1 — Arquitetura e MVP — Plataforma Educacional Porto Bank Bank.

Base: specs/ da Fase 0 aprovada. Não altere DATA_MODEL.md sem ADR em docs/adrs/.
Leia .antigravity/HARNESS.md, GUARDRAILS.md (G01-G05 obrigatórios) e SWARM.md §7 (só 1 deployer).

Divida em lanes sem colisão de arquivo:
- @router-auth — possui src/gas/Router.gs, Auth.gs, Logger.gs (log estruturado JSON).
- @curso-service — possui src/gas/services/CursoService.gs e src/gas/repositories/SheetsRepository.gs (batch getValues/setValues, nunca setValue em loop).
- @aluno-service — possui src/gas/services/AlunoService.gs, com LockService na matrícula.
- @web-mvp — possui src/web/index.html e app.js (mínimo, com logo e tokens Porto de assets/brand/).
- @docs — possui docs/ARCHITECTURE.md e docs/CHANGELOG.md.

Implemente apenas: Router (doGet/doPost), Auth por domínio Porto, Logger, CursoService.listar, AlunoService.matricular, SheetsRepository. Dados sintéticos apenas.
Regras: máx. 150 linhas por função. Envelope JSON em todas as respostas. Códigos de erro: VALIDATION_ERROR, NOT_FOUND, UNAUTHORIZED, QUOTA_EXCEEDED.

Adicione um @verifier em modelo diferente dos workers. O verifier lê os diffs, roda os testes em tests/gas-tests.gs e só aprova se: (1) listar cursos < 2s com 500 linhas, (2) 2 matrículas simultâneas não duplicam, (3) input inválido retorna envelope com código, sem stack trace, (4) grep por setValue( em loop retorna zero. O verifier NÃO edita código.

Só o @router-auth faz clasp push em dev nesta fase. Os demais NÃO rodam push/deploy.
Ao final, o coordinator reporta: evidências do Gate, tempo de listar, teste de concorrência e docs atualizadas.
Pare e aguarde aprovação humana. NÃO avance para a Fase 2.
```
