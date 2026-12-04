/**
 * Porto Bank Educa — Code.gs (v0.3.0)
 * Únicos pontos de entrada HTTP. Não colocar regra de negócio aqui.
 * Ver specs/API_CONTRACT.md e .antigravity/GUARDRAILS.md
 *
 * doGet: sem action -> serve o SPA (HtmlService); com ?action= -> action de leitura.
 * doPost: corpo JSON {action, payload} -> Router.route().
 */

/** GET: status, actions de leitura (?action=emailStatus) ou o SPA. */
function doGet(e) {
  var action = e && e.parameter ? e.parameter.action : null;
  if (action === 'status') {
    return jsonOutput_(ok_({ app: 'porto-bank-educa', status: 'ok', version: '0.3.0' }));
  }
  if (action === 'emailStatus' || action === 'listCursos') {
    return jsonOutput_(route(action, e.parameter));
  }
  // Sem action de API: servir o SPA. O arquivo é src/web/index.html; o nome
  // que o HtmlService enxerga após o `clasp push` deve ser confirmado no
  // primeiro deploy (ver docs/RUNBOOK.md — item "Servir o SPA"). Se o
  // arquivo ainda não existir no projeto, cair para o envelope de status.
  var fileNames = ['index', 'src/web/index'];
  for (var i = 0; i < fileNames.length; i++) {
    try {
      return HtmlService.createHtmlOutputFromFile(fileNames[i])
        .setTitle('Porto Bank Educa');
    } catch (err) {
      // tenta o próximo nome; se nenhum funcionar, cai para o status JSON
    }
  }
  return jsonOutput_(ok_({ app: 'porto-bank-educa', status: 'ok', version: '0.3.0' }));
}

/** POST: corpo JSON {action, payload}. */
function doPost(e) {
  var body = {};
  try {
    body = JSON.parse((e && e.postData && e.postData.contents) || '{}');
  } catch (err) {
    return jsonOutput_(err_('VALIDATION_ERROR', 'Corpo JSON inválido.'));
  }
  return jsonOutput_(route(body.action, body.payload || {}));
}

/** Resposta JSON com o envelope padrão (G04). */
function jsonOutput_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}
