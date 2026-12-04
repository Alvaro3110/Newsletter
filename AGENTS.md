# AGENTS.md — Porto Bank Educa

> Instruções para qualquer agente que abrir este projeto no Antigravity.
> Leia `.antigravity/HARNESS.md` antes de escrever qualquer código.

- **Projeto:** Plataforma Educacional Porto Bank — Google Apps Script + clasp.
- **Marca:** Porto Bank (vela 3 listras + “Porto” + “Bank”). Ver `specs/BRAND.md`.
  Tokens só em `assets/brand/brand-tokens.css`. Logo é placeholder — substituir
  pelo oficial antes de produção.
- **Método:** uma fase por vez, spec-first, Gate provado, humano aprova.
  Prompts prontos em `.antigravity/prompts/fase-00.md` … `fase-04.md`.
  Nunca pule de fase. Nunca rode duas fases no mesmo `/swarm`.
- **Guardrails:** `.antigravity/GUARDRAILS.md` (G01–G10). Violação = Gate reprovado.
- **Código:** `src/gas/` é backend (Apps Script V8); `src/web/` é frontend
  (HtmlService). Um arquivo por domínio, máx. 150 linhas por função,
  envelope `{success, data, error}` em todo endpoint.
- **Nunca:** editar no editor web do GAS (só via clasp + Git), commitar
  `.clasprc.json` ou `config/env.json`, usar dado real em DEV, fazer
  `push`/`deploy` em produção sem aprovação humana explícita.
- **Docs:** atualizar `README.md`, `docs/ARCHITECTURE.md` e `docs/CHANGELOG.md`
  ao fim de cada fase — sem docs, a fase não fecha.
