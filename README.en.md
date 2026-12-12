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
  <img src="https://img.shields.io/badge/version-1.0.1-0a66c2?style=flat-square" alt="Version 1.0.1">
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
  <a href="#privacy">Privacy</a>
</p>

A media downloader that runs entirely in your browser. There is no server behind it: the script reads the real image and video URLs off the page and hands them to the browser, and every setting and download record stays on your own machine.

> The in-app interface is currently Chinese. UI labels below are quoted as they appear, with an English gloss in parentheses.

## Features

**Downloading**

- **One click per post.** Every post carries a download button; a single click saves all of its photos and videos instead of saving each one by hand.
- **Save on like.** Liking a post queues its media automatically — handy while scrolling. Un-liking does not trigger a download.
- **Likes batch.** Walk an entire Likes list through the cursor API, with resume: if it is interrupted, it continues from where it stopped.
- **Original photos.** Photo grids get a per-image badge, the image viewer has its own save button, and you can tick a selection or run the whole page.
- **Best available quality.** Videos use the highest-bitrate mp4 variant the post offers and photos use the original size — no re-encoding.

**Batch and management**

- **Marquee selection.** Enter batch mode from the bottom-right, marquee or tick any images, then download them at once. The toolbar shows live progress and supports pause, resume and cancel.
- **Task panel.** The bottom-left entry opens a draggable, resizable panel that lists every file, grouped by day.
- **Three levels of retry.** Retry a single file, a whole post, or a whole day. Failures stay in the panel instead of disappearing quietly.
- **Live progress.** One bar per running file; it turns green and fades when done, or stays red when it fails.

**Settings and history**

- **Five sections.** Download & speed, file naming, batch images, history, about.
- **Applied on Done.** Every change lands in a draft first and is written only when you click **完成** (Done); **取消** (Cancel) or Escape throws it away.
- **Filename template.** Combine `{user-name}` `{user-id}` `{status-id}` `{date-time}` `{full-text}` `{file-type}` `{file-name}` `{file-ext}` freely, with a live preview underneath.
- **Download history.** Posts that were fully downloaded are remembered locally and skipped in later batches; export and import as JSON to move it between browsers.
- **Follows the theme.** Reads X's current light or dark theme and switches both palettes on its own.

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/panel-dark.png">
    <img src="screenshots/panel-light.png" width="520" alt="Task panel: downloads grouped by day, per-file retry buttons and completion meters">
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

Like a post on any page and its media joins the queue. To turn this off, open **设置 → 下载与速度** (Settings → Download & speed) and clear "在所有推文页面点赞时自动下载" (automatically download when liking posts).

### Batch a Likes list

Open your own Likes list and start the batch from the panel. The script pages through the cursor until the list is done; closing the tab is fine — next time it resumes from the breakpoint. To take only a recent slice, limit it under **设置 → 批量图片** (Settings → Batch images) with "只下载该日期及之后" (only posts on or after a date) or "连续跳过 N 条后停止" (stop after N consecutive skips).

### Batch original photos on a profile

Open any profile's Photos tab and switch to batch mode at the bottom-right: marquee or tick images and click **下载选中** (Download selected), or run **全部照片** (All photos) over the whole page. The whole run can be paused, resumed or cancelled.

<p align="center">
  <img src="screenshots/real-usage.jpg" width="860" alt="Batch mode on a photo page: progress stack on the left, selection badges on images, batch toolbar at the bottom-right">
  <br>
  <sub>Batch mode on a photo page · progress stack, image badges, bottom-right toolbar</sub>
</p>

## Settings

Nothing applies immediately: **完成** (Done) writes and closes, **取消** (Cancel) or Escape discards every change.

| Section | What it controls |
| --- | --- |
| **下载与速度** (Download & speed) | File start interval (1–3600 s, default 3), prefer PNG, auto-download on like, show sensitive content |
| **文件命名** (File naming) | Template field with a live preview; 4 presets (Default / Simple / Author+time / Date only) and 8 insertable tags |
| **批量图片** (Batch images) | Stop at the last downloaded position, only posts on or after a date, stop after N consecutive skips |
| **下载记录** (History) | Remember history, re-fetch already-downloaded items, export / import JSON, clear |
| **关于** (About) | Version, author, license, supported sites |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/settings-dark.png">
    <img src="screenshots/settings-light.png" width="820" alt="Download settings: five section tabs on the left, the active section's options on the right">
  </picture><br>
  <sub>Settings · section tabs on the left, 恢复默认 / 取消 / 完成 at the top</sub>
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

To clear it: Settings → 下载记录 → 清除 (History → Clear), or delete the post's last record in the panel.

</details>

<details>
<summary>Is the video the highest quality available?</summary>

Yes. The script collects every mp4 variant from the post's `video_info` and picks the one with the highest bitrate — the best that post offers — with no re-encoding. Photos are saved at their original size the same way.

</details>

<details>
<summary>Where is the download history stored? Does it follow me to another browser?</summary>

In local browser storage (the userscript manager's area), capped at 800 entries, and never uploaded anywhere.

It does not travel between browsers, devices or manager reinstalls. To move it, use **设置 → 下载记录 → 导出记录** (History → Export records) to save a JSON file and import it on the other side.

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
| UI language | Chinese; the batch toolbar and download toasts follow X's interface language |

## Feedback

Bug reports and feature requests are welcome in [Issues](https://github.com/1710368392/x-media-suite/issues). Including your browser version, the script version and a screenshot of the failure makes it much faster to fix.

## License

[MIT](LICENSE) © 糖心月
