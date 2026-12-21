"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.downloadInstaller = downloadInstaller;
exports.setup = setup;
// Runs under Node before any project dependencies are available.
const node_child_process_1 = require("node:child_process");
const node_crypto_1 = require("node:crypto");
const node_fs_1 = require("node:fs");
const node_path_1 = require("node:path");
const check_install_1 = require("./check-install");
// Match the package manager used by the build. The baseline binaries also run
// on older Intel processors. Never run a remote install script or install globally.
const version = '1.3.10';
const installers = {
    'darwin-x64-baseline': '7f06f8d57c3958f31bff890c2765f0ffb1173b9c1b3972358535ec9b92ade760',
    'darwin-aarch64': '81d97acf1fccd575b6092334f21237992360afebb95d8a28a7f4cac33305e3ed',
    'windows-x64-baseline': '97dc8b943fdf0de015ca7fb95ee371b7ca0be8b32aba7269ad23d51cd2de1109',
    'windows-aarch64': '0f7bdfe66f24eaf04e66dadb2bfbbbb1af318ecf5c25a960c385f1cf14f839cb',
};
async function downloadInstaller(work, platform = process.platform, arch = process.arch) {
    const windows = platform === 'win32';
    const key = (windows ? 'windows' : platform) + '-' + (arch === 'x64' ? 'x64-baseline' : arch === 'arm64' ? 'aarch64' : arch);
    if (!installers[key])
        throw new Error('Setup needs a 64-bit Mac or Windows computer.');
    const pkg = 'bun-' + key;
    const url = 'https://registry.npmjs.org/@oven/' + pkg + '/-/' + pkg + '-' + version + '.tgz';
    const response = await fetch(url, { signal: AbortSignal.timeout(180_000) });
    if (!response.ok)
        throw new Error('Could not download the StreamSay installer.');
    const data = Buffer.from(await response.arrayBuffer());
    if ((0, node_crypto_1.createHash)('sha256').update(data).digest('hex') !== installers[key]) {
        throw new Error('Could not verify the StreamSay installer.');
    }
    const file = (0, node_path_1.join)(work, 'installer.tgz');
    (0, node_fs_1.writeFileSync)(file, data);
    const binary = 'package/bin/' + (windows ? 'bun.exe' : 'bun');
    const tar = windows ? (0, node_path_1.join)(process.env.SystemRoot, 'System32', 'tar.exe') : '/usr/bin/tar';
    (0, node_child_process_1.execFileSync)(tar, ['-xzf', file, binary], { cwd: work });
    return (0, node_path_1.join)(work, binary);
}
async function setup(root) {
    if ((0, check_install_1.installed)(root))
        return;
    console.log('Installing StreamSay libraries. This can take a few minutes...');
    const work = (0, node_fs_1.mkdtempSync)((0, node_path_1.join)(root, '.streamsay-setup-'));
    const modules = (0, node_path_1.join)(root, 'node_modules');
    const backup = (0, node_path_1.join)(work, 'previous');
    let preserveBackup = false;
    try {
        const bun = await downloadInstaller(work);
        // Import only the shipped lockfile, even when a checkout has a stale bun.lock.
        for (const file of ['package.json', 'package-lock.json']) {
            (0, node_fs_1.copyFileSync)((0, node_path_1.join)(root, file), (0, node_path_1.join)(work, file));
        }
        const args = ['install', '--ignore-scripts', '--no-progress'];
        if (!(0, node_fs_1.existsSync)((0, node_path_1.join)(modules, 'typescript')))
            args.push('--production');
        (0, node_child_process_1.execFileSync)(bun, args, {
            cwd: work, stdio: 'inherit', timeout: 600_000,
            env: { ...process.env, BUN_INSTALL_CACHE_DIR: (0, node_path_1.join)(work, 'cache') },
        });
        if (!(0, check_install_1.installed)(work))
            throw new Error('StreamSay libraries are incomplete.');
        if ((0, node_fs_1.existsSync)(modules))
            (0, node_fs_1.renameSync)(modules, backup);
        try {
            (0, node_fs_1.renameSync)((0, node_path_1.join)(work, 'node_modules'), modules);
        }
        catch (error) {
            if ((0, node_fs_1.existsSync)(backup)) {
                preserveBackup = true;
                (0, node_fs_1.renameSync)(backup, modules);
                preserveBackup = false;
            }
            throw error;
        }
    }
    finally {
        if (!preserveBackup)
            (0, node_fs_1.rmSync)(work, { recursive: true, force: true, maxRetries: 3 });
    }
}
if (require.main === module) {
    setup((0, node_path_1.join)(__dirname, '..')).catch(error => {
        console.error(error.message);
        process.exitCode = 1;
    });
}
