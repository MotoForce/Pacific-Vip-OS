import { registerModule, listModules } from './module-registry.js';
import { runSecurityAudit } from './security-audit.js';
import { PACIFIC_RELEASE } from './release-manifest.js';
import { getModuleCatalog } from './module-catalog.js';
import { auditModuleCatalog } from './maturity-audit.js';

const legacy = window.PacificVIP;
registerModule('legacy-shell', { title: 'Núcleo legado', status: legacy ? 'connected' : 'unavailable' });
registerModule('pwa-runtime', { title: 'PWA e modo offline', status: 'available' });
registerModule('security-audit', { title: 'Diagnóstico local de segurança', status: 'available' });

// Registra o catálogo inteiro para que o shell exponha a situação real de cada módulo.
// "legacy-shell" significa que a funcionalidade permanece no núcleo antigo e ainda
// não foi extraída para um módulo independente; não significa homologação completa.
for (const descriptor of getModuleCatalog()) {
  const integrated = descriptor.extractionStatus === 'integrated';
  registerModule(descriptor.id, {
    title: descriptor.name || descriptor.id,
    status: integrated ? 'integrated' : 'legacy-shell',
    integration: descriptor.integration || 'unknown',
    extractionStatus: descriptor.extractionStatus || 'unknown',
    backend: descriptor.backend || null
  });
}

const report = runSecurityAudit(legacy);
const maturityReport = auditModuleCatalog(getModuleCatalog(), listModules());
const platform = Object.freeze({
  product: PACIFIC_RELEASE.product,
  version: PACIFIC_RELEASE.version,
  channel: PACIFIC_RELEASE.channel,
  modules: listModules,
  securityReport: () => runSecurityAudit(window.PacificVIP),
  maturityReport: () => maturityReport
});
window.PacificVIPPlatform = platform;
// Compatibilidade retroativa com integrações que utilizam o nome anterior.
window.PacificVIP8 = platform;

const badge = document.getElementById('pv8SecurityBadge');
if (badge) {
  const warnings = report.checks.filter(x => !x.ok);
  badge.textContent = warnings.length ? `🛡️ ${warnings.length} ponto(s) de atenção` : '🛡️ Diagnóstico básico OK';
  badge.addEventListener('click', () => {
    const latest = runSecurityAudit(window.PacificVIP);
    const lines = latest.checks.map(x => `${x.ok ? 'OK' : 'ATENÇÃO'} — ${x.label}: ${x.detail}`);
    window.alert(`${PACIFIC_RELEASE.product} ${PACIFIC_RELEASE.version}\n\n${lines.join('\n\n')}\n\nEste diagnóstico é informativo e não representa certificação, pentest ou homologação de segurança.`);
  });
}

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(err => console.warn('[Pacific PWA] Registro não concluído:', err));
  }, { once: true });
}
console.info(`[${PACIFIC_RELEASE.product} ${PACIFIC_RELEASE.version}] módulos:`, listModules());
