# HARNESS — Porto Bank · Plataforma Educacional

> Contrato de controle para os agentes do Google Antigravity.
> Se uma instrução deste arquivo conflitar com um palpite do agente, vale este arquivo.

## 1. Princípio

**Uma fase por vez. Spec-first. Gate provado. Humano aprova.**

Nenhum agente avança de fase sem:
1. entregar os artefatos listados no prompt da fase,
2. provar o Gate de saída com evidência (log, teste, print),
3. atualizar a documentação (DoD de docs),
4. receber `APROVADO FASE X` do humano.

## 2. Papéis

| Papel | Quem | Faz | Não faz |
|---|---|---|---|
| Coordinator | Conversa `/swarm` | Divide a fase em lanes sem colisão, distribui briefs públicos, julga o retorno, reporta ao humano | Não escreve código |
| Worker | `@nome-da-lane` | Implementa só a sua lane / seus arquivos | Não toca arquivo de outro worker |
| Verifier | `@verifier` (1 a cada 2–4 workers) | Lê o diff real, roda os testes, devolve o problema a quem escreveu | Não corrige o código diretamente |
| Monitor | `@monitor` | Dorme; só fala se todo mundo ficar em silêncio antes de terminar | Não implementa |
| Docs | `@docs` | Atualiza README / ARCHITECTURE / CHANGELOG / specs ao fim da fase | Não inventa endpoint, coluna ou fluxo |

Em modo sem `/swarm` (agente único), o mesmo agente deve executar os papéis
em sequência: Implementer → Reviewer → Docs — e declarar cada passo.

## 3. Spec-first

- Se não está em `specs/`, não implementa.
- Se precisa mudar a spec, cria `docs/adrs/NNNN-titulo.md` (Contexto / Decisão /
  Consequências) e pede aprovação humana **antes** de implementar.
- `specs/` é a fonte da verdade. Código que diverge da spec é bug, não evolução.

## 4. Limites do Google Apps Script (guardrails técnicos)

Ver `.antigravity/GUARDRAILS.md` (G01–G10). Resumo executivo:

- Execução: **6 min** por execução (consumer e Workspace). Função customizada: 30 s.
- Triggers: **20 por usuário por script**; runtime total 90 min/dia (consumer) / 6 h/dia (Workspace).
- Simultâneas: 30 por usuário, 1.000 por script.
- E-mail: 100 destinatários/dia (consumer) / 1.500 (Workspace) — contar por destinatário.
- UrlFetch: 20.000/dia (consumer) / 100.000 (Workspace); resposta máx. 50 MB.
- Só GET e POST em Web App. Um único `doGet` e um único `doPost` por projeto.
- `clasp push` atualiza só o `@HEAD`. Produção só muda com `clasp deploy`.

Fonte: https://developers.google.com/apps-script/guides/services/quotas

## 5. Padrões de código

- Um arquivo por domínio: `CursoService.gs`, `AlunoService.gs` — nunca `Utils2.gs`.
- Máx. **150 linhas por função**, uma responsabilidade por função.
- Regra de negócio pura; I/O isolado em `repositories/`.
- Logger estruturado: `{"level":"INFO","action":"matricular","user":"...","ms":120,"ok":true}`
- Envelope único em todo endpoint:
  ```json
  {"success": true, "data": {}, "error": null}
  {"success": false, "data": null, "error": {"code": "VALIDATION_ERROR", "message": "..."}}
  ```
- Códigos de erro: `VALIDATION_ERROR`, `NOT_FOUND`, `UNAUTHORIZED`, `QUOTA_EXCEEDED`, `INTERNAL_ERROR`.
  Nunca devolver stack trace ao usuário.
- Sanitizar entrada antes de escrever em Sheet: prefixar `'` se começar com `= + - @`.
- `LockService.getScriptLock()` em toda escrita concorrente.

## 6. Ambientes e clasp

- 3 projetos GAS distintos: `dev`, `staging`, `prod` — 3 `scriptId` distintos.
- `.clasp.json` por ambiente (ver `config/clasp.dev.json.example`).
- **Nunca** commitar `.clasprc.json` — é credencial OAuth viva.
- **Nunca** editar no editor web do GAS depois que o clasp virou fonte da verdade.
  Git é a fonte, GAS é o destino.
- Sequência de entrega: `clasp push` → `clasp version "mensagem"` → `clasp deploy -i <deploymentId>` → teste na URL do deployment.

## 7. Definition of Done (global — vale para todas as fases)

- [ ] Artefatos da fase entregues, nos caminhos definidos no prompt
- [ ] Gate técnico provado com evidência anexada no board / na resposta
- [ ] Guardrails G01–G10 revisados, sem violação aberta
- [ ] Testes da fase passando (ou checklist assinado, quando não há teste automatizado)
- [ ] Docs atualizadas: `README.md`, `docs/ARCHITECTURE.md`, `docs/CHANGELOG.md` + spec afetada
- [ ] ADR criado se houve decisão arquitetural
- [ ] Nenhum segredo, token ou dado real em código, docs ou logs
- [ ] Humano aprovou: `APROVADO FASE X`

## 8. Regras de documentação (DOCS-01 a DOCS-04)

- **DOCS-01:** ao concluir qualquer fase, o agente DEVE atualizar a documentação
  antes de declarar o Gate passado.
- **DOCS-02:** documentar o que foi entregue e provado — nunca o que foi planejado.
- **DOCS-03:** toda mudança de contrato, modelo ou escopo gera entrada em
  `docs/CHANGELOG.md` e ADR se for decisão arquitetural.
- **DOCS-04:** nenhum arquivo de docs pode conter TODO, placeholder ou ID real de produção.

## 9. Segurança e LGPD

- Escopos mínimos no `appsscript.json`. Justificar qualquer escopo amplo em ADR.
- Execução: `Execute as: Me` + `Access: Anyone within Porto domain` para uso interno.
  `Anyone` anônimo só com autenticação própria na aplicação.
- Segredos só em `PropertiesService.getScriptProperties()`, nunca no código.
- Dados sintéticos em DEV. CPF/e-mail fictícios. Nenhum dado real de aluno/cliente.

## 10. O que o agente nunca faz sem pedir

- Criar, excluir ou alterar deployment de **produção**.
- Mudar `DATA_MODEL.md`, `API_CONTRACT.md` ou escopos OAuth.
- Enviar e-mail real, criar trigger em produção ou compartilhar arquivo no Drive.
- Usar dado real, ID real de Sheet/Drive ou credencial real.
- Avançar de fase, mesmo que “só falte um detalhe”.
