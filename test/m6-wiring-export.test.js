// M6 (C10): the real app.js: Export builds a Blob, makes an anchor with download="<name>.json", clicks it and revokes the address. No network.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadApp } from './helpers/stub-dom.js';
import * as store from '../docs/app/project-store.js?v=C14';
import { sampleScene } from '../docs/app/data.js?v=C14';

async function withDownloads(run) {
  const made = []; const clicks = []; const revoked = [];
  const create = URL.createObjectURL; const revoke = URL.revokeObjectURL;
  URL.createObjectURL = (blob) => { made.push(blob); return `blob:test/${made.length}`; };
  URL.revokeObjectURL = (u) => { revoked.push(u); };
  const realFetch = globalThis.fetch;
  globalThis.fetch = () => { throw new Error('a network call was made'); };
  try { await run({ made, clicks, revoked }); } finally { URL.createObjectURL = create; URL.revokeObjectURL = revoke; globalThis.fetch = realFetch; }
}
const stubAnchors = (app, clicks) => { app.doc.createElement = (tag) => { const a = { tag, click() { clicks.push({ href: this.href, download: this.download }); } }; return a; }; };

test('export_downloads_the_project_json_through_a_blob_and_an_anchor', async () => {
  const p = store.create({ name: 'My Flat', rooms: ['living'] }).project;
  store.setRoomSize(p.id, 'living', { w: '5', l: '4', h: '2.6' });
  await withDownloads(async ({ made, clicks, revoked }) => {
    const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
    stubAnchors(app, clicks);
    app.click('[data-sticker="sofa"]');
    app.click('#export');
    assert.equal(made.length, 1);
    assert.equal(made[0].type, 'application/json');
    assert.deepEqual(clicks, [{ href: 'blob:test/1', download: 'My Flat.json' }]);
    const file = JSON.parse(await made[0].text());
    assert.equal(file.app, 'DesignForYou');
    assert.equal(file.exportVersion, 1);
    assert.equal(file.project.name, 'My Flat');
    assert.equal(file.project.scenes.living.items.length, 1);
    assert.equal(app.$('#topbar-status').textContent, 'Exported My Flat.json');
    await new Promise((r) => setTimeout(r, 5));
    assert.deepEqual(revoked, ['blob:test/1']);
    assert.equal(app.location.hash, `#/workspace/${p.id}/living`);
  });
  store.remove(p.id);
});

test('a_sample_exports_its_preset_and_changes_nothing', async () => {
  await withDownloads(async ({ made, clicks }) => {
    const app = await loadApp({ hash: '#/workspace/villa/bedroom' });
    stubAnchors(app, clicks);
    app.click('#export');
    assert.equal(clicks[0].download, 'Villa.json');
    const file = JSON.parse(await made[0].text());
    assert.deepEqual(file.project.scenes.bedroom, sampleScene('villa', 'bedroom'));
    assert.deepEqual(file.project.rooms, ['living', 'bedroom']);
    assert.deepEqual(store.list(), []);
  });
});

test('the_export_reflects_a_rename_and_works_from_every_step', async () => {
  const p = store.create({ name: 'Old', rooms: ['living'] }).project;
  await withDownloads(async ({ made, clicks }) => {
    const app = await loadApp({ hash: `#/workspace/${p.id}/living` });
    stubAnchors(app, clicks);
    app.click('#rename-open'); app.type('#rename-input', 'New'); app.submit('#rename-form');
    app.click('[data-action="select-step"][data-id="materials"]');
    app.click('#export');
    assert.equal(clicks[0].download, 'New.json');
    assert.equal(JSON.parse(await made[0].text()).project.name, 'New');
  });
  store.remove(p.id);
});

test('no_network_is_used_and_each_click_makes_one_file', async () => {
  await withDownloads(async ({ made, clicks }) => {
    const app = await loadApp({ hash: '#/workspace/apartment/living' });
    stubAnchors(app, clicks);
    app.click('#export'); app.click('#export');
    assert.equal(made.length, 2);
    assert.equal(clicks.length, 2);
  });
});
