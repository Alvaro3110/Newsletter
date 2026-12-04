# GUARDRAILS — G01–G10

> Regras que viram verificação automática do `@verifier` em cada `/swarm`.
> Violação aberta = Gate reprovado, mesmo que o resto passe.

| ID | Regra | Como o verifier comprova |
|---|---|---|
| G01 | Nenhuma execução planejada > 5 min. Job longo = fila + trigger + checkpoint em `PropertiesService` | Revisar todo job: há checkpoint e lote? Job cabe em 5 min? |
| G02 | Nenhuma escrita em Sheet dentro de loop. Ler com `getValues()`, transformar em memória, escrever com `setValues()` | `grep -rn "setValue(" src/gas/` — só `setValues` em lote é aceito |
| G03 | Toda escrita concorrente usa `LockService.getScriptLock()` (matrícula, avaliação, progresso) | Revisar cada escrita concorrente; teste de 2 chamadas simultâneas sem duplicar |
| G04 | Todo endpoint retorna envelope `{success, data, error:{code,message}}` | Testar cada action: sucesso e erro retornam o envelope |
| G05 | Validar todo input no servidor, mesmo vindo do frontend próprio | Enviar input inválido / malicioso e confirmar rejeição com código, sem stack |
| G06 | Nunca `Anyone` sem auth; nunca escopo amplo sem justificativa em ADR | Ler `appsscript.json` + deployment; escopo amplo sem ADR = reprova |
| G07 | Nenhum segredo em código — só `PropertiesService`. Nenhum dado real em DEV | `grep` por token/chave/senha/CPF real; revisar `config/` e logs |
| G08 | `push` sem `deploy` não conta como entregue | Exigir `clasp deployments` + teste na URL do deployment versionado |
| G09 | Máximo 20 triggers por script; cada trigger documentado em `docs/TRIGGERS.md` | Contar triggers + conferir a lista documentada |
| G10 | Nenhuma função com mais de 150 linhas ou mais de 1 responsabilidade | Contar linhas por função; função monolítica = refatorar |

## Limites de referência (Apps Script — verificar na fonte oficial)

| Limite | Valor |
|---|---|
| Script runtime | 6 min / execução |
| Custom function | 30 s / execução |
| Triggers — runtime total | 90 min/dia (consumer) / 6 h/dia (Workspace) |
| Triggers por script | 20 / usuário / script |
| Execuções simultâneas | 30 / usuário · 1.000 / script |
| E-mail | 100 destinatários/dia (consumer) / 1.500 (Workspace) |
| UrlFetch | 20.000/dia (consumer) / 100.000 (Workspace) · 50 MB/resposta |
| Versões | 200 / script |

Fonte: https://developers.google.com/apps-script/guides/services/quotas
