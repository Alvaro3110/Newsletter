/**
 * EmailService.gs — fila de e-mail em Sheet + envio em lote (G01–G05).
 * Ver specs/DATA_MODEL.md (aba EmailQueue) e docs/TRIGGERS.md.
 *
 * Fluxo: enqueueEmail() grava um item `pending`; o trigger de tempo chama
 * processEmailQueue(), que envia em lote respeitando a cota diária e o
 * tempo máximo de execução. Nada é enviado fora da fila.
 *
 * Configuração (ScriptProperties):
 *   EMAIL_DAILY_QUOTA — destinatários/dia (padrão 100, conta consumer;
 *   definir 1500 para Workspace). EMAIL_BATCH_SIZE — máx. por execução
 *   (padrão 25). Contador do dia: EMAIL_SENT_AAAA-MM-DD.
 */

var EMAIL_QUEUE_SHEET = 'EmailQueue';
var EMAIL_QUEUE_HEADERS = ['id', 'to', 'subject', 'bodyHtml', 'template', 'status', 'attempts', 'createdAt', 'sentAt', 'error'];
var EMAIL_MAX_ATTEMPTS = 3;
var EMAIL_MAX_RUNTIME_MS = 4.5 * 60 * 1000; // G01: parar antes dos 5 min
var EMAIL_TEMPLATES = {
  'boas-vindas': {
    subject: 'Bem-vindo(a) ao Porto Bank Educa, {{nome}}!',
    body: [
      'Olá, {{nome}}! Seja bem-vindo(a) à plataforma educacional Porto Bank.',
      'Você já pode explorar o catálogo de cursos e começar pela sua primeira aula.',
      'Nosso cuidado investido em você — também ao aprender.'
    ]
  },
  'lembrete-aula': {
    subject: 'Lembrete: sua aula {{aula}} do curso {{curso}} espera por você',
    body: [
      'Olá, {{nome}}! Faz um tempo que você não aparece por aqui.',
      'Sua próxima aula é “{{aula}}”, do curso {{curso}}. Que tal retomar hoje?',
      'São poucos minutos — e cada aula concluída conta para o seu progresso.'
    ]
  },
  'certificado': {
    subject: 'Seu certificado do curso {{curso}} está pronto!',
    body: [
      'Parabéns, {{nome}}! Você concluiu o curso {{curso}}.',
      'Seu certificado está disponível na plataforma. Acesse pelo link abaixo e faça o download.',
      'Obrigado por aprender com a Porto Bank.'
    ]
  }
};

/** Índices das colunas da aba EmailQueue (mesma ordem de EMAIL_QUEUE_HEADERS). */
function emailCol_() {
  return { id: 0, to: 1, subject: 2, bodyHtml: 3, template: 4, status: 5, attempts: 6, createdAt: 7, sentAt: 8, error: 9 };
}

/** Renderiza um template com as variáveis dadas (valores escapados). Devolve null se o template não existe. */
function renderEmailTemplate_(template, vars) {
  var def = EMAIL_TEMPLATES[template];
  if (!def) return null;
  var v = vars || {};
  var fill = function (text) {
    return String(text).replace(/\{\{(\w+)\}\}/g, function (_m, key) {
      return escapeHtml_(v[key] != null ? v[key] : '');
    });
  };
  var paragraphs = def.body.map(function (p) { return '<p>' + fill(p) + '</p>'; }).join('');
  var link = v.link ? '<p><a href="' + escapeHtml_(v.link) + '">Acessar a plataforma Porto Bank Educa</a></p>' : '';
  var bodyHtml = '<div style="font-family:Arial,sans-serif;color:#12263A">' +
    paragraphs + link +
    '<hr><p style="color:#666;font-size:12px">Porto Bank Educa — Nosso cuidado investido em você.</p></div>';
  return { subject: fill(def.subject), bodyHtml: bodyHtml };
}

/** Enfileira um e-mail. Aceita template conhecido ou subject/bodyHtml explícitos. */
function enqueueEmail(payload) {
  try {
    if (!payload || typeof payload !== 'object') return err_('VALIDATION_ERROR', 'Payload inválido.');
    if (!isValidEmail_(payload.to)) return err_('VALIDATION_ERROR', 'E-mail de destino inválido.');
    var vars = payload.vars || {};
    if (typeof vars !== 'object') return err_('VALIDATION_ERROR', 'vars deve ser um objeto.');
    var subject = payload.subject;
    var bodyHtml = payload.bodyHtml;
    var template = payload.template || '';
    if (template) {
      var rendered = renderEmailTemplate_(template, vars);
      if (!rendered) return err_('VALIDATION_ERROR', 'Template desconhecido: ' + template);
      if (!subject) subject = rendered.subject;
      if (!bodyHtml) bodyHtml = rendered.bodyHtml;
    }
    if (typeof subject !== 'string' || !subject.trim() || subject.length > 200) {
      return err_('VALIDATION_ERROR', 'subject é obrigatório e deve ter até 200 caracteres.');
    }
    if (typeof bodyHtml !== 'string' || !bodyHtml.trim() || bodyHtml.length > 100000) {
      return err_('VALIDATION_ERROR', 'bodyHtml é obrigatório e deve ter até 100000 caracteres.');
    }
    var sheet = ensureSheetWithHeaders_(EMAIL_QUEUE_SHEET, EMAIL_QUEUE_HEADERS);
    var id = newId_('EML');
    // Uma única escrita (appendRow) fora de qualquer loop — G02.
    sheet.appendRow([id, payload.to.trim(), subject.trim(), bodyHtml, template, 'pending', 0, isoNow_(), '', '']);
    return ok_({ id: id, to: payload.to.trim(), status: 'pending', template: template });
  } catch (e) {
    return err_('INTERNAL_ERROR', 'Não foi possível enfileirar o e-mail.');
  }
}

