"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.STARTER_MARKER = void 0;
exports.seedStarterSounds = seedStarterSounds;
const fs = require("node:fs");
const path = require("node:path");
exports.STARTER_MARKER = '.starter-sounds-v1';
const SHIPPED_FILE = /^[^.].*\.(mp3|wav|ogg|m4a|aac|flac|webm)$|^SOUND-CREDITS\.md$/i;
// The Windows app keeps your files away from its own, so the recordings that come with StreamSay
// are copied into your sounds folder once. A file that is already there is never replaced, and a
// sound you delete later does not come back. The Mac ZIP runs straight from its own folder and needs none of this.
function seedStarterSounds(shipped, target) {
    if (path.resolve(shipped) === path.resolve(target) || !fs.existsSync(shipped))
        return 0;
    const marker = path.join(target, exports.STARTER_MARKER);
    if (fs.existsSync(marker))
        return 0;
    let copied = 0;
    for (const name of fs.readdirSync(shipped)) {
        if (!SHIPPED_FILE.test(name))
            continue;
        try {
            fs.copyFileSync(path.join(shipped, name), path.join(target, name), fs.constants.COPYFILE_EXCL);
            copied++;
        }
        catch (error) {
            if (error.code !== 'EEXIST')
                throw error;
        }
    }
    fs.writeFileSync(marker, 'The sounds that come with StreamSay were copied here. Delete this file to copy any that are missing again.\n');
    return copied;
}
