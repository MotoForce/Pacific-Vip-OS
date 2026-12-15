/**
 * Auditoria estrutural de maturidade. Não executa testes de backend nem substitui QA E2E.
 * Funções puras para permitir validação automatizada em CI ou console.
 */
export function auditModuleCatalog(descriptors, registeredModules) {
  const registered = new Map((registeredModules || []).map(item => [item.id, item]));
  const ids = new Set();
  const checks = [];
  for (const descriptor of descriptors || []) {
    const id = descriptor?.id;
    const validId = typeof id === 'string' && /^[a-z][a-z0-9-]{1,40}$/.test(id);
    const unique = validId && !ids.has(id);
    if (validId) ids.add(id);
    const exists = validId && registered.has(id);
    checks.push({
      id: 'module:' + (validId ? id : 'invalid'),
      ok: Boolean(validId && unique && exists),
      status: !validId ? 'invalid-id' : !unique ? 'duplicate-id' : !exists ? 'not-registered' : (descriptor.extractionStatus === 'integrated' ? 'integrated' : 'legacy-shell'),
      detail: !validId ? 'Identificador ausente ou inválido.' : !unique ? 'Identificador duplicado no catálogo.' : !exists ? 'Descritor não registrado no bootstrap.' : descriptor.extractionStatus === 'integrated' ? 'Descritor integrado registrado.' : 'Funcionalidade ainda depende do shell legado.'
    });
  }
  const expected = ['writer','sheets','present','security-desk','macro-studio','utilities','inventory'];
  for (const id of expected) {
    if (!ids.has(id)) checks.push({ id: 'module:' + id, ok: false, status: 'missing-descriptor', detail: 'Módulo esperado não consta do catálogo.' });
  }
  return Object.freeze({
    generatedAt: new Date().toISOString(),
    scope: 'static-module-catalog',
    checks,
    summary: Object.freeze({
      total: checks.length,
      passed: checks.filter(x => x.ok).length,
      attention: checks.filter(x => !x.ok).length,
      legacyShell: checks.filter(x => x.status === 'legacy-shell').length
    })
  });
}