/** Cota diária de destinatários (100 consumer / 1500 Workspace — GUARDRAILS). */
function getDailyEmailQuota_() {
  var q = Number(PropertiesService.getScriptProperties().getProperty('EMAIL_DAILY_QUOTA'));
  return q > 0 ? q : 100;
}

function getSentTodayCount_() {
  var key = 'EMAIL_SENT_' + new Date().toISOString().slice(0, 10);
  return Number(PropertiesService.getScriptProperties().getProperty(key)) || 0;
}

function setSentTodayCount_(n) {
  var key = 'EMAIL_SENT_' + new Date().toISOString().slice(0, 10);
  PropertiesService.getScriptProperties().setProperty(key, String(n));
}

/** Processa a fila em lote. Função do trigger de tempo — ver docs/TRIGGERS.md. */
function processEmailQueue() {
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    return err_('LOCK_BUSY', 'Outro processamento da fila já está em execução.');
  }
  try {
    return ok_(processEmailQueueLocked_());
  } catch (e) {
    return err_('INTERNAL_ERROR', 'Falha ao processar a fila de e-mail.');
  } finally {
    lock.releaseLock();
  }
}

/** Núcleo do processamento: lê tudo de uma vez, envia o lote e grava de uma vez (G01, G02). */
function processEmailQueueLocked_() {
  var c = emailCol_();
  var sheet = ensureSheetWithHeaders_(EMAIL_QUEUE_SHEET, EMAIL_QUEUE_HEADERS);
  var rows = readAllRows_(sheet);
  var quota = getDailyEmailQuota_();
  var sentToday = getSentTodayCount_();
  var batchSize = Number(PropertiesService.getScriptProperties().getProperty('EMAIL_BATCH_SIZE')) || 25;
  var deadline = Date.now() + EMAIL_MAX_RUNTIME_MS;
  var result = { processed: 0, sent: 0, failed: 0, skippedQuota: 0, remainingPending: 0 };
  var changed = false;
  for (var i = 0; i < rows.length; i++) {
    var row = rows[i];
    var retryable = (row[c.status] === 'pending' || row[c.status] === 'failed') && Number(row[c.attempts]) < EMAIL_MAX_ATTEMPTS;
    if (!retryable) continue;
    if (result.processed >= batchSize || Date.now() > deadline) {
      result.remainingPending++;
      continue;
    }
    if (sentToday >= quota) {
      result.skippedQuota++;
      result.remainingPending++;
      continue;
    }
    result.processed++;
    try {
      GmailApp.sendEmail(row[c.to], row[c.subject], '', { htmlBody: row[c.bodyHtml], name: 'Porto Bank Educa' });
      row[c.status] = 'sent';
      row[c.sentAt] = isoNow_();
      row[c.error] = '';
      sentToday++;
      result.sent++;
    } catch (e) {
      row[c.attempts] = Number(row[c.attempts]) + 1;
      row[c.status] = 'failed';
      row[c.error] = String(e && e.message ? e.message : e).slice(0, 200);
      result.failed++;
    }
    changed = true;
  }
  // Uma única escrita em lote com a matriz inteira — nunca setValue em loop (G02).
  if (changed) writeRows_(sheet, 2, rows);
  setSentTodayCount_(sentToday);
  PropertiesService.getScriptProperties().setProperty('EMAIL_QUEUE_LAST_RUN', isoNow_());
  result.sentToday = sentToday;
  result.dailyQuota = quota;
  return result;
}

/** Resumo da fila + cota do dia (GET /api/email/status). */
function getEmailQueueStatus() {
  try {
    var c = emailCol_();
    var sheet = ensureSheetWithHeaders_(EMAIL_QUEUE_SHEET, EMAIL_QUEUE_HEADERS);
    var rows = readAllRows_(sheet);
    var counts = { total: rows.length, pending: 0, sent: 0, failed: 0 };
    rows.forEach(function (row) {
      if (row[c.status] === 'pending') counts.pending++;
      else if (row[c.status] === 'sent') counts.sent++;
      else if (row[c.status] === 'failed') counts.failed++;
    });
    counts.sentToday = getSentTodayCount_();
    counts.dailyQuota = getDailyEmailQuota_();
    counts.lastRun = PropertiesService.getScriptProperties().getProperty('EMAIL_QUEUE_LAST_RUN') || null;
    return ok_(counts);
  } catch (e) {
    return err_('INTERNAL_ERROR', 'Não foi possível ler o status da fila de e-mail.');
  }
}
