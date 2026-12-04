# /swarm — Pesquisa e mapa de execução por fase

> Pesquisa feita em 03/12/2026, a partir da documentação oficial do Google Antigravity.
> Fonte principal: https://antigravity.google/docs/swarm

## 1. O que é o /swarm

O comando `/swarm` executa **uma equipe de agentes nomeados que dividem a tarefa,
trabalham nas partes ao mesmo tempo e coordenam em um quadro de mensagens compartilhado**.
Use quando a tarefa se divide de forma limpa entre arquivos, pacotes ou perguntas
separadas, ou quando você quer um segundo agente revisando e testando antes de ver o resultado.

## 2. Como funciona (oficial)

1. **O coordinator divide a tarefa.** Quando você roda `/swarm <tarefa>`, a sua
   conversa vira o **coordinator** do swarm. Ele nomeia o swarm, divide o trabalho
   em partes que não colidem (por exemplo, um worker por arquivo ou por pacote) e
   adiciona um worker nomeado para cada parte, como `@parser` ou `@api-tests`.
   Para um grupo de workers parecidos, pode criar um grupo numerado, como
   `@fix-1` a `@fix-4`.
2. **Cada worker recebe um brief público.** O worker começa com contexto limpo,
   na sua própria conversa. O brief diz o que ele possui, o que **não deve tocar**
   e como é o “pronto” — e é postado no board para todos verem quem faz o quê.
3. **Um verifier verifica o trabalho.** O coordinator geralmente adiciona um
   `@verifier` para cada 2 a 4 workers. O verifier lê os diffs, roda os testes e
   reporta os problemas ao worker que escreveu o código, que então corrige.
4. **Todos falam no board.** Atribuições, perguntas, resumos de diff e resultados
   de teste são postados no board compartilhado, com menções `@nome`, `@grupo` ou
   `@all`. Workers não se mandam mensagens privadas — a conversa fica em um só lugar.
5. **Membros ociosos esperam de graça.** Um worker sem nada a fazer, ou um
   coordinator esperando relatórios, dorme no board sem gastar tokens. Acorda
   automaticamente quando outro membro o menciona.
6. **`@monitor`:** o coordinator também adiciona um `@monitor`. Ele fica dormindo
   enquanto o swarm progride e só posta se todos ficarem em silêncio antes de o
   trabalho terminar, para chamar quem pode destravar.
7. **O coordinator não faz o trabalho técnico.** Ele distribui tarefas, julga o
   que volta e reporta a você, ficando livre para responder enquanto os workers rodam.

## 3. Modelos e workspaces (oficial)

- **Modelos:** workers rodam no mesmo modelo da sua conversa. Para usar um modelo
  diferente em um worker ou em todos, diga isso no prompt — ex.: “rode o verifier
  em um modelo diferente dos workers”. O modelo precisa estar disponível no seletor.
  Recomendação prática para este projeto: coordinator com o modelo mais forte
  disponível (ex.: Gemini 4 Neon/Carbon, se o seu plano tiver), workers com modelo
  mais leve/rápido, verifier com modelo **diferente** dos workers — verificação
  independente vale mais que velocidade.
- **Workspaces:** workers compartilham o seu workspace por padrão. Quando vários
  workers editam ou fazem build ao mesmo tempo, o coordinator pode dar a cada um
  a sua própria cópia de trabalho do repositório. **Remover um worker apaga a sua
  cópia — então o coordinator deve fazer o worker pousar as mudanças antes.**
- **Estados:** Active (working) · Waiting (dormindo, sem gastar token) · Killed
  (removido, não pode ser revivido — o coordinator cria um novo).
- **Quota:** se um membro ficar sem quota, ele pausa em vez de tentar de novo.
  Não reinicia sozinho quando a quota volta.

## 4. Quando usar /swarm — e quando NÃO usar

| Comando | Melhor para | Horizonte |
|---|---|---|
| Agente único | Pergunta rápida, tarefa focada | Segundos a minutos |
| `/boost` | Problema **difícil**, não amplo: bug duro, race condition, algoritmo | Segundos a horas |
| **`/swarm`** | **Tarefa ampla que se divide de forma limpa** em arquivos/pacotes/trilhas independentes | **Minutos a horas** |
| `/teamwork` | Projeto multi-marco, de horas a dias, migração em escala de repositório | Horas a dias |

**Regra de ouro para este projeto:** `/swarm` é para **uma fase por vez**.
Não existe “um swarm para o projeto inteiro”. O projeto tem 5 fases, 5 swarms,
5 Gates humanos. `/teamwork` seria a alternativa se você quisesse delegar o
projeto inteiro por dias com marcos auditados — mas aí o Harness de fases
precisaria ser reescrito como marcos do Teamwork, não como prompts de swarm.

## 5. Custo — leia antes de rodar

> Todo worker é um agente próprio: **um swarm consome quota muito mais rápido
> que uma única conversa.** Membros ociosos não gastam token, mas workers ativos
> em paralelo somam. Google também alerta que, mesmo com espera a custo zero e
> troca dinâmica de modelo, sistemas multi-agente paralelos consomem quota
> muito mais rápido que um chat padrão.

Mitigações neste Harness:
- Máximo **4 workers + 1 verifier + 1 docs** por fase.
- Workers com modelo mais leve; verifier e coordinator com modelo mais forte.
- Lanes sem colisão de arquivo — nunca dois workers no mesmo arquivo.
- **Só 1 worker faz `clasp push` / `deploy` por fase** (ver §7).
- Se a quota acabar no meio, pause: o swarm pausa, não reinicia sozinho.

## 6. Como rodar (App e CLI)

