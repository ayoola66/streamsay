# StreamSay

**StreamSay speaks your TikTok or YouTube live out loud.** It says who joined, who gifted, who followed and what people comment, so you can look at your viewers instead of your phone. It is free.

**[Download StreamSay for Windows](https://github.com/ayoola66/streamsay/releases/latest/download/StreamSay-Windows-x64.exe)** (Intel or AMD) · [Windows ARM64](https://github.com/ayoola66/streamsay/releases/latest/download/StreamSay-Windows-arm64.exe)

[Download the ZIP for Mac or Windows](https://github.com/ayoola66/streamsay/releases/latest/download/StreamSay.zip) · [Release notes](https://github.com/ayoola66/streamsay/releases/latest)

## Start in three steps

1. **Download** the Windows executable or the Mac ZIP using the links above.
2. **Open StreamSay.** On Windows, double-click the executable you downloaded. On Mac, extract the ZIP and double-click **Start StreamSay** in the extracted folder.
3. **Keep your internet connection on** while StreamSay prepares its libraries.

Your browser opens automatically when StreamSay is ready. The first start can take a few minutes. [Get help starting StreamSay](#3-start-streamsay).

**Following an older tutorial?** In StreamSay 1.7.0 and later, skip the step where you install Node.js. The launcher handles it for you. Older videos may call StreamSay **LiveVoice**.

## Set up StreamSay

**Watch these in order, starting from downloading StreamSay.** They show every step on screen, so you know exactly how to set up and use StreamSay. Together they take about two and a half minutes.

| | |
|---|---|
| [![Step 1: download and start StreamSay](docs/videos/1-download-and-start.png)](https://youtu.be/BNWUapia3G0) | **1. Download and start StreamSay** (49 s)<br>This video shows the ZIP setup. If your release offers a Windows executable, download it from **Assets** and double-click it. |
| [![Step 2: get your Euler Stream API key](docs/videos/2-get-euler-key.png)](https://youtu.be/ess3OKHnM3s) | **2. Get your Euler Stream API key** (47 s, optional for TikTok)<br>Get a free Euler Stream API key and paste it into StreamSay’s Accounts tab. Optional for TikTok; it helps if you are rate limited. |
| [![Step 3: how to use StreamSay on TikTok](docs/videos/3-use-the-app.png)](https://youtu.be/gV_gbzR5BUE) | **3. How to use StreamSay on TikTok** (49 s)<br>Enter your username, test a gift, turn on Chat, choose a voice and volume, go live on TikTok, then click Connect. |


## Free, and how to say thanks

StreamSay is free. If it helps your lives, a tip keeps it working when TikTok changes things. It unlocks nothing and nobody is nagged.

- [Buy me a coffee on Ko-fi](https://ko-fi.com/coachaog)
- [Sponsor on GitHub](https://github.com/sponsors/ayoola66)

## Free setup training

Free setup training — Thursday 7 January 2027, 8pm UK time (3pm ET / 12pm PT). Join StreamSay Starters free on Whop (email account, no card) and register inside: https://whop.com/coachaog/streamsay-starters-free-community — the joining link, setup checklist and replay are shared inside Whop.

StreamSay itself stays free and needs no registration — Whop signup is only for the training, help and community.

## What you get

Everything below is in the free app. There is no paid tier, and nothing is capped or locked.

| | TikTok LIVE | YouTube Live |
|---|---|---|
| Reads comments out loud | Yes (off by default, switch it on) | Yes |
| Says whose live it connected to ("Connected to Coach AOG TikTok Live") | Yes | Yes |
| Thanks gifts by name | Yes | Super Chats and Super Stickers |
| Welcomes joins, grouped ("Ada, Sam and 3 others") | Yes | No (YouTube does not report joins) |
| Thanks new followers | Yes, by name | New subscribers, without a name |
| Thanks shares and likes | Yes | No (YouTube does not report them) |
| New members and gifted memberships | No | Yes |
| Power share thanks (one thank-you after a burst of shares) | Yes | No |
| Spoken reminder after a quiet stretch without taps or shares | Yes | No |
| Gift rush (one "elevating the house" line for gifts across guest boxes) | Yes | No |

| Voice and sound | |
|---|---|
| Natural voice that runs on your computer (Kokoro), works offline after the first download | Yes |
| Your browser's voice as a fallback or by choice | Yes |
| Voice, speed and volume controls | Yes |
| No daily limit on how much is spoken | Yes |
| Your own sound files (mp3, wav, ogg, m4a) per event, plus five built-in sounds | Yes |
| A different sound and message for one specific gift | Yes |
| Sound effects board: nine buttons you press by hand while live (or keys 1 to 9). 20 real recordings come with it, and any mp3 you put in the sounds folder can go on a button. Sounds already on the board are greyed out in the swap list | Yes |
| Special messages for bigger gifts (by diamonds, or Super Chat amount) | Yes |
| Skip the line being said, or mute and clear the queue | Yes |

| Control | |
|---|---|
| Edit what is said for every event, with `{user}`, `{gift}`, `{count}` and more | Yes |
| One on/off switch per event type | Yes |
| Priority order: gifts first, then @ mentions, comments, follows, shares, likes, joins | Yes |
| Old lines dropped after 2 minutes instead of read late | Yes |
| Skips nameless names (`user68465466`, emoji-only, scripts the voice cannot say) | Yes |
| Turns fancy-font names back into plain letters | Yes |
| Skips the same comment repeated within 5 minutes | Yes |
| Blocked words list | Yes |
| Test buttons that run real events through your real settings, no live needed | Yes |
| Separate settings for TikTok and YouTube | Yes |
| Light and dark theme | Yes |

| Privacy and setup | |
|---|---|
| Runs on your own Mac or Windows computer | Yes |
| Keys and settings stay on your computer | Yes |
| No account, no sign-up with StreamSay | Yes |
| Free and open source (AGPL-3.0) | Yes |
| Double-click start files, no Terminal needed | Yes |

### What StreamSay does not do

StreamSay does one job: it reads your live out loud. It has no on-screen overlays or alerts, no prize wheel, no chat moderation, no song requests, no Stream Deck or smart-light hooks, and no mobile app. If you want an all-in-one toolbox, other tools cover that. If you want to hear your chat and look at your viewers, this does it.

## Please know

- StreamSay is an independent tool. It is not made by or connected to TikTok, YouTube, Google or Euler Stream.
- The TikTok connection is unofficial. TikTok can change things at any time, and that can break it until the connector library is updated. Follow each platform's rules on your own live.
- Your keys and settings stay on your computer.

## What you need

- A Mac or a 64-bit Windows computer. Phones and tablets cannot run StreamSay.
- Chrome or Edge. The voice and the sounds play inside the page, so this page has to stay open.
- An internet connection.
- A TikTok account that goes live, or a YouTube channel that goes live.
  - TikTok works without a key. A free Euler Stream key is optional: add one if TikTok connections fail with a rate-limit message (video 2).
  - YouTube needs a free API key (instructions below).

## 1. Get the files

Get the Windows executable or the ZIP from the [official StreamSay release](https://github.com/ayoola66/streamsay/releases/latest) on **ayoola66/streamsay**. See [security checks and known issues](SECURITY.md).

Developers can also clone the repository with `git clone https://github.com/ayoola66/streamsay.git`.

## 2. Extract the ZIP if you downloaded it

- **Mac** — Double-click the ZIP in Finder.
- **Windows** — Right-click the ZIP and choose **Extract All**.

Open the extracted folder. Keep all the files together in a folder where you can save changes.

## 3. Start StreamSay

### On a Mac

Double-click **Start StreamSay** (`Start StreamSay.app`) in the extracted folder. Keep it with the other StreamSay files. It starts without opening Terminal.

If macOS asks you to choose a folder, select the extracted StreamSay folder. You can also double-click `start-mac.command` to run the same setup in Terminal.

### On Windows

Double-click the StreamSay executable you downloaded. It includes Node.js, runs under your Windows account and sets up its libraries on first start. Keep its window open while you use StreamSay.

If you have an older release or chose the ZIP, extract it and double-click `start-windows.bat`.

Windows may ask for permission to open the file. Check that you downloaded it from the official repository before you continue.

### What happens next (Mac and Windows)

The Windows executable uses its included copy of Node.js. The ZIP launchers check for a compatible version and download a verified private copy if needed. StreamSay handles Node.js and Bun setup for you.

Keep your internet connection on during setup. StreamSay checks its libraries each time you start it and downloads them when they’re missing or need repair. Your browser opens once StreamSay is ready. If the browser does not open, use the address shown in the StreamSay window.

On a Mac, click **Stop StreamSay** in the StreamSay window when you finish. On Windows, close the command window or press Ctrl+C. StreamSay starts when you open the launcher.

### From the terminal (Mac, Windows or Linux)

For a manual developer start, install Bun and a recent Node.js LTS with support for loading ES modules through `require()`. Open a terminal in the StreamSay folder and run

```
bun install --ignore-scripts
bun run start
```

Then open http://localhost:3000.

## 4. First use, in about five minutes

1. Click anywhere on the page once. Browsers block sound until you click.
2. Open **Accounts**.
   - TikTok: type your username without the @.
   - YouTube: type your handle, and paste your API key (see the YouTube section).
3. Use the **TikTok / YouTube** switch at the top to pick the platform you are about to use.
4. Open **Live** and press the Test buttons (Join, Gift, Share and so on). They go through your real messages and sounds, so you hear exactly what a live will sound like. You do not need to be live for this.
5. Open **Sound & voice** to pick a voice, speed and volume.
6. **Go live on TikTok or YouTube first**, then press **Connect**. You should hear "Voice is on" and then "Connected to" and the name of the live, for example "Connected to Coach AOG TikTok Live. Listening now." If you hear the wrong name, press **Disconnect** and check the username under **Accounts**.
7. Keep the StreamSay page open in its tab for the whole live. If you close the tab, the voice stops.

## TikTok

- You must already be live when you press Connect. If you see "is not live right now", go live and try again.
- StreamSay follows the live room of the username you typed. If you are a guest in someone else's live, type the host's username to hear that room.
- No key is needed. If you see a rate-limit message, add a free **Euler Stream** key under Accounts. Euler Stream is the service that lets the connection work. Sign up free at https://www.eulerstream.com and copy your key from the dashboard.
- The TikTok connection is unofficial. TikTok can change things at any time and that can break it until the connector library is updated.

## YouTube

1. Go to https://console.cloud.google.com and create a project (any name).
2. Open https://console.cloud.google.com/apis/library/youtube.googleapis.com and press **Enable** for YouTube Data API v3.
3. Open https://console.cloud.google.com/apis/credentials, press **Create credentials**, then **API key**, and copy it.
4. In StreamSay pick **YouTube** at the top, open **Accounts**, paste the key, and type your handle. It saves by itself when you click out of the box.
5. Go live, then press Connect. StreamSay finds your live by your handle.

What YouTube reports: chat messages, Super Chats and Super Stickers, new members and gifted memberships. It does not report joins, likes, shares or who subscribes. StreamSay watches your subscriber count instead and announces a new subscriber without a name, usually within a minute.

The free YouTube quota is 10,000 units a day and it resets at midnight Pacific time. StreamSay checks the chat every few seconds (set under Accounts). A longer interval lets you stay live for more hours a day. The page shows the estimate.

## Messages

**Idle reminder (TikTok).** Turn on **Remind viewers to tap or share**, choose 2 to 60 minutes and type up to 140 characters. Click **Preview** to hear your message even before connecting. Editing restarts the timer without speaking. It starts switched off with a five-minute interval. For example, try “Enjoying the live? Tap the screen and share it with a friend!”

Each tap or share restarts the timer, even if you have turned off announcements for likes or shares. Comments and gifts leave the timer running. After a full quiet interval, StreamSay waits for a gap in its playback and reads your message. It repeats after each further quiet interval. Only the tab connected to the live speaks. Muting pauses reminders, unmuting starts a fresh interval and disconnecting stops them.

Under **Messages** you set what is said for each kind of event. You can use `{user}`, `{gift}`, `{count}`, `{text}`, and on TikTok also `{total}` (diamonds), `{recipients}` and `{shares}`. Joins are grouped ("Ada, Sam and 3 others"). On TikTok, **Chat** and **Likes** start switched off (likes because there are so many). Switch Chat on here if you want comments read out. On YouTube, Chat starts on.

**On and off.** Each type has one switch. It is the tick box next to it under Messages, and also the chip on the Live tab. Untick it and that type is not spoken, plays no sound and is not listed, until you tick it again. On TikTok, Gift rush and Power shares are their own switches, separate from Gifts and Shares.

**Reading order.** Gifts first, then comments that @ you, then other comments, follows, shares, likes, and joins last. Nothing is cut off while it is being said. A line that waits more than 2 minutes behind more important ones is dropped as too old.

**Skip nameless people.** Names like `user68465466`, emoji-only names and names in letters the voice cannot say (such as Arabic or Chinese) are not read. A gift from them is still thanked, as "friend".

**Fancy names.** Names written in fancy fonts, like 𝓔𝓵𝓵𝓪, Ｅｌｌａ or ⓔⓛⓛⓐ, are turned back into plain letters and read as "Ella".

**Skip repeated comments.** The same person sending the same comment again within 5 minutes is read once.

**Blocked words.** A name or message containing one of your blocked words is not read. Fancy-font spellings are caught too.

### Shares and gift rushes (TikTok)

- **Power share.** A fan can hold your face on the screen and send the live to dozens of followers in a row. StreamSay waits until that person has stopped for 5 seconds, then thanks them once. 10 or more shares in one go use the "Power shares" message. Fewer use the "Shares" message.
- **Gift rush.** One person sends gifts to you and to guests in the boxes. StreamSay holds each gift for 3 seconds. If the gifts went to 3 or more different people, you hear one "elevating the house" message instead of one thank-you per gift. Fewer than 3 people: each gift is thanked as usual.
- **Gift before comment.** If someone comments while their own gift is still waiting, the gift is thanked first and the comment is read right after. A comment is never held longer than 20 seconds.

The four numbers are in the "Shares and gift rushes" card under Messages. Put 0 in a box to switch that part off. Changes apply straight away.

## Sound and voice

- **Voice.** The default is Kokoro, a free natural voice that runs on your computer. The first spoken line is slow because it downloads the voice model once (about 90 MB). After that it works offline. If Kokoro cannot load, StreamSay uses your browser's voice and the Log tab records the fallback category. Set **Gift voice** to give gifts and gift rushes a separate voice, or leave it on **Use default voice**.
- **Sound effects.** Under Sound & voice you can add your own mp3, wav, ogg or m4a files (up to 10 MB each) and pick one for each kind of event. The sound plays first, then the spoken line. Five built-in sounds work without any files.
- **Sound effects board.** On the Live tab, nine buttons play a clap, laugh, drum roll and so on the moment you press them, or press keys 1 to 9. Press **Swap sounds** to choose another sound for a button. The list is every sound file in your `sounds/` folder, so to add one, copy an mp3 (or wav, ogg, m4a) into that folder, or choose **Upload your own sound…**, or drag a file onto a button. The file name is the button name. A sound that is already on one of the nine buttons is greyed out in the list, marked with the button it is on, so you can see what is free. To move it, change that button first. 20 recordings come with StreamSay; where each one is from is in `sounds/SOUND-CREDITS.md`. Delete any you do not want.
- **Saying whose live it joined.** When you connect, StreamSay says the name of the live out loud, for example "Connected to Coach AOG TikTok Live", and the bar at the top shows the profile. It uses the profile's display name. If that name has emoji, symbols or fancy letters, it says the username instead, spelling out single letters and short capitals ("helpmedia A W A"). A username written in one lowercase run, like coachaog, is said as one word.
- **Gifts with their own sound.** Add a row for one specific gift (Rose, Galaxy, Lion and so on) to give it its own sound and message. The gift list fills in as gifts arrive, and the full list loads the first time you connect to a TikTok live.
- **Big gifts.** Add a tier such as "at least 100 diamonds" to say something special for a bigger gift. On YouTube the number is the Super Chat amount in your currency.
- **Which one wins.** A gift with its own row always uses that row, however much it is worth (a Money Gun worth 500 gets your Money Gun message, not the "100 plus" one). A gift without a row uses the highest tier its value reaches. Anything else uses the general Gifts message.
- **Skip** cuts off the line being said. **Mute** silences everything and clears the queue.
- **Play** previews use the same queue. Skip, Mute and Disconnect stop previews too. A stalled voice is cancelled after 45 seconds. If Kokoro fails, StreamSay uses browser speech and tries Kokoro again on the next announcement after a minute.
- **Live activity** switches cut off the matching sound or announcement and clear matching items from the queue. **Disconnect** stops all live playback immediately.
- **Connecting to a stream already in progress** reads up to the previous 30 seconds. Live activity and the Log show up to five minutes, capped at 5,000 rows each. When announcements arrive faster than they can be read, the speech queue prioritizes gifts and expires routine activity 30 seconds after receipt. Long share groups get at least five seconds after grouping, capped at 95 seconds from receipt. Groups that began before unmuting or re-enabling their type are skipped.

## Your keys and your privacy

- Your keys are saved only in `config.json` on your computer. The file is plain text and is ignored by Git. Keep it private.
- Your YouTube key is sent to Google and your Euler Stream key is sent to Euler Stream, because that is what they are for. Nothing is sent to the author of StreamSay.
- StreamSay does use the internet. It connects to TikTok or YouTube, TikTok connections are signed through Euler Stream, and the Kokoro voice model downloads once from Hugging Face.
- Do not share your own folder by zipping it, because it holds your keys. Run `bun run pack` instead (Mac and Linux). It creates `../StreamSay-share.zip` from the exact files listed in `qa/pack.ts`. This excludes your keys, settings, logs, sounds and extra files inside application folders. Check what you stage before sharing code.

## Where things are saved

Everything is in the StreamSay folder, next to `server.js`, so it survives a refresh, a restart and a reboot.

| File | What it holds |
| --- | --- |
| `config.json` | usernames, API keys, YouTube check interval |
| `settings.json` | messages, sounds, blocked words, voice, theme, waiting times. TikTok and YouTube each keep their own. |
| `sounds/` | your sound files and the 20 recordings that come with StreamSay |
| `streamsay-private.log` | recent diagnostic categories, capped at 2 MB. **Clear log and file** removes this file and the current Log view |
| `.streamsay-recovery/` | local recovery key, encrypted snapshots and any encrypted damaged originals. Keep this entire folder private |

Earlier versions may have left `streamsay.log` or `livevoice.log` containing names and comments. StreamSay leaves these files alone. Review them privately and remove them yourself if you no longer want them.

On startup, StreamSay can restore malformed JSON from a verified local snapshot. It keeps the damaged original encrypted. Deleted files, unsupported formats and unverified backups are never automatically restored. If recovery fails, keep your files and check the original before editing. Anyone with access to both the recovery key and the copies can decrypt them.

To move to another computer, copy `config.json` and `settings.json` across. For a fresh start, move those files and the private recovery folder to a safe location while StreamSay is closed.

## Updating

Close StreamSay. For Windows executable updates, download and open the new executable. StreamSay keeps your settings in `%LOCALAPPDATA%\StreamSay\Data`. To bring settings across from the ZIP version, close StreamSay after the first start and copy `config.json`, `settings.json` and any custom `sounds` folder into that Data folder.

For ZIP updates, [download the ZIP](https://github.com/ayoola66/streamsay/releases/latest/download/StreamSay.zip) and extract it into a new folder. Copy your `config.json` and `settings.json` from your old folder before starting the new version. If you cloned the repository, run `git pull` instead. The double-click files check the installed libraries and refresh outdated versions from the lockfile. This may download the voice model again.

## Problems

| What you see | What to do |
| --- | --- |
| "is not live right now" | Go live first, then press Connect. Check the username under Accounts. |
| "Rate limited" | Wait a few minutes, or add a free Euler Stream key under Accounts. |
| No sound | Click anywhere on the page once. Check the browser tab is not muted, the computer volume, and the volume under Sound & voice. |
| Setup cannot download or verify a file | Check your internet connection and free disk space, then double-click the launcher again. |
| The launcher cannot find StreamSay | Extract the entire ZIP into a folder you can write to. Start StreamSay from inside that folder. |
| Mac will not open the app | Check the source of the download. Try `start-mac.command` in the same folder. |
| Windows blocks the file | Check the download source and your computer’s app permissions. |
| "The server is older than this page" | Close StreamSay and start it again. |
| Port 3000 is already in use | The double-click launchers try the next free port. If you start manually, use `PORT=3001 bun run start` on Mac or Linux. On Windows, run `set PORT=3001` and then `bun run start`. Open http://localhost:3001. |
| Something else | Open the **Log** tab, press **Copy log**, and review the summary before sharing. It includes timings and categories. Names and comments remain visible in Live activity. Diagnostic entries use fixed categories. |

If you see **Settings changed elsewhere**, reload the older tab before editing again. The newer save on disk is protected. If StreamSay cannot read your settings, it disables saving until you fix the file and reload. Blank API key fields keep the existing keys.

**Reconnecting…** means the page lost contact with the local app. Keep the launcher window open. Once contact returns, check the Live status and click Connect if the stream stopped. Only the tab that connected plays live activity.

## For developers

- Edit the strict TypeScript in `src/`. The local server starts in `src/server.ts`. Platform adapters, voice processing, storage and event grouping live in `src/lib/`. The browser uses `src/public/` for session ownership, playback, settings and history. Both sides share `src/contracts.d.ts`.
- Install development dependencies with `bun install`. Run `bun run typecheck` and `bun run build` before testing. Commit the generated `server.js` and scripts in `lib/` and `public/` alongside the sources. GitHub checks that they match. The launchers use these files directly.
- `bun run test` runs the tests in a temporary folder on a spare port. Your settings, keys and log stay separate.
- Developers can run `bun qa/browser.ts` and open the printed URL in Chrome for automated playback checks. These simulate the audio devices and event stream.
- The desktop launchers use a temporary, checksum-verified Bun installer to read `package-lock.json` with lifecycle scripts disabled. The private Node.js cache lives in `~/Library/Caches/StreamSay` on Mac and `%LOCALAPPDATA%\StreamSay` on Windows. Run `node .github/launcher.mts` with Node.js 24 on either platform to test setup in a temporary folder.
- In a Git checkout, install the pinned linter with `(cd .github/tools && bun ci --ignore-scripts)`, then use `bun run lint`. Run `bun .github/package.ts` to test a ZIP made from the staged tree.
- Run `bun run endurance` to exercise eight hours of simulated event flow, sample retained heap and report CPU time. The clock is accelerated. This measures the grouping engine only. The replay cases in `qa/replays.json` include reconstructed TikTok sequences from prior diagnostics and clearly labelled synthetic cases. Recorded sequences preserve event order, approximate relative timing and anonymous identity relationships. Messages, gift labels and all YouTube inputs are synthetic. Tests never read local logs.
- Every bug fix needs a regression test. Reproduce the failure first and confirm the test passes with the fix. CI requires a new or changed assertion, browser check or replay case for runtime changes. Comments and test renames alone do not count. Reviewers verify the assertions cover the actual bug.
- The Test buttons on the Live tab send realistic events through the same rules, which is the quickest way to try a change.

## Notes

StreamSay is an independent tool. It is not made by or connected to TikTok, YouTube, Google or Euler Stream. Follow each platform's rules on your own live.

## Licence

StreamSay is free software under the **GNU Affero General Public License v3.0** (AGPL-3.0). In plain words: anyone can use it for free, for any purpose, and anyone can read and change the code. If you share a changed version, you must share your changes under the same licence and say where it came from. The full text is in [LICENSE](LICENSE).

The sound effects that come with StreamSay are public-domain (CC0) recordings from Freesound; the list is in `sounds/SOUND-CREDITS.md`. The name StreamSay and the coachAOG name and logo are not covered by that licence. The other packages StreamSay uses, such as the TikTok connector and the Kokoro voice, keep their own licences. This is a plain-language summary, not legal advice.

Copyright (C) 2026 coachAOG.
