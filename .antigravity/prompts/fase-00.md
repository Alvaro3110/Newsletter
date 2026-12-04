# Prompt /swarm — Fase 0 — Setup do Harness e Specs

> Copie tudo abaixo (a partir de `/swarm`) e cole no Antigravity.
> Modelo do coordinator: o mais forte disponível. Verifier em modelo diferente dos workers.

```
/swarm Fase 0 — Setup do Harness e Specs — Plataforma Educacional Porto Bank Bank (Google Apps Script + clasp).

Leia antes de dividir o trabalho: .antigravity/HARNESS.md, .antigravity/GUARDRAILS.md (G01-G10) e .antigravity/SWARM.md.
Specs de referência: specs/PRD.md, specs/BRAND.md.

Divida o trabalho em lanes sem colisão de arquivo, um worker por lane:
- @specs — possui specs/PRD.md, specs/DATA_MODEL.md, specs/API_CONTRACT.md, specs/SECURITY.md. Não toca código GAS.
- @harness — possui .antigravity/*, config/*, .claspignore, .gitignore. Não toca specs de produto.
- @gas-skeleton — possui src/gas/Code.gs, src/gas/Router.gs, src/gas/appsscript.json. Não toca specs nem docs.
- @brand-docs — possui specs/BRAND.md, assets/brand/*, src/web/index.html (casca com logo e tokens Porto). Não toca backend.
- @docs — possui README.md e docs/CHANGELOG.md v0.1.0. Não inventa endpoint, coluna ou fluxo.

Entregue:
1. Estrutura de pastas conforme HARNESS.md
2. appsscript.json com escopos mínimos: spreadsheets, drive.readonly, gmail.send, script.external_request
3. specs/PRD.md, ARCHITECTURE.md, DATA_MODEL.md, API_CONTRACT.md, SECURITY.md
4. .clasp.json de exemplo por ambiente (dev/staging/prod), .claspignore, .gitignore (nunca commitar .clasprc.json)
5. Code.gs mínimo com doGet/doPost + router + envelope {success,data,error}
6. Dados sintéticos em tests/test-data.json (nenhum dado real)
7. Logo Porto Bank em assets/brand/porto-bank-logo.svg (placeholder — ver specs/BRAND.md) aplicado na casca do frontend

NÃO implemente regra de negócio, UI final ou integração real nesta fase.
Só UM worker faz clasp push (o @gas-skeleton). Os demais NÃO rodam clasp push/deploy.

Adicione um @verifier em modelo diferente dos workers. O verifier lê os diffs, roda clasp push em dev e curl no doGet, e só aprova se: (1) push em dev sem erro, (2) doGet retorna envelope JSON, (3) specs sem TODO aberto, (4) docs atualizadas. O verifier NÃO edita código — devolve o problema ao autor.

Ao final, o coordinator reporta: lista de arquivos criados, evidência do push + curl, e CHANGELOG atualizado.
Pare e aguarde aprovação humana. NÃO avance para a Fase 1.
```
