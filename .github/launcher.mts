// Test a fresh download without changing the checkout or starting a browser or voice model.
import assert from 'node:assert/strict';
import { setTimeout as sleep } from 'node:timers/promises';
import { cpSync, existsSync, mkdirSync, mkdtempSync, readFileSync, readdirSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn, spawnSync } from 'node:child_process';
import { createServer } from 'node:net';
import { once } from 'node:events';

assert(['win32','darwin'].includes(process.platform));
if (process.env.GITHUB_ACTIONS) assert.equal(process.env.HOST_KIND, 'github-hosted');
const expectedVersion = JSON.parse(readFileSync('package.json', 'utf8')).version;
const windows = process.platform === 'win32';
const dir = mkdtempSync(join(tmpdir(), 'streamsay launcher '));
const app = join(dir, 'StreamSay download');
const systemHome = join(dir, 'system user');
const cachePath = (home: string) => join(home, windows ? 'StreamSay' : 'Library/Caches/StreamSay');
const cache = cachePath(dir);
const readyFile = join(dir, 'url');
const macApp = './Start StreamSay.app/Contents/MacOS/launch-streamsay';
const busy = createServer();
try {
  for (const name of ['server.js','package.json','package-lock.json','lib','public',
    'Start StreamSay.app','start-mac.command','start-windows.bat']) {
    cpSync(name, join(app, name), { recursive: true });
  }
  writeFileSync(join(dir, 'settings.json'), JSON.stringify({common:{engine:'browser'}}));
  await new Promise<void>((resolve, reject) => busy.listen(0, '127.0.0.1', resolve).once('error', reject));
  const address = busy.address();
  assert(address && typeof address !== 'string');
  await launch(address.port, false);
  const runtime = join(cache, readdirSync(cache).find(name => name.startsWith('node-v'))!, windows ? 'node.exe' : 'node');
  const library = join(app, 'node_modules', 'express', 'index.js');
  const first = [statSync(runtime).mtimeMs, statSync(library).mtimeMs];
  await launch(address.port, false);
  assert.deepEqual([statSync(runtime).mtimeMs, statSync(library).mtimeMs], first, 'Repeated setup on relaunch');
  // Use a separate account cache. Windows can keep the previous executable
  // locked briefly after taskkill has stopped its parent process.
  mkdirSync(systemHome);
  rmSync(library);
  await launch(address.port, true);
  assert(!existsSync(cachePath(systemHome)), 'Ignored working Node.js');
  assert(existsSync(library), 'Missing library not repaired');
} finally {
  busy.close();
  rmSync(dir, {recursive:true, force:true, maxRetries:10, retryDelay:200});
}

async function launch(port: number, useSystemNode: boolean) {
  rmSync(readyFile, {force:true});
  // A Mac also checks standard locations outside PATH, even on hosted runners.
  const isolate = !windows && !useSystemNode;
  const command = windows ? process.env.ComSpec! : isolate ? '/usr/bin/sandbox-exec' : macApp;
  const args = windows ? ['/d','/c','start-windows.bat'] : isolate ? [
    '-p', '(version 1)(allow default)(deny process-exec (subpath "/usr/local")(subpath "/opt/homebrew"))', macApp,
  ] : [];
  const env = { ...process.env };
  for (const key of Object.keys(env)) if (key.toUpperCase() === 'PATH') Reflect.deleteProperty(env, key);
  const system = windows ? join(process.env.SystemRoot!, 'System32') : '/usr/bin:/bin:/usr/sbin:/sbin';
  const home = useSystemNode ? systemHome : dir;
  const child = spawn(command, args, {
    cwd: app,
    env: {...env, PATH:useSystemNode ? process.env.PATH : system, HOME:home, LOCALAPPDATA:home, NVM_DIR:home,
      STREAMSAY_TEST_MODE:'1', STREAMSAY_DATA_DIR:dir, STREAMSAY_NO_BROWSER:'1',
      STREAMSAY_READY_FILE:readyFile, PORT:String(port)},
    stdio: ['ignore','inherit','inherit'], detached: !windows,
  });
  const end = once(child,'exit');
  try {
    const deadline = Date.now() + 180_000;
    while (true) {
      assert(child.exitCode === null && Date.now() < deadline, 'Launcher stopped or timed out');
      const url = readLauncherAddress();
      const response = url && await fetch(new URL('/api/config', url), {signal:AbortSignal.timeout(1500)}).catch(() => null);
      if (response?.ok) {
        assert(url && Number(url.port) > port);
        const config = await response.json();
        assert(config.testMode && !config.has_eulerApiKey);
        const version = await fetch(new URL('/api/version', url), {signal:AbortSignal.timeout(3000)});
        assert.equal((await version.json()).appVersion, expectedVersion);
        console.log('Reached StreamSay', expectedVersion, 'with', useSystemNode ? 'system Node.js' : 'private Node.js');
        break;
      }
      await sleep(400);
    }
  } finally {
    if (child.pid && child.exitCode === null) {
      if (windows) spawnSync('taskkill',['/pid',String(child.pid),'/t','/f']);
      else process.kill(-child.pid, 'SIGTERM');
    }
    await end;
  }
}

function readLauncherAddress() {
  try { return new URL(readFileSync(readyFile, 'utf8')); } catch { return null; }
}
