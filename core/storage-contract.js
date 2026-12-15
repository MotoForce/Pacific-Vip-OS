/**
 * Contrato de armazenamento da linha 10.0.
 * Não migra, apaga nem renomeia dados automaticamente.
 * Shell legado: pv70:* / IndexedDB pacificvip70.
 * Recursos recuperados: pacific9:*.
 */
export const STORAGE_CONTRACT = Object.freeze({
  legacyLocalStoragePrefix: 'pv70:',
  nativeRecoveryPrefix: 'pacific9:',
  indexedDbName: 'pacificvip70',
  migrationPolicy: 'explicit-backup-before-any-schema-change',
  cloudSync: 'not-enabled'
});
export function inspectStorageAvailability() {
  let localStorageAvailable = false;
  let indexedDBAvailable = typeof indexedDB !== 'undefined';
  try {
    const key = '__pacific_storage_probe__';
    localStorage.setItem(key, '1');
    localStorage.removeItem(key);
    localStorageAvailable = true;
  } catch {}
  return { localStorageAvailable, indexedDBAvailable };
}
