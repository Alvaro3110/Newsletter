/**
 * Router.gs — Fase 1 implementa o roteamento por `action`.
 * Ver specs/API_CONTRACT.md
 */
function route(action, payload) {
  return { success: false, data: null, error: { code: 'NOT_FOUND', message: 'Action nao implementada: ' + action } };
}
