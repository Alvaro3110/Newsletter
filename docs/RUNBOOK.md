# RUNBOOK (rascunho — Fase 4 completa)

- Ambientes: dev / staging / prod (3 scriptId distintos).
- Deploy: `clasp push` → `clasp version` → `clasp deploy -i <id>` → teste na URL.
- Rollback: voltar o deployment para a versão anterior (`clasp deploy -i <id>` na versão anterior) — meta < 15 min.
- Incidentes de cota: verificar `docs/TRIGGERS.md` e logs estruturados; pausar job, não retentar em loop.

## E-mail (fila EmailQueue) — v0.3.0
- Configuração (ScriptProperties, nunca em código — G07):
  `OPS_SPREADSHEET_ID` (planilha operacional), `EMAIL_DAILY_QUOTA`
  (padrão 100/dia consumer; definir 1500 para Workspace),
  `EMAIL_BATCH_SIZE` (padrão 25 por execução).
- Enfileirar: `POST /api/email/enqueue` (`enqueueEmail`) ou chamar
  `enqueueEmail({to, template, vars})` no editor. Templates:
  `boas-vindas`, `lembrete-aula`, `certificado` (ou `subject`/`bodyHtml`
  explícitos sem template).
- Status: `GET /api/email/status` (`emailStatus`) — totais por status,
  enviados hoje e cota do dia.
- Falhas: item `failed` com até 3 tentativas; após a 3ª, fica `failed`
  com a mensagem de erro registrada. Para reprocessar, mudar o status
  para `pending` na aba e zerar `attempts` (o próximo trigger retoma).
- Cota estourada: os itens ficam `pending` e são retomados no dia
  seguinte (o contador `EMAIL_SENT_AAAA-MM-DD` zera por data). Não
  aumentar a cota acima do limite da conta; se o volume crescer,
  migrar o envio para um serviço dedicado (ver ADR 0001).
- Trigger: `processEmailQueue` a cada 30 min (ver `docs/TRIGGERS.md`).

## Progresso (aba Progresso) — v0.3.0
- Concluir aula: `POST /api/progress/complete` (`concluirAula`, idempotente).
  Escrita com LockService; concluir duas vezes não duplica.
- Fora do Apps Script, o frontend salva o progresso em `localStorage`
  (modo demonstração) e sincroniza com a aba quando o GAS está disponível.

## Servir o SPA — v0.3.0
- `doGet` sem `?action=` serve `src/web/index.html` via HtmlService.
  **Verificar no primeiro deploy:** o nome que o HtmlService enxerga após
  o `clasp push` pode ser `index` ou `src/web/index` — o `doGet` tenta os
  dois e, se nenhum existir, devolve o envelope de status JSON. Se o SPA
  não abrir, confirmar o nome do arquivo no editor do Apps Script e
  ajustar a lista em `Code.gs`.
- O logo (`assets/brand/*.svg`) e o CSS de tokens são referenciados por
  caminho relativo e funcionam na prévia local/Git; no HtmlService, o CSS
  já está embutido no `index.html` — o logo precisa de hospedagem (ou
  embutimento) para aparecer no Web App; em DEV, o texto “Porto Bank Educa”
  aparece no lugar.

## Conteúdo do curso Copilot — v0.3.0
- Fonte de verdade: `content/courses/copilot-documentos-ia.json`.
  Ao editar o curso: (1) edite o JSON, (2) copie o conteúdo para o
  `<script id="course-copilot-data">` em `src/web/index.html`,
  (3) espelhe metadados/resumo/exercício em `src/gas/CourseCatalog.gs`
  e em `MOCK_COURSES` no `index.html`, (4) valide o JSON
  (`python3 -m json.tool`) e confira os ids das aulas nos três lugares.
