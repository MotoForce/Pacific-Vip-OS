import test from 'node:test';
import assert from 'node:assert/strict';
import { auditModuleCatalog } from '../core/maturity-audit.js';

const catalog = [
  { id: 'writer', name: 'Writer', extractionStatus: 'pending' },
  { id: 'sheets', name: 'Sheets', extractionStatus: 'integrated' },
  { id: 'present', name: 'Present', extractionStatus: 'pending' },
  { id: 'security-desk', name: 'Security', extractionStatus: 'pending' },
  { id: 'macro-studio', name: 'Macros', extractionStatus: 'pending' },
  { id: 'utilities', name: 'Utilities', extractionStatus: 'pending' },
  { id: 'inventory', name: 'Inventory', extractionStatus: 'integrated' }
];
const registered = catalog.map(x => ({ id: x.id }));

test('catalog identifies registered native and legacy modules', () => {
  const report = auditModuleCatalog(catalog, registered);
  assert.equal(report.summary.total, 7);
  assert.equal(report.summary.attention, 0);
  assert.equal(report.summary.legacyShell, 5);
  assert.equal(report.checks.find(x => x.id === 'module:sheets').status, 'integrated');
});

test('catalog flags duplicate identifiers', () => {
  const report = auditModuleCatalog([...catalog, catalog[0]], registered);
  assert.ok(report.checks.some(x => x.status === 'duplicate-id' && x.ok === false));
});

test('catalog flags missing expected descriptors and registrations', () => {
  const report = auditModuleCatalog(catalog.slice(1), registered.slice(1));
  assert.ok(report.checks.some(x => x.status === 'missing-descriptor' && x.id === 'module:writer'));
});

test('catalog rejects malformed identifiers', () => {
  const report = auditModuleCatalog([{ id: '../unsafe' }], []);
  assert.ok(report.checks.some(x => x.status === 'invalid-id' && x.ok === false));
});
