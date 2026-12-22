import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtemp, mkdir, readFile, writeFile, rm } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import sharp from 'sharp';
import { syncPromoCatalogs } from './sync-promo-catalogs.mjs';

const ids = { beanhunt: 6760348691, capyplop: 6826951884, slediculous: 6846639132 };
function row(trackId, attributes = {}) {
  return {
    wrapperType: 'software', artistId: 1871953838, trackContentRating: '4+',
    trackId, trackName: trackId === ids.slediculous ? 'Slediculous' : String(trackId),
    releaseDate: '2025-01-01T00:00:00Z',
    trackViewUrl: 'https://apps.apple.com/us/app/game/id' + trackId,
    artworkUrl512: 'https://is1-ssl.mzstatic.com/image.png',
    ...attributes,
  };
}

async function generate(t, { sled = {}, pageRating = '4+', listed = true, sledCatalogEnabled = true } = {}) {
  const root = await mkdtemp(join(tmpdir(), 'sled-promo-test-'));
  t.after(() => rm(root, { recursive: true, force: true }));
  await mkdir(join(root, 'promos'));
  const file = name => join(root, 'promos', name + '-v1.json');
  for (const name of Object.keys(ids)) {
    await writeFile(file(name), JSON.stringify({ schemaVersion: 1, enabled: name !== 'slediculous' || sledCatalogEnabled, apps: [] }));
  }
  const logo = await sharp({ create: { width: 8, height: 8, channels: 3, background: 'yellow' } }).png().toBuffer();
  const results = [row(ids.beanhunt), row(ids.capyplop)];
  if (listed) results.push(row(ids.slediculous, sled));
  const fake = async url => {
    const u = new URL(url);
    if (u.hostname === 'itunes.apple.com') return JSON.stringify({ results, resultCount: results.length });
    if (u.hostname === 'is1-ssl.mzstatic.com') return logo;
    assert.equal(u.hostname, 'apps.apple.com');
    const contentRating = u.pathname.endsWith(String(ids.slediculous)) ? pageRating : '4+';
    return JSON.stringify({ type: 'contentRating', key: 'contentRating', content: { contentRating } });
  };
  await syncPromoCatalogs(root, fake);
  assert.equal(await syncPromoCatalogs(root, fake), 0);
  const catalogs = {};
  for (const [name, own] of Object.entries(ids)) {
    const data = JSON.parse(await readFile(file(name), 'utf8'));
    assert.ok(!data.apps.some(app => app.id === String(own)));
    catalogs[name] = data.apps;
  }
  return catalogs;
}

test('the released game joins both sibling catalogs, never its own', async t => {
  const data = await generate(t);
  for (const name of ['beanhunt', 'capyplop']) {
    const hit = data[name].find(app => app.id === String(ids.slediculous));
    assert.equal(hit.beats.length, 3);
    assert.equal(hit.campaignToken, name + '_' + ids.slediculous);
    assert.equal(hit.artwork, 'https://randyventures.com/promos/icons/6846639132.png');
    assert.match(hit.headline, /rubber duck/);
  }
  assert.equal(data.slediculous.length, 2);
});

for (const [reason, options] of [
  ['unlisted', { listed: false }],
  ['scheduled', { sled: { releaseDate: '2999-01-01' } }],
  ['wrong owner', { sled: { artistId: 42 } }],
  ['lookup says 9+', { sled: { trackContentRating: '9+' } }],
  ['page says 9+', { pageRating: '9+' }],
]) {
  test('no Slediculous advertising while ' + reason, async t => {
    const data = await generate(t, options);
    assert.ok(!Object.values(data).flat().some(a => a.id === String(ids.slediculous)));
  });
}

test('retired Slediculous feed stays empty while active catalogs keep syncing', async t => {
  const data = await generate(t, { listed: false, sledCatalogEnabled: false });
  assert.deepEqual(data.slediculous, []);
  assert.deepEqual(data.beanhunt.map(a => a.id), [String(ids.capyplop)]);
  assert.deepEqual(data.capyplop.map(a => a.id), [String(ids.beanhunt)]);
});
