import { moduleDescriptor as inventory } from '../modules/inventory-descriptor.js';
import { moduleDescriptor as writer } from '../modules/writer.js';
import { moduleDescriptor as sheets } from '../modules/sheets.js';
import { moduleDescriptor as present } from '../modules/present.js';
import { moduleDescriptor as security } from '../modules/security.js';
import { moduleDescriptor as automation } from '../modules/automation.js';
import { moduleDescriptor as utilities } from '../modules/utilities.js';

export const MODULE_CATALOG = Object.freeze([writer, sheets, present, security, automation, utilities, inventory]);
export function getModuleCatalog() { return MODULE_CATALOG.map(item => ({ ...item })); }
