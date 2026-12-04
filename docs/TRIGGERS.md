# TRIGGERS

> Máximo 20 por usuário por script (G09). Documentar cada trigger aqui.

| Trigger | Função | Frequência | Dono |
|---|---|---|---|
| Fila de e-mail | `processEmailQueue` | A cada 30 min | Admin |
| — | — | — | — |

## Fila de e-mail (`processEmailQueue`) — v0.3.0
- **Por que 30 min:** cada execução envia no máximo 25 e-mails e para
  antes de 5 min (G01). Com 48 execuções/dia, o consumo de runtime de
  trigger fica em ~48 min/dia no pior caso — dentro dos 90 min/dia
  (consumer) e dos 6 h/dia (Workspace). Um intervalo de 15 min estouraria
  o limite consumer (96 execuções/dia).
- **Cota de e-mail:** 100 destinatários/dia (consumer) / 1500 (Workspace).
  A função lê `EMAIL_DAILY_QUOTA` (ScriptProperties) e para de enviar ao
  atingir a cota; os itens restantes aguardam a próxima execução/dia.
- **Checkpoint:** contador do dia em `EMAIL_SENT_AAAA-MM-DD` e última
  execução em `EMAIL_QUEUE_LAST_RUN` (ScriptProperties). Não há
  checkpoint por linha: a cada execução a função relê a aba inteira e
  processa os itens `pending`/`failed` (até 3 tentativas) em lote.
- **Criação:** no editor do Apps Script, Triggers → Add Trigger →
  `processEmailQueue`, Time-driven, Minutes timer, Every 30 minutes.
  Total usado: **1 de 20**.
