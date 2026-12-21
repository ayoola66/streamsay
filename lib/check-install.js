"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.installed = installed;
const node_fs_1 = require("node:fs");
const node_module_1 = require("node:module");
const node_path_1 = require("node:path");
const manifest = require('../package.json');
const lock = require('../package-lock.json').packages;
// Hoisting can change nested paths. Check the locked top-level runtime packages,
// then actually load the server imports to catch missing files further down.
// An unavailable optional voice must not put the launcher into a reinstall loop.
function installed(root) {
    try {
        for (const [dir, pkg] of Object.entries(lock)) {
            if (!dir || pkg.dev || dir.includes('/node_modules/'))
                continue;
            const file = (0, node_path_1.join)(root, dir, 'package.json');
            if (pkg.optional && (!Object.hasOwn(manifest.overrides, dir.slice('node_modules/'.length)) ||
                !(0, node_fs_1.existsSync)(file)))
                continue;
            if (JSON.parse((0, node_fs_1.readFileSync)(file, 'utf8')).version !== pkg.version)
                return false;
        }
        const load = (0, node_module_1.createRequire)((0, node_path_1.join)(root, 'server.js'));
        return typeof load('express') === 'function' &&
            typeof load('express-rate-limit').rateLimit === 'function' &&
            typeof load('tiktok-live-connector').TikTokLiveConnection === 'function';
    }
    catch {
        return false;
    }
}
if (require.main === module && !installed((0, node_path_1.join)(__dirname, '..')))
    process.exitCode = 1;
