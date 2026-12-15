import { PACIFIC_RELEASE } from './release-manifest.js';

/** Diagnóstico local: não substitui auditoria de segurança nem autenticação do servidor. */
export function runSecurityAudit(app = window.PacificVIP) {
  const checks = [];
  const secure = window.isSecureContext === true;
  checks.push({ id: 'secure-context', label: 'Contexto HTTPS/WebCrypto', ok: secure, detail: secure ? 'Contexto seguro disponível.' : 'Use HTTPS ou localhost para WebCrypto e instalação PWA.' });
  const idb = 'indexedDB' in window;
  checks.push({ id: 'indexeddb', label: 'IndexedDB', ok: idb, detail: idb ? 'Armazenamento estruturado disponível.' : 'IndexedDB indisponível neste navegador.' });
  const sw = 'serviceWorker' in navigator;
  checks.push({ id: 'service-worker', label: 'Service Worker', ok: sw, detail: sw ? 'Navegador oferece suporte a Service Worker.' : 'Navegador sem suporte a Service Worker.' });
  const pin = app?.State?.user?.pin;
  checks.push({ id: 'legacy-pin', label: 'PIN local legado', ok: !pin, severity: pin ? 'warning' : 'ok', detail: pin ? 'A versão-base mantém o PIN em formato legível no armazenamento local. Não é autenticação forte; evite reutilizar senhas.' : 'Nenhum PIN em texto foi detectado no perfil carregado.' });
  const key = (() => { try { return sessionStorage.getItem('pv72:ai-key'); } catch { return null; } })();
  checks.push({ id: 'ai-key-session', label: 'Chave de IA', ok: !key, severity: key ? 'warning' : 'ok', detail: key ? 'Há uma chave de provedor na sessão do navegador; scripts da página podem acessá-la. Para produção, use proxy de servidor.' : 'Nenhuma chave de IA encontrada na sessão atual.' });
  checks.push({ id: 'messenger-e2ee', label: 'Mensageiro E2EE', ok: false, severity: 'warning', detail: 'E2EE ainda não implementada. O chat cloud não deve ser tratado como criptografado ponta a ponta.' });
  return { version: PACIFIC_RELEASE.version, generatedAt: new Date().toISOString(), checks, summary: { total: checks.length, attention: checks.filter(x => !x.ok).length } };
}
