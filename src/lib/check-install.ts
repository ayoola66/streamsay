import { existsSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { join } from 'node:path';

const manifest = require('../package.json');
const lock: Record<string, { version: string; dev?: boolean; optional?: boolean }> =
  require('../package-lock.json').packages;

// Hoisting can change nested paths. Check the locked top-level runtime packages,
// then actually load the server imports to catch missing files further down.
// An unavailable optional voice must not put the launcher into a reinstall loop.
export function installed(root: string): boolean {
  try {
    for (const [dir, pkg] of Object.entries(lock)) {
      if (!dir || pkg.dev || dir.includes('/node_modules/')) continue;
      const file = join(root, dir, 'package.json');
      if (pkg.optional && (!Object.hasOwn(manifest.overrides, dir.slice('node_modules/'.length)) ||
          !existsSync(file))) continue;
      if (JSON.parse(readFileSync(file, 'utf8')).version !== pkg.version) return false;
    }
    const load = createRequire(join(root, 'server.js'));
    return typeof load('express') === 'function' &&
      typeof load('express-rate-limit').rateLimit === 'function' &&
      typeof load('tiktok-live-connector').TikTokLiveConnection === 'function';
  } catch {
    return false;
  }
}

if (require.main === module && !installed(join(__dirname, '..'))) process.exitCode = 1;
