/**
 * Router.gs — roteamento por `action` (POST {action, payload} e GET ?action=).
 * Ver specs/API_CONTRACT.md. Toda action devolve o envelope
 * {success, data, error:{code,message}} (G04); erro interno nunca expõe stack.
 *
 * Mapeamento de rotas (nomes amigáveis da API):
 *   POST /api/email/enqueue    -> enqueueEmail
 *   GET  /api/email/status     -> emailStatus
 *   POST /api/progress/complete -> concluirAula (alias completeProgress)
 */

function route(action, payload) {
  try {
    switch (action) {
      case 'listCursos': return listCursos();
      case 'getCurso': return getCurso(payload && payload.id);
      case 'matricular': return notImplemented_('matricular');
      case 'concluirAula':
      case 'completeProgress': return concluirAula(payload);
      case 'getProgresso': return getProgresso(payload);
      case 'avaliar': return notImplemented_('avaliar');
      case 'enqueueEmail': return enqueueEmail(payload);
      case 'emailStatus': return getEmailQueueStatus();
      default:
        return err_('NOT_FOUND', 'Action desconhecida: ' + String(action));
    }
  } catch (e) {
    return err_('INTERNAL_ERROR', 'Erro interno ao processar a action.');
  }
}

/** Actions previstas no contrato, mas fora do escopo desta versão (Fase 1/2). */
function notImplemented_(action) {
  return err_('NOT_IMPLEMENTED', 'Action ainda não implementada nesta versão: ' + action);
}
