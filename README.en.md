<p align="center">
  <img src="assets/banner.png" width="320" alt="X Media Suite">
</p>

<h1 align="center">X Media Suite</h1>

<p align="center">
  <strong>Every photo and video in a post, saved in one click.</strong><br>
  Userscript for X / Twitter · one-click post capture · save on like · Likes batch · original photos · draggable task panel
</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js"><img src="https://img.shields.io/badge/Install-0b7a52?style=for-the-badge&logo=tampermonkey&logoColor=white" alt="Install the script" width="180"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.2.0-0a66c2?style=flat-square" alt="Version 1.2.0">
  <img src="https://img.shields.io/badge/license-MIT-0a66c2?style=flat-square" alt="MIT License">
  <img src="https://img.shields.io/badge/manager-Tampermonkey%20%7C%20Violentmonkey-0a66c2?style=flat-square" alt="Userscript managers">
  <img src="https://img.shields.io/badge/sites-x.com%20%7C%20twitter.com-0a66c2?style=flat-square" alt="Supported sites">
  <img src="https://img.shields.io/badge/theme-follows%20X-0a66c2?style=flat-square" alt="Follows X's light and dark theme">
</p>

<p align="center">
  <a href="./README.md">简体中文</a> · English
</p>

<p align="center">
  <a href="#features">Features</a> ·
  <a href="#install">Install</a> ·
  <a href="#usage">Usage</a> ·
  <a href="#settings">Settings</a> ·
  <a href="#faq">FAQ</a> ·
  <a href="#privacy">Privacy</a> ·
  <a href="#changelog">Changelog</a>
</p>

A media downloader that runs entirely in your browser. There is no server behind it: the script reads the real image and video URLs off the page and hands them to the browser, and every setting and download record stays on your own machine.


## Features

**Downloading**

- **One click per post.** Every post carries a download button; a single click saves all of its photos and videos instead of saving each one by hand.
- **Save on like.** Liking a post queues its media automatically — handy while scrolling. Un-liking does not trigger a download.
- **Likes batch.** Walk an entire Likes list through the cursor API, with resume: if it is interrupted, it continues from where it stopped.
- **Original photos.** Photo grids get a per-image badge, the image viewer has its own save button, and you can tick a selection or run the whole page.
- **Best available quality.** Videos use the highest-bitrate mp4 variant the post offers and photos use the original size — no re-encoding.

**Batch and management**

- **Marquee selection.** Enter batch mode from the bottom-right, marquee or tick any images, then download them at once. The toolbar shows live progress and supports pause, resume and cancel.
- **Task panel.** The bottom-left entry opens a draggable, resizable panel that lists every file, grouped by day. Only today starts expanded, past days stay collapsed, and a day with more than 300 rows offers a **Load more** button.
- **Three levels of retry.** Retry a single file, a whole post, or a whole day. Failures stay in the panel instead of disappearing quietly, and a failed photo is retried through the original-image pipeline (with format fallback) even after you leave the page.
- **Live progress.** One bar per running file with a real percentage and rate; it turns green and fades when done, or stays red when it fails.
- **Concurrent photos.** Photo batches download in parallel (4 by default, adjustable 1-10 in settings), so a whole profile page can be captured in one pass.
- **Cross-tab sync.** With several X tabs open, a download finished in one tab shows up in the others, and the same file is never fetched twice.
- **No record cap.** Download history is stored in per-day buckets instead of a single 800-row list, and older days load on demand.

**Settings and history**

- **Five sections.** Download & speed, file naming, batch images, history, about.
- **Applied on Done.** Every change lands in a draft first and is written only when you click **Done**; **Cancel** or Escape throws it away.
- **Filename template.** Combine `{user-name}` `{user-id}` `{status-id}` `{date-time}` `{full-text}` `{file-type}` `{file-name}` `{file-ext}` freely, with a live preview underneath.
- **Download history.** Posts that were fully downloaded are remembered locally and skipped in later batches; export and import as JSON to move it between browsers.
- **Follows the theme.** Reads X's current light or dark theme and switches both palettes on its own.
- **Three languages.** Switches between Chinese, English and Japanese to match X's interface language.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/en-panel-dark.png">
    <img src="screenshots/en-panel-light.png" width="520" alt="Task panel: downloads grouped by day, per-file retry buttons and completion meters">
  </picture><br>
  <sub>Task panel · grouped by day, per-file retry, completion meter</sub>
</p>

## Install

**1. Install a userscript manager**

