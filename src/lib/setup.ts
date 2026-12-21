// Runs under Node before any project dependencies are available.
import { execFileSync } from 'node:child_process';
import { createHash } from 'node:crypto';
import { copyFileSync, existsSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { installed } from './check-install';

// Match the package manager used by the build. The baseline binaries also run
// on older Intel processors. Never run a remote install script or install globally.
const version = '1.3.10';
const installers: Record<string, string> = {
  'darwin-x64-baseline': '7f06f8d57c3958f31bff890c2765f0ffb1173b9c1b3972358535ec9b92ade760',
  'darwin-aarch64': '81d97acf1fccd575b6092334f21237992360afebb95d8a28a7f4cac33305e3ed',
  'windows-x64-baseline': '97dc8b943fdf0de015ca7fb95ee371b7ca0be8b32aba7269ad23d51cd2de1109',
  'windows-aarch64': '0f7bdfe66f24eaf04e66dadb2bfbbbb1af318ecf5c25a960c385f1cf14f839cb',
};

export async function downloadInstaller(work: string, platform = process.platform, arch = process.arch) {
  const windows = platform === 'win32';
  const key = (windows ? 'windows' : platform) + '-' + (arch === 'x64' ? 'x64-baseline' : arch === 'arm64' ? 'aarch64' : arch);
  if (!installers[key]) throw new Error('Setup needs a 64-bit Mac or Windows computer.');
  const pkg = 'bun-' + key;
  const url = 'https://registry.npmjs.org/@oven/' + pkg + '/-/' + pkg + '-' + version + '.tgz';
  const response = await fetch(url, { signal: AbortSignal.timeout(180_000) });
  if (!response.ok) throw new Error('Could not download the StreamSay installer.');
  const data = Buffer.from(await response.arrayBuffer());
  if (createHash('sha256').update(data).digest('hex') !== installers[key]) {
    throw new Error('Could not verify the StreamSay installer.');
  }

  const file = join(work, 'installer.tgz');
  writeFileSync(file, data);
  const binary = 'package/bin/' + (windows ? 'bun.exe' : 'bun');
  const tar = windows ? join(process.env.SystemRoot!, 'System32', 'tar.exe') : '/usr/bin/tar';
  execFileSync(tar, ['-xzf', file, binary], { cwd: work });
  return join(work, binary);
}

export async function setup(root: string) {
  if (installed(root)) return;
  console.log('Installing StreamSay libraries. This can take a few minutes...');
  const work = mkdtempSync(join(root, '.streamsay-setup-'));
  const modules = join(root, 'node_modules');
  const backup = join(work, 'previous');
  let preserveBackup = false;
  try {
    const bun = await downloadInstaller(work);
    // Import only the shipped lockfile, even when a checkout has a stale bun.lock.
    for (const file of ['package.json', 'package-lock.json']) {
      copyFileSync(join(root, file), join(work, file));
    }
    const args = ['install', '--ignore-scripts', '--no-progress'];
    if (!existsSync(join(modules, 'typescript'))) args.push('--production');
    execFileSync(bun, args, {
      cwd: work, stdio: 'inherit', timeout: 600_000,
      env: { ...process.env, BUN_INSTALL_CACHE_DIR: join(work, 'cache') },
    });
    if (!installed(work)) throw new Error('StreamSay libraries are incomplete.');
    if (existsSync(modules)) renameSync(modules, backup);
    try {
      renameSync(join(work, 'node_modules'), modules);
    } catch (error) {
      if (existsSync(backup)) {
        preserveBackup = true;
        renameSync(backup, modules);
        preserveBackup = false;
      }
      throw error;
    }
  } finally {
    if (!preserveBackup) rmSync(work, { recursive: true, force: true, maxRetries: 3 });
  }
}

if (require.main === module) {
  setup(join(__dirname, '..')).catch(error => {
    console.error(error.message);
    process.exitCode = 1;
  });
}
