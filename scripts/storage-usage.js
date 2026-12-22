#!/usr/bin/env node
'use strict';
/**
 * How full each object store is (objects and bytes, read from the store
 * itself), so that STORAGE_PRIMARY can be moved before a free tier runs out.
 *
 * Run with the deployment's storage variables: node scripts/storage-usage.js
 */
const storage = require('../api/_lib/storage.js');

(async () => {
  const names = storage.stores();
  if (!names.length) throw new Error('No store is configured (see api/_lib/storage.js)');
  for (const name of names) {
    const u = await storage.usage(name);
    console.log(`${name.padEnd(10)} ${String(u.objects).padStart(7)} objects  ${(u.bytes / 1e9).toFixed(3)} GB${name === storage.primary() ? '  ← new recordings' : ''}`);
  }
})().catch((e) => { console.error(e.message); process.exit(1); });
