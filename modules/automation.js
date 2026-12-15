/**
 * Macro Studio — contrato de migração modular Pacific 10.0.
 * Estado: funcionalidade original preservada no shell; extração isolada não concluída.
 * Rotinas procedimentais. Não executar código arbitrário ou comandos remotos.
 */
export const moduleDescriptor = Object.freeze({
  id: 'macro-studio',
  name: 'Macro Studio',
  integration: 'legacy-shell',
  extractionStatus: 'pending',
  requiredBeforeExtraction: ['contract-tests', 'data-compatibility', 'accessibility-tests']
});
