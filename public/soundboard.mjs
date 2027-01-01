import { $, el } from './dom.mjs';
// The nine buttons as they come. Reset in Swap sounds brings this board back.
export const DEFAULT_SLOTS = ['Clap.mp3', 'Laugh.mp3', 'Wow.mp3', 'Aww.mp3', 'Drum roll.mp3', 'Rimshot.mp3', 'Applause.mp3', 'Airhorn.mp3', 'Sad trombone.mp3'].map((name) => 'file:' + name);
const STORE = 'streamsay-soundboard-v1';
const UPLOAD = '__upload';
const SLOTS = 9;
const labelOf = (id) => id.replace(/^file:/, '').replace(/\.[^.]+$/, '');
export function bindSoundboard({ C, persist, isMuted, log }) {
    const volume = () => C.sfxVol;
    // The two sliders here are the same settings as the ones on the Sound & voice tab, kept in step both ways.
    for (const [mine, theirs, label, key] of [['sbVoiceVol', 'vol', 'sbVoiceV', 'vol'], ['sbFxVol', 'sfxVol', 'sbFxV', 'sfxVol']]) {
        const show = () => { ($(mine)).value = String(C[key]); $(label).textContent = String(C[key]); };
        show();
        $(mine).oninput = () => {
            C[key] = Number($(mine).value);
            $(theirs).value = String(C[key]);
            $(theirs === 'vol' ? 'volV' : 'sfxV').textContent = String(C[key]);
            show();
            persist();
        };
        $(theirs).addEventListener('input', show);
    }
    let slots = DEFAULT_SLOTS.slice();
    try {
        const saved = JSON.parse(localStorage.getItem(STORE) || 'null');
        // Only files sit on the board now. A slot saved by an older version, when effects
        // were made in code, falls back to the recording for that button.
        if (Array.isArray(saved))
            slots = slots.map((d, i) => typeof saved[i] === 'string' && saved[i].startsWith('file:') ? saved[i] : d);
    }
    catch { /* a damaged note in storage just means the default board */ }
    let library = [];
    let editing = false;
    const live = new Set();
    const save = () => localStorage.setItem(STORE, JSON.stringify(slots));
    let noteTimer;
    const note = (text) => {
        $('sbNote').textContent = text;
        clearTimeout(noteTimer);
        if (text)
            noteTimer = setTimeout(() => { $('sbNote').textContent = ''; }, 5000); // a stale "Muted" must not linger after you unmute
    };
    function stopAll() {
        for (const p of live)
            p.stop();
        live.clear();
        note('');
    }
    function playFile(name) {
        const audio = new Audio('/sounds/' + encodeURIComponent(name));
        audio.volume = Math.min(1, volume());
        const handle = { stop: () => { audio.pause(); live.delete(handle); } };
        live.add(handle);
        audio.onended = () => live.delete(handle);
        audio.onerror = () => { live.delete(handle); note(`"${name}" could not be played. Check the sounds folder.`); log('error', `Sound "${name}" could not be loaded (file missing or not playable)`); };
        audio.play().catch((err) => {
            live.delete(handle);
            if (err.name === 'NotAllowedError')
                note('The browser is blocking sound. Click anywhere on this page once, then try again.');
        });
    }
    function play(slot) {
        if (isMuted()) {
            note('Muted. Press Unmute to hear effects.');
            return;
        }
        note('');
        playFile(slots[slot].slice(5));
    }
    // The list under one button. A sound that another button already has is greyed out and says which button, so
    // you can see at a glance what is on the board and what is still free. The button's own sound stays pickable.
    function choices(slot) {
        const current = slots[slot];
        const taken = new Map();
        slots.forEach((id, i) => { if (i !== slot && id !== current && !taken.has(id))
            taken.set(id, i + 1); });
        const mine = library.map((f) => 'file:' + f);
        if (!mine.includes(current))
            mine.push(current);
        const option = (id, text, disabled = false) => Object.assign(document.createElement('option'), { value: id, textContent: text, selected: id === current, disabled });
        const upload = Object.assign(document.createElement('option'), { value: UPLOAD, textContent: 'Upload your own sound…' });
        const free = el('optgroup', { label: 'Not on the board yet' });
        const used = el('optgroup', { label: 'Already on the board' });
        for (const id of mine) {
            const button = taken.get(id);
            if (button === undefined)
                free.append(option(id, labelOf(id)));
            else
                used.append(option(id, `${labelOf(id)} (button ${button})`, true));
        }
        return used.children.length ? [upload, free, used] : [upload, free];
    }
    // Uploads go into the same sounds folder as the Sound & voice tab uses. Several files fill the next buttons in turn.
    const picker = Object.assign(document.createElement('input'), { type: 'file', multiple: true, accept: '.mp3,.wav,.ogg,.m4a,.aac,.flac,.webm,audio/*' });
    let pickSlot = 0;
    picker.onchange = () => { const files = [...(picker.files ?? [])]; picker.value = ''; void addFiles(files, pickSlot); };
    async function addFiles(files, start) {
        const added = [], problems = [];
        for (const f of files) {
            try {
                const r = await fetch('/api/sounds?name=' + encodeURIComponent(f.name), { method: 'POST', headers: { 'Content-Type': 'application/octet-stream' }, body: f });
                if (r.ok)
                    added.push((await r.json()).name);
                else
                    problems.push(`${f.name}: ${r.status === 413 ? 'too big (10 MB max)' : (await r.json().catch(() => ({}))).error || 'upload failed'}`);
            }
            catch {
                problems.push(`${f.name}: upload failed`);
            }
        }
        added.forEach((name, n) => { if (start + n < SLOTS)
            slots[start + n] = 'file:' + name; });
        save();
        await loadLibrary();
        note(problems.length ? problems.join(' ') : added.length ? `Added ${added.join(', ')}. Press its button to hear it.` : '');
        if (problems.length)
            log('error', 'Sound upload failed: ' + problems.join(' '));
    }
    function render() {
        const grid = $('soundboard');
        grid.classList.toggle('editing', editing);
        grid.replaceChildren(...slots.map((id, i) => {
            const hit = el('button', { type: 'button', className: 'sbplay', title: `Press ${i + 1} on your keyboard` });
            hit.append(el('span', { className: 'sbkey', textContent: String(i + 1), ariaHidden: 'true' }), el('span', { textContent: labelOf(id) }));
            hit.onclick = () => {
                play(i);
                hit.classList.remove('hit');
                void hit.offsetWidth;
                hit.classList.add('hit');
            };
            const swap = el('select', { className: 'sbswap', ariaLabel: `Sound for button ${i + 1}` });
            swap.append(...choices(i));
            swap.onchange = () => {
                if (swap.value === UPLOAD) {
                    swap.value = id;
                    pickSlot = i;
                    picker.click();
                    return;
                }
                slots[i] = swap.value;
                save();
                render();
            };
            const tile = el('div', { className: 'sbtile' }, hit, swap);
            // Drop an mp3 straight onto a button to use it there.
            tile.ondragover = (e) => { e.preventDefault(); tile.classList.add('drop'); };
            tile.ondragleave = () => tile.classList.remove('drop');
            tile.ondrop = (e) => { e.preventDefault(); tile.classList.remove('drop'); void addFiles([...(e.dataTransfer?.files ?? [])], i); };
            return tile;
        }));
        $('sbEdit').setAttribute('aria-pressed', String(editing));
        $('sbEdit').textContent = editing ? 'Done' : 'Swap sounds';
        $('sbReset').hidden = !editing;
        $('sbHint').textContent = editing
            ? 'Pick a sound under each button, or choose "Upload your own sound…" to add an mp3 (10 MB max). You can also drag a file onto a button. Sounds are kept in the sounds folder next to StreamSay, and the file name is what shows on the button.'
            : 'Press a button to play it right away, even while someone is being thanked. Keys 1 to 9 work too. To change a sound, press Swap sounds.';
    }
    async function loadLibrary() {
        try {
            library = await (await fetch('/api/sounds')).json();
            // A file that was deleted since you picked it goes back to the original sound for that slot.
            slots = slots.map((id, i) => library.includes(id.slice(5)) ? id : DEFAULT_SLOTS[i]);
            save();
            render();
        }
        catch { /* the board still plays without the list of files */ }
    }
    $('sbEdit').onclick = () => { editing = !editing; render(); if (editing)
        void loadLibrary(); };
    $('sbReset').onclick = () => { slots = DEFAULT_SLOTS.slice(); save(); render(); };
    $('sbStop').onclick = stopAll;
    document.addEventListener('keydown', (e) => {
        if (e.ctrlKey || e.metaKey || e.altKey || e.repeat)
            return;
        const n = Number(e.key);
        if (!Number.isInteger(n) || n < 1 || n > SLOTS)
            return;
        const t = e.target;
        if (t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)))
            return;
        const grid = $('soundboard');
        if (!grid.offsetParent)
            return; // another tab is showing
        grid.children[n - 1]?.querySelector('.sbplay')?.click();
    });
    render();
    void loadLibrary();
    return { refresh: loadLibrary };
}
