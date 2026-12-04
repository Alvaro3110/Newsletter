# Rules — Porto Bank Educa (Antigravity)

> Este arquivo é lido pelo Antigravity ao abrir o projeto.
> Regras completas em `.antigravity/HARNESS.md` e `.antigravity/GUARDRAILS.md`.

1. Uma fase por vez. Prompts em `.antigravity/prompts/fase-00.md` … `fase-04.md`.
   Não avance sem `APROVADO FASE X` do humano.
2. Spec-first: se não está em `specs/`, não implemente. Mudança de spec exige ADR.
3. Google Apps Script: execução máx. 6 min; nunca escreva em Sheet dentro de loop;
   use `LockService` em escrita concorrente; envelope `{success, data, error}` sempre.
4. `clasp push` atualiza só o `@HEAD`. Produção só muda com `clasp deploy`.
   Só 1 worker faz push/deploy por `/swarm`.
5. Marca Porto Bank: vela de 3 listras + “Porto” + “Bank”, azul Porto como base,
   tokens só em `assets/brand/brand-tokens.css`, `alt="Porto Bank"` no logo.
6. Nunca commitar `.clasprc.json` ou `config/env.json`. Nunca usar dado real em DEV.
7. Ao fim de cada fase, atualize README, ARCHITECTURE e CHANGELOG — sem docs, não fecha.
