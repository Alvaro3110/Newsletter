/**
 * ProgressService.gs — conclusão de aulas e leitura de progresso (G02, G03, G04, G05).
 * Fonte de verdade: aba `Progresso` (ADR 0001). Escrita concorrente sempre
 * com LockService; conclusão é idempotente (concluir duas vezes não duplica).
 */

var PROGRESS_SHEET = 'Progresso';
var PROGRESS_HEADERS = ['matricula_id', 'aula_id', 'concluida', 'concluida_em'];

/** Valida ids curtos (matrícula/aula). Devolve mensagem de erro ou null. */
function validateProgressIds_(payload) {
  if (!payload || typeof payload !== 'object') return 'Payload inválido.';
  if (typeof payload.matricula_id !== 'string' || !payload.matricula_id.trim() || payload.matricula_id.length > 100) {
    return 'matricula_id é obrigatório e deve ter até 100 caracteres.';
  }
  if (typeof payload.aula_id !== 'string' || !payload.aula_id.trim() || payload.aula_id.length > 100) {
    return 'aula_id é obrigatório e deve ter até 100 caracteres.';
  }
  return null;
}

/** Marca uma aula como concluída (POST /api/progress/complete, action `concluirAula`). */
function concluirAula(payload) {
  var validationError = validateProgressIds_(payload);
  if (validationError) return err_('VALIDATION_ERROR', validationError);
  var lock = LockService.getScriptLock();
  if (!lock.tryLock(30000)) {
    return err_('LOCK_BUSY', 'Outra atualização de progresso está em execução. Tente novamente.');
  }
  try {
    var sheet = ensureSheetWithHeaders_(PROGRESS_SHEET, PROGRESS_HEADERS);
    var rows = readAllRows_(sheet);
    var now = isoNow_();
    for (var i = 0; i < rows.length; i++) {
      if (rows[i][0] === payload.matricula_id && rows[i][1] === payload.aula_id) {
        // Idempotente: já concluída, devolve o registro sem escrever de novo.
        if (rows[i][2] === true) {
          return ok_({ progresso: { matricula_id: rows[i][0], aula_id: rows[i][1], concluida: true, concluida_em: rows[i][3] } });
        }
        rows[i][2] = true;
        rows[i][3] = now;
        writeRows_(sheet, 2, rows); // um único setValues em lote (G02)
        return ok_({ progresso: { matricula_id: payload.matricula_id, aula_id: payload.aula_id, concluida: true, concluida_em: now } });
      }
    }
    // Nenhum registro: uma única escrita fora de loop (G02).
    sheet.appendRow([payload.matricula_id, payload.aula_id, true, now]);
    return ok_({ progresso: { matricula_id: payload.matricula_id, aula_id: payload.aula_id, concluida: true, concluida_em: now } });
  } catch (e) {
    return err_('INTERNAL_ERROR', 'Não foi possível registrar a conclusão da aula.');
  } finally {
    lock.releaseLock();
  }
}

/** Devolve as aulas concluídas de uma matrícula (action `getProgresso`). */
function getProgresso(payload) {
  try {
    if (!payload || typeof payload !== 'object' ||
        typeof payload.matricula_id !== 'string' || !payload.matricula_id.trim()) {
      return err_('VALIDATION_ERROR', 'matricula_id é obrigatório.');
    }
    var sheet = ensureSheetWithHeaders_(PROGRESS_SHEET, PROGRESS_HEADERS);
    var rows = readAllRows_(sheet);
    var concluidas = rows
      .filter(function (row) { return row[0] === payload.matricula_id && row[2] === true; })
      .map(function (row) { return { aula_id: row[1], concluida_em: row[3] }; });
    return ok_({ matricula_id: payload.matricula_id, aulas_concluidas: concluidas, total_concluidas: concluidas.length });
  } catch (e) {
    return err_('INTERNAL_ERROR', 'Não foi possível ler o progresso.');
  }
}
