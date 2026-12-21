import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { mkdirSync, mkdtempSync, readFileSync, realpathSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { test } from 'node:test';
import { installed } from '../lib/check-install.js';
import { downloadInstaller, setup } from '../lib/setup.js';
const require = createRequire(import.meta.url);
function temporaryFolder(t) {
    const dir = mkdtempSync(join(tmpdir(), 'streamsay setup '));
    t.after(() => rmSync(dir, { recursive: true, force: true }));
    return dir;
}
test('no installer runs when the existing libraries work', async (t) => {
    const network = t.mock.method(globalThis, 'fetch', async () => { throw new Error('Offline'); });
    const root = join(import.meta.dirname, '..');
    assert.equal(installed(root), true);
    await setup(root);
    assert.equal(network.mock.callCount(), 0);
});
test('a missing indirect dependency and a truncated library both need repair', t => {
    const dir = temporaryFolder(t);
    const lock = require('../package-lock.json').packages;
    for (const name of Object.keys(lock)) {
        if (!name || lock[name].dev || lock[name].optional)
            continue;
        mkdirSync(join(dir, name), { recursive: true });
        writeFileSync(join(dir, name, 'package.json'), JSON.stringify({ version: lock[name].version }));
    }
    const entry = (name) => join(dir, 'node_modules', name, 'index.js');
    writeFileSync(entry('express'), 'module.exports = function express() {}');
    writeFileSync(entry('express-rate-limit'), 'exports.rateLimit = function rateLimit() {}');
    writeFileSync(entry('tiktok-live-connector'), '');
    assert.equal(installed(dir), false);
    writeFileSync(entry('tiktok-live-connector'), 'exports.TikTokLiveConnection = class {}');
    delete require.cache[realpathSync(entry('tiktok-live-connector'))];
    assert.equal(installed(dir), true);
    rmSync(join(dir, 'node_modules', 'mime-db', 'package.json'));
    assert.equal(installed(dir), false);
});
test('a bad installer download is rejected before extraction on both platforms', async (t) => {
    const dir = temporaryFolder(t);
    t.mock.method(globalThis, 'fetch', async () => new Response('truncated archive'));
    for (const platform of ['darwin', 'win32']) {
        for (const arch of ['x64', 'arm64']) {
            await assert.rejects(downloadInstaller(dir, platform, arch), /verify/);
        }
    }
    assert.deepEqual(readdirSync(dir), []);
});
test('a failed setup leaves the previous installation available for a retry', async (t) => {
    const dir = temporaryFolder(t);
    const modules = join(dir, 'node_modules');
    mkdirSync(modules);
    writeFileSync(join(modules, 'previous'), 'retained');
    t.mock.method(globalThis, 'fetch', async () => { throw new Error('Offline'); });
    await assert.rejects(setup(dir), /Offline|64-bit Mac or Windows/);
    assert.equal(readFileSync(join(modules, 'previous'), 'utf8'), 'retained');
    assert.deepEqual(readdirSync(dir), ['node_modules']);
});
