/**
 * SheetsUtil.gs — utilidades compartilhadas (config, Sheets, validação).
 * Nenhuma regra de negócio aqui. Ver specs/DATA_MODEL.md, G02 e G07.
 *
 * Configuração (ScriptProperties, nunca em código — G07):
 *   OPS_SPREADSHEET_ID — id da planilha operacional (abas Cursos, Matriculas,
 *   Progresso, Avaliacoes, EmailQueue). Sem ela, as funções devolvem erro
 *   de configuração no envelope, nunca stack trace (G04).
 */

/** Devolve o id da planilha operacional ou lança erro de configuração. */
function getOpsSpreadsheetId_() {
  var id = PropertiesService.getScriptProperties().getProperty('OPS_SPREADSHEET_ID');
  if (!id) throw new Error('CONFIG_MISSING:OPS_SPREADSHEET_ID');
  return id;
}

function getOpsSpreadsheet_() {
  return SpreadsheetApp.openById(getOpsSpreadsheetId_());
}

/** Devolve a aba com os cabeçalhos dados, criando-a na primeira chamada. */
function ensureSheetWithHeaders_(name, headers) {
  var ss = getOpsSpreadsheet_();
  var sheet = ss.getSheetByName(name);
  if (!sheet) {
    sheet = ss.insertSheet(name);
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.setFrozenRows(1);
  }
  return sheet;
}

/** Lê todas as linhas de dados (sem o cabeçalho) em um único getValues (G02). */
function readAllRows_(sheet) {
  var lastRow = sheet.getLastRow();
  if (lastRow < 2) return [];
  return sheet.getRange(2, 1, lastRow - 1, sheet.getLastColumn()).getValues();
}

/** Escreve uma matriz de linhas a partir de uma linha inicial, em um único setValues (G02). */
function writeRows_(sheet, startRow, values) {
  if (!values.length) return;
  sheet.getRange(startRow, 1, values.length, values[0].length).setValues(values);
}

/** Validação de e-mail no servidor (G05). Regra simples e segura; não tenta cobrir a RFC inteira. */
function isValidEmail_(email) {
  if (typeof email !== 'string') return false;
  var e = email.trim();
  if (e.length < 5 || e.length > 254) return false;
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(e);
}

/** Escapa texto para embutir em HTML (anti-XSS nos templates de e-mail). */
function escapeHtml_(value) {
  return String(value == null ? '' : value)
    .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
}

/** Id curto e único o bastante para fila e progresso (colisão improvável; PK real é a linha). */
function newId_(prefix) {
  return prefix + '-' + new Date().getTime().toString(36).toUpperCase() + '-' +
    Math.floor(Math.random() * 1296).toString(36).toUpperCase();
}

function isoNow_() {
  return new Date().toISOString();
}

/** Envelope de sucesso (G04). */
function ok_(data) {
  return { success: true, data: data, error: null };
}

/** Envelope de erro (G04). Nunca inclui stack trace. */
function err_(code, message) {
  return { success: false, data: null, error: { code: code, message: message } };
}