| Manager | Browsers | Download |
| --- | --- | --- |
| **Tampermonkey** | Chrome / Edge / Firefox / Safari | [tampermonkey.net](https://www.tampermonkey.net/) |
| **Violentmonkey** | Chrome / Edge / Firefox | [violentmonkey.github.io](https://violentmonkey.github.io/) |

**2. Click the Install button above**, then confirm the install on the page that opens.

**3. Open [x.com](https://x.com)** — the entry appears at the bottom-left once the script is running. Click it to open the panel.

<details>
<summary>Manual install (paste into the manager)</summary>

1. Open your manager's "Create a new script"
2. Open the [script source](https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js) and copy everything
3. Paste over the editor contents and save

</details>

> Reload x.com once after installing. The script injects early in the page load, so buttons will not appear in a tab that was already open.

## Usage

### Save a single post

1. Hover a post and click its download button
2. The task appears in the bottom-left panel with a live progress bar
3. The file lands in your browser's default download folder

### Save on like

Like a post on any page and its media joins the queue. To turn this off, open **Settings → Download & speed** and clear "Automatically download when liking posts on any page".

### Batch a Likes list

Open your own Likes list and start the batch from the panel. The script pages through the cursor until the list is done; closing the tab is fine — next time it resumes from the breakpoint. To take only a recent slice, limit it under **Settings → Batch images** with "Only download posts on or after" or "Stop after N consecutive skips".

### Batch original photos on a profile

Open any profile's Photos tab and switch to batch mode at the bottom-right: marquee or tick images and click **Download selected**, or run **All photos** over the whole page. The whole run can be paused, resumed or cancelled.

<p align="center">
  <img src="screenshots/real-usage.jpg" width="860" alt="Batch mode on a photo page: progress stack on the left, selection badges on images, batch toolbar at the bottom-right">
  <br>
  <sub>Batch mode on a photo page · progress stack, image badges, bottom-right toolbar</sub>
</p>

## Settings

Nothing applies immediately: **Done** writes and closes, **Cancel** or Escape discards every change.

| Section | What it controls |
| --- | --- |
| **Download & speed** | Start interval (1–3600 s, default 3), prefer PNG, auto-download on like (7 per-page switches below it; they grey out when the master switch is off), show sensitive content |
| **File naming** | Template field with a live preview; 4 presets (Default / Simple / Author+time / Date only) and 8 insertable tags |
| **Batch images** | Photo batch concurrency (1–10, default 4), stop at the last downloaded position, only posts on or after a date, stop after N consecutive skips |
| **History** | Remember history, re-fetch already-downloaded items, export / import JSON, clear |
| **About** | Version, author, license, supported sites |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/en-settings-dark.png">
    <img src="screenshots/en-settings-light.png" width="820" alt="Download settings: five section tabs on the left, the active section's options on the right">
  </picture><br>
  <sub>Settings · section tabs on the left, Restore defaults / Cancel / Done at the top</sub>
</p>

## FAQ

<details>
<summary>Nothing happens when I click download, or tasks keep failing</summary>

Three usual causes, in order:

1. **The URL expired.** Media URLs carry a time-limited signature and go stale if a task waits too long. Click the retry icon on that row to fetch a fresh URL.
2. **The network is blocked.** The script needs direct access to `pbs.twimg.com` and `video.twimg.com`. Allow both in your proxy rules.
3. **Rate limiting.** A very small start interval gets throttled by X. Raise it to 3 seconds or more and retry.

</details>

<details>
<summary>Why are some file names green?</summary>

Green means **the post is already in your download history** — every medium in it downloaded successfully — so batches skip it to avoid fetching it twice.

Per-photo records from the photo page do not take part in this marker, so photo pages never show green names.

To clear it: Settings → History → Clear, or delete the post's last record in the panel.

</details>

<details>
<summary>Is the video the highest quality available?</summary>

Yes. The script collects every mp4 variant from the post's `video_info` and picks the one with the highest bitrate — the best that post offers — with no re-encoding. Photos are saved at their original size the same way.

</details>

<details>
<summary>Where is the download history stored? Does it follow me to another browser?</summary>

In local browser storage (the userscript manager's area), capped at 800 entries, and never uploaded anywhere.

It does not travel between browsers, devices or manager reinstalls. To move it, use **Settings → History → Export records** to save a JSON file and import it on the other side.

</details>

<details>
<summary>Will it download everything I have ever liked?</summary>

No. "Save on like" only affects the post you are liking right now.

The script only pages through a Likes list after you open it and start the batch yourself.

</details>

<details>
<summary>Can it download private or protected accounts?</summary>

Only what the account you are signed in as can already see. The script does not bypass any permission and does not request data beyond what the page already loads.

</details>

<details>
<summary>The buttons disappeared after X changed its layout</summary>

Front-end changes on X can break where the buttons are anchored. Make sure the script is up to date first; if it is still broken, open an [issue](https://github.com/1710368392/x-media-suite/issues) with a screenshot.

</details>

## Privacy

- **No server.** The script talks to nothing except X's own image and video hosts.
- **Everything stays local.** Settings, download history and batch progress live in local browser storage — no upload, no cloud backup.
- **No analytics.** No telemetry, no remote config, no callbacks of any kind.

## Compatibility

| Item | Notes |
| --- | --- |
| Browsers | Chrome / Edge / Firefox / Safari (with a userscript manager) |
| Managers | Tampermonkey, Violentmonkey |
| Sites | `x.com`, `twitter.com` and their subdomains |
| UI language | Chinese / English / Japanese (follows X's interface language) |

## Changelog

**1.2.0**

- Live progress and rate for videos and post images, so downloads are no longer a blind wait.
- Concurrent photo batches: new **concurrency** setting (1-10, default 4) that makes whole-profile captures much faster.
- Auto-download on like: fixed pages where liking did not trigger; added 7 per-page switches; on a photo page it saves the current original image, while liking a reply saves that reply's own media.
- No record cap: history is stored per day and paged by date, with only today expanded by default.
- Retry fixed for photos: a failed image can be retried after leaving the page, through the original-image pipeline with format fallback.
- Cross-tab sync: tabs share results and the same file is never fetched twice.
- Panel performance: dragging stays smooth with a lot of records expanded.
- New diagnostics page: see the real download speed and event details without opening DevTools.

## Feedback

Bug reports and feature requests are welcome in [Issues](https://github.com/1710368392/x-media-suite/issues). Including your browser version, the script version and a screenshot of the failure makes it much faster to fix.

## License

[MIT](LICENSE) © 糖心月
