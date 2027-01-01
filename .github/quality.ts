// CI only. No local account files or settings are read.
import assert from 'node:assert/strict';
import { $ } from 'bun';

const files = (await $`git ls-files -z`.text()).split('\0');
// The only tracked sounds are the recordings that ship with the app, and each one must be credited in SOUND-CREDITS.md.
const credited = new Set([...(await Bun.file('sounds/SOUND-CREDITS.md').text()).matchAll(/^\| (.+?\.mp3) \|/gm)].map(m => 'sounds/' + m[1]));
credited.add('sounds/SOUND-CREDITS.md');
for (const path of files) {
  assert(!/(^|\/)(\.streamsay-recovery\/.*|(config|settings)\.json(\..*tmp)?|gifts-cache\.json|\.env(\..*)?|.*\.log)$/.test(path),
    'Remove local data from the tracked files: ' + path);
  assert(!path.startsWith('sounds/') || credited.has(path), 'Remove local data from the tracked files, or credit the sound in sounds/SOUND-CREDITS.md: ' + path);
}
for (const path of credited) assert(files.includes(path), 'Credited sound is missing from the repository: ' + path);
const app = await Bun.file('public/playback.mjs').text();
// Sound previews must enter the queue. Only pump should call the raw audio function.
const calls = app.match(/\bplaySound\s*\([^)]*\)/g)?.filter(call => !call.startsWith('playSound(id,'));
assert.deepEqual(calls, ['playSound(sound, speak, signal)'], 'Review direct audio calls for lost cancellation signals');

const manifest = await Bun.file('package.json').json();
const lock = await Bun.file('package-lock.json').json();
assert.equal(lock.version, manifest.version, 'Outdated package-lock.json version');
assert.equal(lock.packages[''].version, manifest.version, 'Outdated root package version in lockfile');
const plist = await Bun.file('Start StreamSay.app/Contents/Info.plist').text();
for (const key of ['CFBundleShortVersionString', 'CFBundleVersion']) {
  const version = plist.match(new RegExp('<key>' + key + '</key>\\s*<string>([^<]+)</string>'))?.[1];
  assert.equal(version, manifest.version, 'Outdated Mac launcher ' + key);
}
for (const field of ['dependencies', 'devDependencies', 'optionalDependencies']) {
  assert.deepEqual(lock.packages[''][field], manifest[field], 'Outdated package lock for ' + field);
}
const packages: Record<string, string[]> = Object.create(null);
for (const [key, entry] of Object.entries<{version: string; resolved: string; integrity: string}>(lock.packages)) {
  if (!key) continue;
  assert.equal(new URL(entry.resolved).origin, 'https://registry.npmjs.org', key);
  assert.match(entry.integrity, /^sha512-[a-zA-Z0-9+/]{86}==$/, key);
  const name = key.split('node_modules/').at(-1)!;
  (packages[name] ??= []).push(entry.version);
}

// Only public dependency names and versions go to the registry.
const response = await fetch('https://registry.npmjs.org/-/npm/v1/security/advisories/bulk', {
  method: 'POST', headers: { 'content-type': 'application/json' },
  body: JSON.stringify(packages), signal: AbortSignal.timeout(30_000),
});
assert(response.ok, 'Dependency audit unavailable: ' + response.status);
type Advisory = { severity: string; url: string };
const findings: Record<string, Advisory[]> = await response.json();
const failures = [];
for (const [name, issues] of Object.entries(findings)) {
  for (const issue of issues) {
    const description = name + ' ' + issue.severity + ' ' + issue.url;
    if (['critical', 'high'].includes(issue.severity)) failures.push(description);
    else console.warn('::warning::Dependency advisory ' + description);
  }
}
assert.equal(failures.length, 0, 'Review dependency alerts:\n' + failures.join('\n'));
