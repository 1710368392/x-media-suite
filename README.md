<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="assets/logo-dark.svg">
    <img src="assets/logo-light.svg" width="80" height="80" alt="X 媒体下载套件">
  </picture>
</p>

<h1 align="center">X 媒体下载套件</h1>

<p align="center">
  <strong>把推文里的每一张图、每一段视频，一次收进本地。</strong><br>
  X / Twitter 油猴脚本 · 一键存帖 · 点赞即存 · 喜欢列表批量 · 照片页原图 · 可拖拽任务面板
</p>

<p align="center">
  <a href="https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js"><img src="https://img.shields.io/badge/%E5%AE%89%E8%A3%85%E8%84%9A%E6%9C%AC-0b7a52?style=for-the-badge&logo=tampermonkey&logoColor=white" alt="安装脚本" width="160"></a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/version-1.0.0-0a66c2?style=flat-square" alt="Version 1.0.0">
  <img src="https://img.shields.io/badge/license-MIT-0a66c2?style=flat-square" alt="MIT License">
  <img src="https://img.shields.io/badge/%E7%AE%A1%E7%90%86%E5%99%A8-Tampermonkey%20%7C%20Violentmonkey-0a66c2?style=flat-square" alt="用户脚本管理器">
  <img src="https://img.shields.io/badge/%E7%AB%99%E7%82%B9-x.com%20%7C%20twitter.com-0a66c2?style=flat-square" alt="适配站点">
  <img src="https://img.shields.io/badge/%E4%B8%BB%E9%A2%98-%E8%B7%9F%E9%9A%8F%E6%98%8E%E6%9A%97-0a66c2?style=flat-square" alt="跟随明暗主题">
</p>

<p align="center">
  <a href="#功能">功能</a> ·
  <a href="#安装">安装</a> ·
  <a href="#使用">使用</a> ·
  <a href="#设置">设置</a> ·
  <a href="#常见问题">常见问题</a> ·
  <a href="#隐私">隐私</a>
</p>

一个跑在浏览器里的 X / Twitter 媒体下载器。它不依赖任何服务器——脚本在页面里直接拿到图片与视频的真实地址，交给浏览器下载，设置和下载记录只留在你自己的机器上。

<p align="center">
  <img src="assets/banner.jpg" width="280" alt="X 媒体下载套件插画">
</p>

## 功能

**下载**

- **一键存帖.** 每条推文带一个下载按钮，点一下保存该帖的全部图片与视频，不用逐张右键另存。
- **点赞即存.** 点赞的瞬间自动下载该帖媒体，适合边刷边收；取消点赞不会误触发。
- **喜欢列表批量.** 按游标翻页抓取整个喜欢列表，支持断点续抓——中断后从上次的位置继续。
- **照片页原图.** 照片页每张图带角标，图片查看器内也能直接存原图；支持勾选批量与整页自动全下。
- **原画质.** 视频取该条推文提供的最高码率 mp4，图片取原图尺寸，不做二次转码。

**批量与管理**

- **框选批量.** 右下角进入批量模式，框选或勾选任意图片后一次下载，工具栏实时显示进度并支持暂停 / 继续 / 取消。
- **任务面板.** 左下角常驻入口展开一个可拖动、可缩放的面板，按日期分组列出每个文件的状态。
- **三级重试.** 单个文件、整帖、按日三种粒度重试；失败项保留在面板里，不会悄悄消失。
- **进度可视化.** 每个进行中的文件一条进度条，完成变绿后淡出，失败变红常驻。

**设置与记录**

- **五分区设置.** 下载与速度、文件命名、批量图片、下载记录、关于。
- **改完才生效.** 所有改动先落在草稿里，点「完成」才写入；「取消」或 Esc 直接丢弃。
- **文件名模板.** `{user-name}` `{user-id}` `{status-id}` `{date-time}` `{full-text}` `{file-type}` `{file-name}` `{file-ext}` 自由组合，下方实时预览。
- **下载记录.** 成功下载过的帖子记在本地，批量时自动跳过；支持导出 / 导入 JSON 做迁移。
- **跟随明暗主题.** 读取 X 当前主题，深浅两套配色自动切换，无需手动设置。
- **三语界面.** 跟随 X 的界面语言切换中文 / English / 日本語。

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/panel-dark.png">
    <img src="screenshots/panel-light.png" width="520" alt="管理面板：按日期分组的下载任务、失败重试按钮与完成进度条">
  </picture><br>
  <sub>管理面板 · 按日分组、单文件重试、完成比例</sub>
</p>

## 安装

**1. 装一个用户脚本管理器**