**No Antigravity App:**
1. Abra o projeto, inicie uma conversa.
2. Digite `/swarm`, pressione `Tab` (ou `Enter`) para inserir o comando.
3. Cole o prompt da fase (em `.antigravity/prompts/fase-XX.md`).
4. Clique em **Open the Swarm UI** no fim da resposta do coordinator.
5. Acompanhe nas abas **Board / Members / Graph**. Fale com o coordinator
   para mudar escopo ou prioridade — ele repassa aos workers no board.
   Para falar com um worker direto, abra a conversa dele na aba Members.

**No CLI (`agy`):** mesmo fluxo; `/swarm board` (ou `Alt+S`) abre o board em tela cheia.

## 7. Regras de swarm específicas para Apps Script / clasp

Estas regras **não estão na doc oficial** — são do Harness, por causa do GAS:

1. **Um só deployer por swarm.** O GAS tem um único `scriptId` e um único
   deployment por ambiente. Se dois workers derem `push`/`deploy` ao mesmo tempo,
   um sobrescreve o outro. Designe **um** worker como `@deployer` (ou o próprio
   coordinator, ao fim) e proíba os demais de rodar `clasp push`/`deploy`.
2. **Lanes por arquivo, nunca por ideia.** Ex.: `@router-auth` possui
   `Router.gs` + `Auth.gs`; `@curso-service` possui `CursoService.gs` — e nenhum
   outro worker toca esses arquivos.
3. **Worktree isolada só se o coordinator pedir.** Por padrão os workers
   compartilham o workspace; cópia isolada só quando há edição/build simultâneo
   com risco real de colisão — e o merge precisa ser explícito antes de remover
   o worker.
4. **Verifier não edita código.** Ele lê o diff, roda os testes e devolve o
   problema ao autor. Se o verifier corrigir direto, perde-se a trilha de
   quem quebrou o quê.
5. **Verifier roda os testes de verdade.** Não aceitar `[done]` sem evidência:
   log de execução, `clasp push` em dev, curl no `doGet`, teste de concorrência.

## 8. Mapa de workers por fase

### Fase 0 — Setup do Harness e Specs
| Worker | Possui (arquivos) | Não toca |
|---|---|---|
| `@specs` | `specs/PRD.md`, `DATA_MODEL.md`, `API_CONTRACT.md`, `SECURITY.md` | código GAS |
| `@harness` | `.antigravity/*`, `config/*`, `.claspignore`, `.gitignore` | specs de produto |
| `@gas-skeleton` | `src/gas/Code.gs`, `Router.gs`, `appsscript.json` | specs, docs |
| `@brand-docs` | `specs/BRAND.md`, `assets/brand/*`, `src/web/index.html` (casca) | backend |
| `@verifier` | lê todos os diffs; roda `clasp push` em dev + curl no `doGet` | não edita código |
| `@docs` | `README.md`, `docs/CHANGELOG.md` v0.1.0 | código |

### Fase 1 — Arquitetura e MVP
| Worker | Possui |
|---|---|
| `@router-auth` | `Router.gs`, `Auth.gs`, `Logger.gs` |
| `@curso-service` | `services/CursoService.gs`, `repositories/SheetsRepository.gs` |
| `@aluno-service` | `services/AlunoService.gs` (+ `LockService` na matrícula) |
| `@web-mvp` | `src/web/index.html`, `app.js` (mínimo) |
| `@verifier` | diffs + testes + concorrência + grep `setValue(` em loop |
| `@docs` | `docs/ARCHITECTURE.md`, `CHANGELOG.md` |

### Fase 2 — Integrações Apps Script
| Worker | Possui |
|---|---|
| `@drive` | `repositories/DriveRepository.gs` |
| `@forms-email` | `services/FormService.gs`, `services/EmailService.gs` (fila em Sheet) |
| `@jobs` | `jobs/DailyJob.gs`, `jobs/EmailQueueJob.gs`, `docs/TRIGGERS.md` |
| `@verifier` | envio em lote, idempotência do job (rodar 2x), Forms inválido |
| `@docs` | `API_CONTRACT.md`, `CHANGELOG.md` |

### Fase 3 — Interface e Fluxos Educacionais
| Worker | Possui |
|---|---|
| `@web-catalogo` | catálogo + detalhe do curso |
| `@web-trilha` | trilha + progresso do aluno |
| `@progresso-avaliacao` | `services/ProgressService.gs`, `AvaliacaoService.gs` |
| `@guides` | `docs/guides/ALUNO.md`, `INSTRUTOR.md`, `specs/UX_FLOWS.md` |
| `@verifier` | fluxo fim-a-fim, 3 personas, erro de API com mensagem amigável |
| `@docs` | `README.md` (como usar), `CHANGELOG.md` |

### Fase 4 — Testes, Validação e Deploy
| Worker | Possui |
|---|---|
| `@qa-carga` | `tests/LOAD_TEST.md`, testes de carga leve e de cota |
| `@security` | `docs/SECURITY_REVIEW.md`, revisão de escopos e acesso |
| `@deploy-runbook` | `docs/RUNBOOK.md`, `docs/DEPLOY.md`, deploy staging → prod |
| `@verifier` | **modelo diferente dos workers**; re-roda tudo; testa rollback |
| `@docs` | `CHANGELOG.md` v1.0.0, README final |

## 9. Checklist antes de cada /swarm

- [ ] Fase anterior com `APROVADO FASE X` registrado em `docs/CHANGELOG.md`
- [ ] Prompt da fase copiado integralmente de `.antigravity/prompts/fase-XX.md`
- [ ] Modelo do coordinator escolhido (o mais forte disponível)
- [ ] Verifier em modelo diferente dos workers (diga isso no prompt)
- [ ] Um único deployer designado (quando a fase tem deploy)
- [ ] Branch Git limpa — swarm parte de um estado conhecido
