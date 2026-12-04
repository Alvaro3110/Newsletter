# Prompt /swarm — Fase 4 — Testes, Validação e Deploy

> Copie tudo abaixo (a partir de `/swarm`) e cole no Antigravity.
> Pré-requisito: `APROVADO FASE 3`. Esta fase NÃO implementa features novas — só hardening e deploy.

```
/swarm Fase 4 — Testes, Validação e Deploy — Plataforma Educacional Porto Bank Bank.

Não implemente features novas. Apenas hardening, testes e deploy.
Leia .antigravity/HARNESS.md, GUARDRAILS.md (todos) e docs/RUNBOOK.md (rascunho).

Divida em lanes sem colisão de arquivo:
- @qa-carga — possui tests/LOAD_TEST.md, testes de carga leve (30 execuções simultâneas) e de cota (e-mail/UrlFetch/trigger).
- @security — possui docs/SECURITY_REVIEW.md, revisão de escopos OAuth, acesso e LGPD (nenhum dado real em logs).
- @deploy-runbook — possui docs/RUNBOOK.md e docs/DEPLOY.md, deploy staging, validação, deploy prod versionado e plano de rollback testado.
- @docs — possui docs/CHANGELOG.md v1.0.0 e README.md final.

Adicione um @verifier em modelo diferente dos workers. O verifier re-roda TODOS os testes das Fases 1–3, lê os diffs e só aprova se: (1) clasp push + version + deploy -i <prodId> executados e documentados, (2) staging passa em todos os testes, (3) revisão de segurança sem violação de G06/G07, (4) rollback testado — voltar para a versão anterior em < 15 min, (5) nenhum dado real em logs. O verifier NÃO edita código.

Só o @deploy-runbook faz clasp push/deploy — e só em staging primeiro; produção só após aprovação humana explícita no board.
Ao final, o coordinator reporta: evidências de cada teste, print de clasp deployments, tempo de rollback e CHANGELOG v1.0.0.
Pare e aguarde aprovação humana para o go-live. NÃO publique em produção sem essa aprovação.
```
