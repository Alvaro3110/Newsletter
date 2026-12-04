# Prompt /swarm — Fase 2 — Integrações com Apps Script

> Copie tudo abaixo (a partir de `/swarm`) e cole no Antigravity.
> Pré-requisito: `APROVADO FASE 1`.

```
/swarm Fase 2 — Integrações com Apps Script — Plataforma Educacional Porto Bank Bank.

Implemente apenas o que está em specs/API_CONTRACT.md e specs/DATA_MODEL.md.
Leia .antigravity/HARNESS.md, GUARDRAILS.md (G01, G02, G03, G09) e SWARM.md §7.

Divida em lanes sem colisão de arquivo:
- @drive — possui src/gas/repositories/DriveRepository.gs (upload/listar por ID, permissão restrita ao domínio, nunca público).
- @forms-email — possui src/gas/services/FormService.gs e EmailService.gs (fila em Sheet + envio em lote; contar por destinatário; nunca enviar em loop sem fila).
- @jobs — possui src/gas/jobs/DailyJob.gs, EmailQueueJob.gs e docs/TRIGGERS.md (máx. 20 triggers; job com checkpoint em PropertiesService, idempotente, lotes < 5 min).
- @docs — possui docs/API_CONTRACT.md (se mudar) e docs/CHANGELOG.md.

Use CacheService para o catálogo de cursos. Valide todo input no servidor, mesmo vindo do Forms.

Adicione um @verifier em modelo diferente dos workers. O verifier lê os diffs e só aprova se: (1) envio de 10 e-mails de teste consome 10 destinatários e registra log, (2) upload no Drive retorna ID e link com permissão de domínio, (3) job diário rodado 2x não duplica nada (idempotência), (4) Forms inválido é rejeitado no servidor. O verifier NÃO edita código.

Só UM worker faz clasp push em dev nesta fase (o @jobs, ao final, após os demais pousarem as mudanças). Os demais NÃO rodam push/deploy.
Ao final, o coordinator reporta as evidências do Gate e a lista de triggers documentada.
Pare e aguarde aprovação humana. NÃO avance para a Fase 3.
```
