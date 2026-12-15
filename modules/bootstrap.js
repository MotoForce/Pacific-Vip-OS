import { registerModule, listModules } from './module-registry.js';
import { runSecurityAudit } from './security-audit.js';
import { PACIFIC_RELEASE } from './release-manifest.js';
import { getModuleCatalog } from './module-catalog.js';

const legacy = window.PacificVIP;
registerModule('legacy-shell', { title: 'Núcleo Pacific 7.3', status: legacy ? 'connected' : 'unavailable' });
registerModule('pwa-runtime', { title: 'PWA e modo offline', status: 'active' });
registerModule('security-audit', { title: 'Diagnóstico de segurança', status: 'active' });

const report = runSecurityAudit(legacy);
window.PacificVIP8 = Object.freeze({ version: PACIFIC_RELEASE.version, modules: listModules, securityReport: () => runSecurityAudit(window.PacificVIP) });
const badge = document.getElementById('pv8SecurityBadge');
if (badge) {
  const warnings = report.checks.filter(x => !x.ok);
  badge.textContent = warnings.length ? `🛡️ ${warnings.length} ponto(s) de atenção` : '🛡️ Diagnóstico básico OK';
  badge.addEventListener('click', () => {
    const latest = runSecurityAudit(window.PacificVIP);
    const lines = latest.checks.map(x => `${x.ok ? 'OK' : 'ATENÇÃO'} — ${x.label}: ${x.detail}`);
    window.alert(`Pacific VIP OS 10.0\n\n${lines.join('\n\n')}\n\nEste diagnóstico é informativo e não representa certificação ou pentest.`);
  });
}

if ('serviceWorker' in navigator && window.isSecureContext) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('./sw.js', { scope: './' }).catch(err => console.warn('[Pacific PWA] Registro não concluído:', err));
  }, { once: true });
}
console.info('[Pacific VIP OS 10.0] módulos:', listModules());
