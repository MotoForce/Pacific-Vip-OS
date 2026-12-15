/**
 * Security Desk — contrato de migração modular Pacific 10.0.
 * Estado: funcionalidade original preservada no shell; extração isolada não concluída.
 * Recursos atuais estão registrados no shell legado (P91.security). Não é EDR/SIEM nem scanner remoto.
 */
export const moduleDescriptor = Object.freeze({
  id: 'security-desk',
  name: 'Security Desk',
  integration: 'legacy-shell',
  extractionStatus: 'pending',
  requiredBeforeExtraction: ['contract-tests', 'data-compatibility', 'accessibility-tests']
});
