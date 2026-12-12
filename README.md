<p align="center">
  <img src="assets/banner.png" alt="X 媒体下载套件" width="360">
</p>

# X 媒体下载套件

一个用于 X / Twitter 的油猴脚本：保存推文图片和视频、批量下载喜欢列表与照片页原图，并把所有下载任务放进一个可拖拽的面板里管理。

## 功能

- 每条推文一个下载按钮，点击保存该帖全部图片 / 视频
- 点赞时自动下载；喜欢列表支持游标批量下载与断点续抓
- 照片页原图下载：单图角标、图片查看器、勾选批量、整页自动全下，支持暂停 / 继续
- 左下角下载面板：可拖动、可缩放，按日期分组，支持单文件 / 整帖 / 按日重试、取消与删除
- 设置分为「下载与速度 / 文件命名 / 批量图片 / 下载记录 / 关于」五区；改动点击「完成」才生效，「取消」丢弃
- 自动跟随 X 的明暗主题；下载记录与设置只保存在本机浏览器

## 预览

### 实机展示：照片页批量下载

![实机展示：照片页批量下载](screenshots/real-usage.jpg)

### 下载管理面板

![下载管理面板](screenshots/panel.png)

### 设置面板

![设置面板](screenshots/settings.png)

## 安装

1. 浏览器安装 [Tampermonkey](https://www.tampermonkey.net/) 或 Violentmonkey
2. 从以下地址安装脚本：

   <https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js>

3. 打开 X，点击左下角常驻入口展开管理面板；脚本菜单或设置面板里的「完成 / 取消」用于应用或丢弃改动

## 说明

- 支持 `x.com` 与 `twitter.com`
- 下载记录最多保留 800 条，仅存于本地
- MIT License
