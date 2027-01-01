// Build native Windows executables from the same approved files as the ZIP.
import { $ } from 'bun';
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';

const nodeVersion = '24.24.0';
const targets = {
  x64: { target: 'bun-windows-x64-baseline', digest: '97cde0e6f2bfc44422cdb37ea507ca06f257b8bd70852ee532d44684e46561fc' },
  arm64: { target: 'bun-windows-arm64', digest: 'e182bd1026a6811c5ef22d8380dcc0bbb78006f752ee911f830f9b418e0da22f' },
} as const;

const [input, output, onlyArch] = process.argv.slice(2);
assert(input && output, 'Usage: bun .github/windows-package.ts StreamSay.zip output-directory [x64|arm64]');
assert(!onlyArch || Object.hasOwn(targets, onlyArch), 'Expected x64 or arm64');
const zip = resolve(input);
const destination = resolve(output);
mkdirSync(destination, { recursive: true });
const work = mkdtempSync(join(tmpdir(), 'streamsay-windows-'));
try {
  // The archive was prepared by the allowlist packer. Select only runtime files.
  const members = (await $`unzip -Z1 ${zip}`.text()).trim().split(/\r?\n/);
  const runtime = members.filter(name =>
    /^(?:server\.js|package\.json|package-lock\.json|LICENSE|SECURITY\.md|README\.md)$/.test(name) ||
    /^(?:lib|public)\/[a-zA-Z0-9_.-]+$/.test(name) ||
    /^sounds\/[a-zA-Z0-9_. -]+\.(?:mp3|md)$/.test(name));
  await $`unzip -q ${zip} ${runtime} -d ${work}`;
  const app = new Map<string, ArrayBuffer>();
  for (const name of runtime) app.set(name, await Bun.file(join(work, name)).arrayBuffer());
  const manifest = await Bun.file(join(work, 'package.json')).json();
  const assets = join(work, 'assets.tgz');
  await Bun.write(join(work, 'launcher.ts'), Bun.file(join(import.meta.dir, 'windows-entry.ts')));

  for (const [arch, info] of Object.entries(targets)) {
    if (onlyArch && onlyArch !== arch) continue;
    const distribution = `node-v${nodeVersion}-win-${arch}`;
    const archiveUrl = `https://nodejs.org/dist/v${nodeVersion}/${distribution}.zip`;
    const nodeZip = join(work, 'node.zip');
    await $`curl -q -fsSL --proto =https --retry 2 --connect-timeout 15 --max-time 180 -o ${nodeZip} ${archiveUrl}`;
    const data = await Bun.file(nodeZip).arrayBuffer();
    assert.equal(createHash('sha256').update(Buffer.from(data)).digest('hex'), info.digest, 'Node.js checksum mismatch');
    await $`unzip -q ${nodeZip} ${distribution + '/node.exe'} ${distribution + '/LICENSE'} -d ${work}`;
    const node = await Bun.file(join(work, distribution, 'node.exe')).arrayBuffer();
    const license = await Bun.file(join(work, distribution, 'LICENSE')).arrayBuffer();
    const files = { ...Object.fromEntries(app), 'node.exe': node, 'Node-LICENSE.txt': license };
    const checksums = Object.fromEntries(Object.entries(files).map(([name, data]) =>
      [name, createHash('sha256').update(Buffer.from(data)).digest('hex')]));
    const metadata = JSON.stringify({ version: manifest.version, arch, checksums });
    await Bun.write(join(work, 'payload.json'), metadata);
    await Bun.write(assets, await new Bun.Archive(files, { compress: 'gzip' }).blob());
    const exe = join(destination, `StreamSay-Windows-${arch}.exe`);
    await $`bun build ${join(work, 'launcher.ts')} --compile --target ${info.target} --outfile ${exe} --no-compile-autoload-dotenv`;
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}
