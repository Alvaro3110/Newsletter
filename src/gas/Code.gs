/**
 * Porto Bank Educa — Code.gs (Fase 0: esqueleto)
 * Único ponto de entrada HTTP. Não colocar regra de negócio aqui.
 * Ver specs/API_CONTRACT.md e .antigravity/GUARDRAILS.md
 */
function doGet(e) {
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, data: { app: 'porto-bank-educa', status: 'ok' }, error: null }))
    .setMimeType(ContentService.MimeType.JSON);
}

function doPost(e) {
  // Router completo chega na Fase 1. Por enquanto, envelope padrão.
  return ContentService
    .createTextOutput(JSON.stringify({ success: true, data: { received: true }, error: null }))
    .setMimeType(ContentService.MimeType.JSON);
}
