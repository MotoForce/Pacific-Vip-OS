/**
 * Pacific Present — contrato de migração modular Pacific 10.0.
 * Estado: funcionalidade original preservada no shell; extração isolada não concluída.
 * Recursos atuais estão registrados no shell legado (P91.present). Migração para módulo isolado ainda pendente.
 */
export const moduleDescriptor = Object.freeze({
  id: 'present',
  name: 'Pacific Present',
  integration: 'legacy-shell',
  extractionStatus: 'pending',
  requiredBeforeExtraction: ['contract-tests', 'data-compatibility', 'accessibility-tests']
});
