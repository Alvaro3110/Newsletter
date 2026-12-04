# GEMINI.md — Porto Bank Educa

> Instruções de projeto lidas automaticamente pelo Antigravity em toda sessão.
> Este arquivo é o resumo executivo. As regras completas vivem em
> `.antigravity/HARNESS.md`, `.antigravity/GUARDRAILS.md` e `.antigravity/SWARM.md`
> — leia esses três arquivos antes de escrever qualquer código.
> Em caso de conflito, vale o HARNESS, depois os GUARDRAILS.

## O que é

Plataforma educacional da **Porto Bank** (educação financeira na prática:
conta digital, cartão, Pix, investimentos, consórcio, financiamento) em
**Google Apps Script (V8) + clasp + Git**, com frontend HtmlService.
Versão atual: **v0.3.0** — e-mail por fila, telas Home/Catálogo/Aula/Progresso
e o curso "Documentos com IA — Microsoft Copilot" (6 módulos, 14 aulas).

## Mapa do projeto

- `AGENTS.md` — instruções para qualquer agente que abrir o projeto.
- `.antigravity/` — `HARNESS.md`, `GUARDRAILS.md` (G01–G10), `SWARM.md`,
  `rules.md`, `prompts/fase-00.md` … `fase-04.md`, `subagents/`.
- `specs/` — fonte da verdade: PRD, ARCHITECTURE, DATA_MODEL, API_CONTRACT,
  SECURITY, BRAND, COURSE_COPILOT. Se não está em `specs/`, não implementa.
- `src/gas/` — backend: `Code.gs` (doGet/doPost), `Router.gs`,
  `EmailService.gs` (fila `EmailQueue`), `ProgressService.gs`,
  `CourseCatalog.gs`, `SheetsUtil.gs`, `appsscript.json`.
- `src/web/index.html` — SPA (Home, catálogo, detalhe, aula, progresso).
- `content/courses/copilot-documentos-ia.json` — fonte de verdade do curso Copilot.
- `docs/` — ARCHITECTURE, RUNBOOK, TRIGGERS, CHANGELOG, guias, ADRs.
- `assets/brand/` — logo Porto Bank (placeholder recriado — substituir pelo
  oficial antes de produção) e `brand-tokens.css`.

## Como trabalhar aqui (método /swarm)

1. **Uma fase por vez, spec-first, Gate provado, humano aprova.**
   Fases 0–4, prompts prontos em `.antigravity/prompts/fase-XX.md`.
2. **Use `/swarm` para cada fase:** a conversa vira coordinator (não escreve
   código), divide a fase em lanes sem colisão de arquivos, com `@verifier`
   (1 a cada 2–4 workers) lendo o diff real e rodando os testes, e `@monitor`
   só se todos ficarem em silêncio. O `/swarm` precisa de **Git** para
   worktrees isoladas — sem Git, os workers colidem nos mesmos arquivos.
3. **Só avance de fase depois de o humano escrever `APROVADO FASE X`.**
   Nunca rode duas fases no mesmo `/swarm`.
4. **Só um worker por swarm pode rodar `clasp push`/`deploy`.**
5. Sem `/swarm` (agente único), execute em sequência: Implementer → Reviewer
   → Docs, e declare cada passo.
6. Docs atualizadas fazem parte do Gate: `README.md`, `docs/ARCHITECTURE.md`,
   `docs/CHANGELOG.md` + spec afetada. Sem docs, a fase não fecha.

## Regras que nunca podem ser quebradas

- Execução GAS máx. **6 min** (parar aos 4,5 min); escrita em Sheet só em
  lote (`getValues`/`setValues`) — nunca `setValue` em loop; `LockService`
  em toda escrita concorrente.
- Todo endpoint responde o envelope `{"success": true, "data": {},
  "error": null}` (ou `error: {"code", "message"}`).
- E-mail **nunca** no request: só fila `EmailQueue` + trigger de 30 min,
  cota diária 100 (consumer) / 1500 (Workspace).
- Escopos mínimos no `appsscript.json`; segredos só em `PropertiesService`.
- **Nunca:** editar no editor web do GAS (fonte é o Git via clasp), commitar
  `.clasprc.json` ou `config/env.json`, usar dado real em DEV (só sintético),
  fazer push/deploy em produção sem aprovação humana explícita.
- `clasp push` atualiza só o `@HEAD`; produção só muda com `clasp deploy`.
- Mudança de contrato, modelo ou escopo gera entrada em `docs/CHANGELOG.md`
  e ADR em `docs/adrs/` se for decisão arquitetural.
