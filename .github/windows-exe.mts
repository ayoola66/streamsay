// Exercise the actual single-file download with no Node.js or Bun on PATH.
import assert from 'node:assert/strict';
import { spawn, spawnSync } from 'node:child_process';
import { once } from 'node:events';
import { copyFileSync, existsSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { setTimeout as sleep } from 'node:timers/promises';

assert.equal(process.platform, 'win32');
assert(['x64', 'arm64'].includes(process.arch));
const root = mkdtempSync(join(tmpdir(), 'StreamSay Windows '));
const executable = join(root, 'StreamSay.exe');
const ready = join(root, 'ready');
const home = join(root, 'StreamSay');
const settings = { common: { engine: 'browser' } };
const version = JSON.parse(readFileSync('package.json', 'utf8')).version;
try {
  copyFileSync(process.argv[2], executable);
  await launch();
  const apps = join(home, 'Apps');
  const installs = readdirSync(apps);
  assert.equal(installs.length, 1);
  const app = join(apps, installs[0]);
  const runtime = join(app, 'node.exe');
  const library = join(app, 'node_modules', 'express', 'index.js');
  const installed = [runtime, library].map(path => statSync(path).mtimeMs);
  writeFileSync(join(home, 'Data', 'settings.json'), JSON.stringify(settings));
  await launch(settings);
  assert.deepEqual([runtime, library].map(path => statSync(path).mtimeMs), installed);
  rmSync(library);
  rmSync(join(app, 'public', 'app.js'));
  await launch(settings);
  assert(existsSync(library), 'Missing library was not repaired');
  assert(existsSync(join(app, 'public', 'app.js')), 'Missing app file was not repaired');
  assert(existsSync(join(home, 'Data')), 'Default per-user data directory was not created');
  for (const name of ['config.json', 'settings.json', 'streamsay.log', 'start-windows.bat']) {
    assert(!existsSync(join(app, name)), 'Unexpected file in app payload: ' + name);
  }
} finally {
  rmSync(root, { recursive: true, force: true, maxRetries: 20, retryDelay: 200 });
}

async function launch(expectedSettings?: typeof settings) {
  rmSync(ready, { force: true });
  const env = Object.fromEntries(Object.entries(process.env).filter(([key]) => key.toUpperCase() !== 'PATH'));
  const system = join(process.env.SystemRoot!, 'System32');
  const child = spawn(executable, [], {
    cwd: root,
    env: { ...env, PATH: system, LOCALAPPDATA: root, STREAMSAY_TEST_MODE: '1',
      STREAMSAY_NO_BROWSER: '1', STREAMSAY_READY_FILE: ready, PORT: '17493' },
    stdio: ['ignore', 'inherit', 'inherit'],
  });
  const end = once(child, 'exit');
  // A spawn failure can arrive before the first polling interval.
  end.catch(() => {});
  try {
    const deadline = Date.now() + 245_000;
    while (true) {
      assert(Date.now() < deadline && child.exitCode === null, 'Executable stopped or timed out');
      if (!child.pid) await end;
      if (existsSync(ready)) {
        const url = new URL(readFileSync(ready, 'utf8'));
        const response = await fetch(new URL('/api/version', url), { signal: AbortSignal.timeout(5000) });
        assert(response.ok);
        assert.equal((await response.json()).appVersion, version);
        if (expectedSettings) {
          const saved = await fetch(new URL('/api/settings', url), { signal: AbortSignal.timeout(5000) });
          assert(saved.ok);
          assert.deepEqual(await saved.json(), expectedSettings);
        }
        const page = await fetch(url, { signal: AbortSignal.timeout(5000) });
        assert(page.ok);
        assert.match(await page.text(), /<title>StreamSay/);
        console.log('Reached StreamSay', version, 'from the native', process.arch, 'download.');
        return;
      }
      await sleep(400);
    }
  } finally {
    if (child.pid && child.exitCode === null) {
      spawnSync(join(system, 'taskkill.exe'), ['/pid', String(child.pid), '/t', '/f']);
    }
    await end;
  }
}
