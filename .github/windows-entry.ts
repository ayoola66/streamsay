import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, renameSync, rmSync } from 'node:fs';
import { join } from 'node:path';
import payload from './assets.tgz' with { type: 'file' };
import metadata from './payload.json' with { type: 'file' };

async function digest(path: string) {
  return createHash('sha256').update(Buffer.from(await Bun.file(path).arrayBuffer())).digest('hex');
}

async function launch() {
  const local = process.env.LOCALAPPDATA;
  if (!local) throw new Error('Windows could not find your local app folder.');
  const manifest: { version: string; arch: string; checksums: Record<string, string> } = await Bun.file(metadata).json();
  const revision = (await digest(metadata)).slice(0, 16);
  const home = join(local, 'StreamSay');
  const dataDir = process.env.STREAMSAY_DATA_DIR || join(home, 'Data');
  const installs = join(home, 'Apps');
  const app = join(installs, `${manifest.version}-${manifest.arch}-${revision}`);
  console.log(`Starting StreamSay ${manifest.version}...`);
  mkdirSync(installs, { recursive: true });
  mkdirSync(app, { recursive: true });
  const missing: string[] = [];
  for (const [name, checksum] of Object.entries(manifest.checksums)) {
    const actual = await digest(join(app, name)).catch(() => '');
    if (actual !== checksum) missing.push(name);
  }
  if (missing.length) {
    console.log('Preparing StreamSay and its included Node.js runtime...');
    const work = mkdtempSync(join(installs, 'setup-'));
    try {
      const archive = new Bun.Archive(await Bun.file(payload).arrayBuffer());
      const files = await archive.files();
      for (const name of missing) {
        const file = files.get(name);
        if (!file) throw new Error(`The download is incomplete. Missing ${name}.`);
        const staged = join(work, name);
        await Bun.write(staged, file);
        if (await digest(staged) !== manifest.checksums[name]) throw new Error(`Could not verify ${name}.`);
        const target = join(app, name);
        mkdirSync(join(target, '..'), { recursive: true });
        renameSync(staged, target);
      }
    } finally {
      rmSync(work, { recursive: true, force: true });
    }
  }
  const runtime = join(app, 'node.exe');
  const env = { ...process.env, STREAMSAY_DATA_DIR: dataDir, STREAMSAY_DESKTOP_LAUNCH: '1' };
  for (const script of ['lib/setup.js', 'server.js']) {
    const process = Bun.spawn([runtime, script], { cwd: app, env, stdout: 'inherit', stderr: 'inherit' });
    if (await process.exited !== 0) throw new Error(`StreamSay stopped while running ${script}.`);
  }
}

try {
  await launch();
} catch (error) {
  console.error(error instanceof Error ? error.message : String(error));
  console.error('Check your internet connection and available disk space, then open StreamSay again.');
  process.exitCode = 1;
  if (process.stdin.isTTY && !process.env.STREAMSAY_NO_BROWSER) {
    console.log('Press Enter to close this window.');
    for await (const _line of console) break;
  }
}
