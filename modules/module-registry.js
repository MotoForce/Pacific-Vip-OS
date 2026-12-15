/** Pacific VIP OS 8.0 — registro modular inicial. */
const modules = new Map();
export function registerModule(id, module) {
  if (!/^[a-z][a-z0-9-]{1,40}$/.test(id)) throw new TypeError('Identificador de módulo inválido.');
  if (modules.has(id)) throw new Error(`Módulo já registrado: ${id}`);
  modules.set(id, Object.freeze({ ...module, id }));
  return modules.get(id);
}
export function getModule(id) { return modules.get(id) || null; }
export function listModules() { return [...modules.values()].map(({ id, title, status }) => ({ id, title: title || id, status: status || 'registered' })); }
