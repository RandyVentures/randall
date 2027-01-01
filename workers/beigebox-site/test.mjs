import { DatabaseSync } from 'node:sqlite';
import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import worker from './worker.mjs';

const db = new DatabaseSync(':memory:');
db.exec(readFileSync(new URL('schema.sql', import.meta.url), 'utf8'));
const env = {
  FUNNEL: { prepare: sql => ({ bind: (...args) => ({ run: () => db.prepare(sql).run(...args) }) }) },
  WRITE_LIMIT: { limit: () => ({ success: true }) },
};
const send = (path, opts = {}) => worker.fetch(new Request('https://example.org/' + path, {
  method: 'POST', headers: { Origin: 'https://randyventures.com' }, ...opts,
}), env);
for (const event of ['view', 'hero', 'hero', 'sticky']) {
  assert.equal((await send('meta_paid/' + event)).status, 204);
}
for (const opts of [{ method:'GET' }, { headers:{} }, { body:'extra' }]) {
  assert.equal((await send('other/view', opts)).status, 400);
}
for (const path of ['unknown/view', 'meta/install', 'other/view?extra']) {
  assert.equal((await send(path)).status, 400);
}
await send('qa/view');
const rows = db.prepare(readFileSync(new URL('report.sql', import.meta.url), 'utf8')).all();
assert.equal(rows.length, 1);
assert.equal(rows[0].page_loads, 1);
assert.equal(rows[0].main_clicks, 2);
assert.equal(rows[0].sticky_clicks, 1);
assert.equal(rows[0].store_clicks, 3);