| 管理器 | 适用浏览器 | 下载 |
| --- | --- | --- |
| **Tampermonkey** | Chrome / Edge / Firefox / Safari | [tampermonkey.net](https://www.tampermonkey.net/) |
| **Violentmonkey** | Chrome / Edge / Firefox | [violentmonkey.github.io](https://violentmonkey.github.io/) |

**2. 点上面的「安装脚本」按钮**，在打开的页面里点「安装」确认。

**3. 打开 [x.com](https://x.com)**，左下角出现常驻入口即安装成功，点它展开管理面板。

<details>
<summary>手动安装（复制到管理器里）</summary>

1. 点开管理器的「添加新脚本」
2. 打开 [脚本源文件](https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js)，全选复制
3. 粘贴覆盖编辑器内容，保存

</details>

> 首次安装后建议刷新一次 x.com。脚本在页面加载早期注入，未刷新时部分按钮不会出现。

## 使用

### 保存单条推文

1. 鼠标移到推文上，点下载按钮
2. 左下角面板出现任务，进度条实时推进
3. 完成后文件落在浏览器默认下载目录

### 点赞时自动保存

在任意推文页面点赞，该帖媒体自动进入下载队列。不想要这个行为时，去「设置 → 下载与速度」关掉「在所有推文页面点赞时自动下载」。

### 批量抓取喜欢列表

打开自己的喜欢列表，从面板进入批量下载。脚本会按游标翻页，把整个列表跑完；中途关掉页面也没关系，下次进来会从断点继续。只想抓最近一段时，可在「设置 → 批量图片」里限定「只下载该日期及之后」或「连续跳过 N 条后停止」。

### 照片页批量原图

进入任意用户的「照片」页，右下角切换到批量模式：框选或勾选图片，点「下载选中」；也可以直接「全部照片」把整页跑一遍。整个过程可以暂停、继续、取消。

<p align="center">
  <img src="screenshots/real-usage.jpg" width="860" alt="照片页批量下载：左侧进度栈、中间勾选角标、右下角批量工具栏">
  <br>
  <sub>照片页批量模式 · 左侧进度栈、图片角标、右下角工具栏</sub>
</p>

## 设置

改动不会即时生效：点「完成」才写入并关闭，「取消」或 Esc 丢弃全部改动。

| 分区 | 管什么 |
| --- | --- |
| **下载与速度** | 文件启动间隔（1–3600 秒，默认 3）、图片优先存为 PNG、点赞时自动下载、显示敏感内容 |
| **文件命名** | 模板输入框 + 实时示例；4 个预设（默认 / 简洁 / 作者+时间 / 仅日期）与 8 个可插入标签 |
| **批量图片** | 下载到上次位置即停止、只下载该日期及之后的帖子、连续跳过 N 条后停止 |
| **下载记录** | 记录开关、已下载项是否重新拉取、导出 / 导入 JSON、清除 |
| **关于** | 版本、作者、许可、适配站点 |

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="screenshots/settings-dark.png">
    <img src="screenshots/settings-light.png" width="820" alt="下载设置：左侧五个分区导航，右侧当前分区的选项">
  </picture><br>
  <sub>设置面板 · 左侧分区导航，顶部「恢复默认 / 取消 / 完成」</sub>
</p>

## 常见问题

<details>
<summary>点了下载没反应，或者任务一直失败？</summary>

三个常见原因，按顺序排查：

1. **地址过期.** 媒体地址带时效签名，排队太久会失效。在面板里点该行的重试图标即可重新取地址。
2. **网络不通.** 脚本需要能直连 `pbs.twimg.com` 与 `video.twimg.com`。代理规则里请放行这两个域。
3. **触发限流.** 「文件启动间隔」设得太小容易被 X 限速，调大到 3 秒以上再试。

</details>

<details>
<summary>为什么有些文件名是绿色的？</summary>

绿色表示**这帖已经在下载记录里**（该帖全部媒体都成功下载过），批量下载会跳过它，避免重复拉取。

照片页的单项记录不参与这个标记，所以照片页里不会有绿色文件名。

想取消标记：设置 → 下载记录 → 清除；或在面板里删掉该帖最后一条记录。

</details>

<details>
<summary>视频下载的是最高画质吗？</summary>

是。脚本从推文的 `video_info` 里取出所有 mp4 变体，按码率降序取第一条，也就是该帖能提供的最高画质，不做二次转码。图片同理取原图尺寸。

</details>

<details>
<summary>下载记录存在哪里？换浏览器还在吗？</summary>

存在浏览器本地（用户脚本管理器的存储区），最多保留 800 条，不会上传到任何地方。

换浏览器、换设备、重装管理器都不会带过去。需要迁移时，用「设置 → 下载记录 → 导出记录」存成 JSON，在新环境导入。

</details>

<details>
<summary>会不会把我点赞过的所有历史内容都下一遍？</summary>

不会。「点赞时自动下载」只作用于你当前点赞的那一条。

只有你主动进入喜欢列表、点了批量下载，脚本才会开始翻页抓取整个列表。

</details>

<details>
<summary>能下载私密账号或受保护推文吗？</summary>

只能下载你当前登录账号本来就能看到的内容。脚本不会绕过任何权限，也不会请求你授权之外的数据。

</details>

<details>
<summary>X 改版后按钮不见了怎么办？</summary>

X 的前端结构变动可能导致按钮定位失效。请先确认脚本是最新版，仍然不行的话，带截图提一个 [Issue](https://github.com/1710368392/x-media-suite/issues)。

</details>

## 隐私

- **没有服务器.** 脚本不连接任何自建或第三方后端，只向 X 的图片 / 视频域名取媒体。
- **数据留在本地.** 设置、下载记录、批量进度全部存在浏览器本地存储，不上传、不备份到云端。
- **没有统计.** 不含埋点、不含远程配置、不含任何形式的回传。

## 兼容性

| 项 | 说明 |
| --- | --- |
| 浏览器 | Chrome / Edge / Firefox / Safari（需支持用户脚本管理器） |
| 管理器 | Tampermonkey、Violentmonkey |
| 站点 | `x.com`、`twitter.com` 及其子域 |
| 界面语言 | 中文 / English / 日本語 |

## 反馈

遇到问题或有想要的功能，欢迎提 [Issue](https://github.com/1710368392/x-media-suite/issues)。附上浏览器版本、脚本版本和出错时的截图会快很多。

## 许可

[MIT](LICENSE) © 糖心月
