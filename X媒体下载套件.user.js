// ==UserScript==
// @name         X 媒体下载套件
// @namespace    x-media-suite
// @version      1.2.0
// @description  X Media Suite v1.0: save post photos and videos in one click, auto-download on like, cursor-based Likes batch with resume, original-photo downloads from the viewer and profile grid, a draggable download panel grouped by day with per-file and per-day retries, and five settings sections that apply only after clicking Done. Theme-aware; all records stay local.
// @description:zh-CN  X 媒体下载套件 v1.0：一键保存推文图片与视频，支持点赞自动下载、喜欢列表游标批量与断点续抓；照片页原图下载（单图角标、查看器、勾选批量、整页自动全下）支持暂停与继续；左下角可拖拽缩放的下载面板按日分组管理任务，支持单文件/整帖/按日重试、取消、删除与下载历史同步；设置分下载与速度、文件命名、批量图片、下载记录、关于五区，改动点击「完成」才生效、「取消」即丢弃；自动跟随 X 明暗主题，所有记录仅保存在本机浏览器。
// @author       糖心月
// @homepageURL  https://github.com/1710368392/x-media-suite
// @supportURL   https://github.com/1710368392/x-media-suite/issues
// @updateURL    https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js
// @downloadURL  https://raw.githubusercontent.com/1710368392/x-media-suite/main/X%E5%AA%92%E4%BD%93%E4%B8%8B%E8%BD%BD%E5%A5%97%E4%BB%B6.user.js
// @match        https://x.com/*
// @match        https://*.x.com/*
// @match        https://twitter.com/*
// @match        https://*.twitter.com/*
// @icon         data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAEgAAABICAYAAABV7bNHAAABMUlEQVR42u3cSQ7CMBBEUV8CseD+5zRiwYKIweAei19StrH9IkWJhx5jM/OQ0/lS6hqRmQupBnS8bkmB6QR0TyhMR6AtqGmUiiDbSNMwXYCWkaZxOgF9RPrlhmpAbz8NLBrIBrPozzLOvwI9RQLoDZBlgypAD0ieHfAG82wPIIAA8gfy7pA1UPQDAAgggGoBZYMBBBBAAEWCZf8MAwQQQABlTsABBBBAvYC6T/oDBBBAWkDdwQACCCBe0lI/qwABBBATZgABBJAMUPbCoNzKKkAAAVRqQ1M2GEAAAeQL5L2RvPMEW8hOe4AAAmhUAqkE5nIkUwXI7cyqLJDVsXAFINPCAt0KB6yMx7Q0hRqQXL2gcJxvkVSAzGoIdSyg5ILzCkoJyKWWmQJQaGW86kC747sCp6qGLGVq30gAAAAASUVORK5CYII=
// @grant        GM_registerMenuCommand
// @grant        GM_unregisterMenuCommand
// @grant        GM_setValue
// @grant        GM_getValue
// @grant        GM_addValueChangeListener
// @grant        GM_download
// @grant        GM_xmlhttpRequest
// @grant        unsafeWindow
// @grant        GM_addElement
// @connect      twimg.com
// @connect      pbs.twimg.com
// @connect      video.twimg.com
// @sandbox      raw
// @run-at       document-start
// @noframes
// @license      MIT
// ==/UserScript==

(function () {
    'use strict';

    // Single source of truth for the version, used by the header and runtime messages.
    const SCRIPT_VERSION = '1.2.0';

    // === Visual kit: Lucide 1.89.0 icons (MIT), inlined for offline/CSP safety ===
    const ICONS = {
        "download": "<path d=\"M12 15V3\" /><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\" /><path d=\"m7 10 5 5 5-5\" />",
        "circle-check": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"m16 9-5.5 5.5L8 12\" />",
        "loader-circle": "<path d=\"M21 12a9 9 0 1 1-6.219-8.56\" />",
        "circle-alert": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\" /><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\" />",
        "settings": "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\" /><circle cx=\"12\" cy=\"12\" r=\"3\" />",
        "settings-2": "<path d=\"M14 17H5\" /><path d=\"M19 7h-9\" /><circle cx=\"17\" cy=\"17\" r=\"3\" /><circle cx=\"7\" cy=\"7\" r=\"3\" />",
        "rotate-ccw": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" />",
        "square": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" />",
        "layers-3": "<path d=\"M12.83 2.18a2 2 0 0 0-1.66 0L2.6 6.08a1 1 0 0 0 0 1.83l8.58 3.91a2 2 0 0 0 1.66 0l8.58-3.9a1 1 0 0 0 0-1.83z\" /><path d=\"M2 12a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 12\" /><path d=\"M2 17a1 1 0 0 0 .58.91l8.6 3.91a2 2 0 0 0 1.65 0l8.58-3.9A1 1 0 0 0 22 17\" />",
        "bookmark": "<path d=\"M17 3a2 2 0 0 1 2 2v15a1 1 0 0 1-1.496.868l-4.512-2.578a2 2 0 0 0-1.984 0l-4.512 2.578A1 1 0 0 1 5 20V5a2 2 0 0 1 2-2z\" />",
        "eye-off": "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.8 10.8 0 0 1-1.444 2.49\" /><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\" /><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\" /><path d=\"m2 2 20 20\" />",
        "image": "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\" /><circle cx=\"9\" cy=\"9\" r=\"2\" /><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\" />",
        "video": "<path d=\"m16 13 5.223 3.482a.5.5 0 0 0 .777-.416V7.87a.5.5 0 0 0-.752-.432L16 10.5\" /><rect x=\"2\" y=\"6\" width=\"14\" height=\"12\" rx=\"2\" />",
        "trash-2": "<path d=\"M10 11v6\" /><path d=\"M14 11v6\" /><path d=\"M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6\" /><path d=\"M3 6h18\" /><path d=\"M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2\" />",
        "x": "<path d=\"M18 6 6 18\" /><path d=\"m6 6 12 12\" />",
        "chevron-right": "<path d=\"m9 18 6-6-6-6\" />",
        "zap": "<path d=\"M15.914 4a1.5 1.5 0 0 0-2.474-1.561l-9 9A1.5 1.5 0 0 0 5.5 14h4.002a.5.5 0 0 1 .471.666L8.086 20a1.5 1.5 0 0 0 2.475 1.56l9-9A1.5 1.5 0 0 0 18.5 10h-3.997a.5.5 0 0 1-.472-.667z\" />",
        "file-text": "<path d=\"M6 22a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h8a2.4 2.4 0 0 1 1.704.706l3.588 3.588A2.4 2.4 0 0 1 20 8v12a2 2 0 0 1-2 2z\" /><path d=\"M14 2v5a1 1 0 0 0 1 1h5\" /><path d=\"M10 9H8\" /><path d=\"M16 13H8\" /><path d=\"M16 17H8\" />",
        "calendar-days": "<path d=\"M8 2v3\" /><path d=\"M16 2v3\" /><rect x=\"3\" y=\"3\" width=\"18\" height=\"18\" rx=\"2\" /><path d=\"M3 9h18\" /><path d=\"M8 13h.01\" /><path d=\"M12 13h.01\" /><path d=\"M16 13h.01\" /><path d=\"M8 17h.01\" /><path d=\"M12 17h.01\" /><path d=\"M16 17h.01\" />",
        "database": "<ellipse cx=\"12\" cy=\"5\" rx=\"9\" ry=\"3\" /><path d=\"M3 5v14a9 3 0 0 0 18 0V5\" /><path d=\"M3 12a9 3 0 0 0 18 0\" />",
        "palette": "<path d=\"M12 22a1 1 0 0 1 0-20 10 9 0 0 1 10 9 5 5 0 0 1-5 5h-2.25a1.75 1.75 0 0 0-1.4 2.8l.3.4a1.75 1.75 0 0 1-1.4 2.8z\" /><circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\" /><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\" />",
        "info": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M12 16v-4\" /><path d=\"M12 8h.01\" />",
        "sparkles": "<path d=\"M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z\" /><path d=\"M20 2v4\" /><path d=\"M22 4h-4\" /><circle cx=\"4\" cy=\"20\" r=\"2\" />",
        "arrow-up-right": "<path d=\"M7 7h10v10\" /><path d=\"M7 17 17 7\" />",
        "list-filter": "<path d=\"M2 5h20\" /><path d=\"M6 12h12\" /><path d=\"M9 19h6\" />",
        "folder-open": "<path d=\"m6 14 1.5-2.9A2 2 0 0 1 9.24 10H20a2 2 0 0 1 1.94 2.5l-1.54 6a2 2 0 0 1-1.95 1.5H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h3.9a2 2 0 0 1 1.69.9l.81 1.2a2 2 0 0 0 1.67.9H18a2 2 0 0 1 2 2v2\" />",
        "play": "<path d=\"M5 5a2 2 0 0 1 3.008-1.728l11.997 6.998a2 2 0 0 1 .003 3.458l-12 7A2 2 0 0 1 5 19z\" />",
        "pause": "<rect x=\"14\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" /><rect x=\"5\" y=\"3\" width=\"5\" height=\"18\" rx=\"1\" />",
        "gauge": "<path d=\"m12 14 4-4\" /><path d=\"M3.34 19a10 10 0 1 1 17.32 0\" />",
        "sliders-horizontal": "<path d=\"M10 5H3\" /><path d=\"M12 19H3\" /><path d=\"M14 3v4\" /><path d=\"M16 17v4\" /><path d=\"M21 12h-9\" /><path d=\"M21 19h-5\" /><path d=\"M21 5h-7\" /><path d=\"M8 10v4\" /><path d=\"M8 12H3\" />",
        "clipboard-list": "<rect width=\"8\" height=\"4\" x=\"8\" y=\"2\" rx=\"1\" ry=\"1\" /><path d=\"M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2\" /><path d=\"M12 11h4\" /><path d=\"M12 16h4\" /><path d=\"M8 11h.01\" /><path d=\"M8 16h.01\" />",
        "history": "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\" /><path d=\"M3 3v5h5\" /><path d=\"M12 7v5l4 2\" />",
        "wand-sparkles": "<path d=\"m21.64 3.64-1.28-1.28a1.21 1.21 0 0 0-1.72 0L2.36 18.64a1.21 1.21 0 0 0 0 1.72l1.28 1.28a1.2 1.2 0 0 0 1.72 0L21.64 5.36a1.2 1.2 0 0 0 0-1.72\" /><path d=\"m14 7 3 3\" /><path d=\"M5 6v4\" /><path d=\"M19 14v4\" /><path d=\"M10 2v2\" /><path d=\"M7 8H3\" /><path d=\"M21 16h-4\" /><path d=\"M11 3H9\" />",
        "circle-help": "<circle cx=\"12\" cy=\"12\" r=\"10\" /><path d=\"M9 9.5a3 2.5 0 0 1 6 0c0 2-2 2-3 3.5\" /><path d=\"M12 17h.01\" />",
        "check": "<path d=\"M20 6 9 17l-5-5\" />",
        "minus": "<path d=\"M5 12h14\" />",
        "plus": "<path d=\"M5 12h14\" /><path d=\"M12 5v14\" />",
    };
    // Pixel-art X mark, shared by the dock header and the settings dialog so the
    // two brand slots can never drift apart. Hand-placed 18x18 grid: a thick bar
    // from top-left to bottom-right and a thin bar crossing it, every end cut
    // flat on the box edge. Rotating the grid 180 degrees maps it onto itself,
    // so the mark stays balanced. Render at 1:1 or 2:1 to keep blocks whole.
    const BRAND_X = '<svg viewBox="0 0 18 18" shape-rendering="crispEdges" fill="currentColor" aria-hidden="true">' +
      '<rect x="0" y="0" width="5" height="1"/><rect x="15" y="0" width="3" height="1"/><rect x="1" y="1" width="5" height="1"/><rect x="14" y="1" width="3" height="1"/><rect x="2" y="2" width="5" height="1"/><rect x="13" y="2" width="3" height="1"/><rect x="3" y="3" width="5" height="2"/><rect x="12" y="3" width="3" height="1"/><rect x="11" y="4" width="3" height="2"/><rect x="4" y="5" width="5" height="1"/>' +
      '<rect x="5" y="6" width="8" height="1"/><rect x="5" y="7" width="7" height="1"/><rect x="6" y="8" width="5" height="1"/><rect x="7" y="9" width="5" height="1"/><rect x="6" y="10" width="7" height="1"/><rect x="5" y="11" width="8" height="1"/>' +
      '<rect x="4" y="12" width="3" height="2"/><rect x="9" y="12" width="5" height="1"/><rect x="10" y="13" width="5" height="2"/><rect x="3" y="14" width="3" height="1"/><rect x="2" y="15" width="3" height="1"/><rect x="11" y="15" width="5" height="1"/><rect x="1" y="16" width="3" height="1"/><rect x="12" y="16" width="5" height="1"/><rect x="0" y="17" width="3" height="1"/><rect x="13" y="17" width="5" height="1"/>' +
      '</svg>';

    // Author page opened by the About avatar. Leaving this empty degrades the
    // avatar to a plain image, so a fork can drop the link without dead markup.
    const AUTHOR_GITHUB = 'https://github.com/1710368392';

    const icon = (name, size = 18, cls = '') => '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="'+size+'" height="'+size+'" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"'+(cls ? ' class="'+cls+'"' : '')+'>'+(ICONS[name] || ICONS.download)+'</svg>';

    // Settings-dialog brand art: the whole illustration scaled to 128x128 WebP
    // (no crop) and inlined as a data URI so it travels with the script.
    const BRAND_ART = 'data:image/webp;base64,UklGRlolAABXRUJQVlA4IE4lAAAwZgCdASqAAIAAPhkIg0EhBj6ryAQAYSxAE6ZQjvT2r8tfYTrT9+/sv639dvMj0H5NvOH6M/KD5j/571I/ov/ue4N+t//I/v3Wd/bv1FfsV+03vF/8n1Pf2L/K+wH/U/8x62vqQ/u17AH7O+mv+5fwYf2z/jfuV8Cn7H/+32AP+/6gH/z1HHcr9V/HX9sfUv8V+Rft39w/aT+1/+z/WfEF/Id3fmL/df3r1B/jn2S/Cf3L9uP8V+8Xx9/ufBf8k/Wf+H6gv45/J/8R/cf3A/v/7a/QP792bep/5P/qf4b2AvYb6V/o/8F+6X+N9B//D/wH7d+5f1a/33uAfyn+g/5X+3/uV/lv/x9Lf5X/j+Lt9x/xX7U/AD/PP61/xf8d/mf/F/wfpb/kf+r/lv9R+4PtN/O/71/zf8V+8/+l///4C/yj+kf6/+8/5n/v/5b/+f+r7vv/x7o/2u9k/9g/+f+f63TcKzn6YQKB4cuiD7qgbHKLMQwIJcYJoxjZgvQlNFnQ+7okjdUunHLWnFRenvxOQCa59IFhKO/Ji2uRT1Yx+7PLgarr0hZXc6gyi+pTm8rpPUSNWYcdhLvFoiyM828Usvgebq497ihxyPkweeyHhO2ovgo0hiEXg2dXSRJlt9/iytwKVXGOHWVpuf8xaGZOAn4MUQbc5CB9V2PV8a+8nvwO0J9qYFRja9fnJgzDuU11EKfVVNfHjYbj+ZLr/AfJUN2/Ap6VciB0f611//iy2cT/+1o1RJclrbtMBmsiY1Hbz9cRbHkI1lxztlrV+lhqvCBZr46p+Hp6nfYQ6GJz7LFwnvoRZU2nOZntndnS/BOpqRJh1ONjni5pxxoeB3TaFtewZhArHjiixBJKPrXUKQcody+nR3xyQY1O7TKTJqsNZ3K18EifQySBPa+7gpd4e1xsaWGwGmcAXuIkigjHwFtIWjhv3bbFZC9FFkLnc2dqOdVUKqudQJ9NlYerdEC1mwhGCr0LfzFqCEElwcsG4ZKWBYw3qSFoSqvM18q+qZRMDQirVsDg+5+fhtoPpDNdq+ffFw5ZQx4N8ytGkCf80tBOmXrIC4xFW0ESma4QsGeAaLQpKOX0ppsgAP7//qyOKtXpwUs7lIy95WW43vbDxTxivDc5YhI9n5YaDIuzrFiiK3Hn8tFk5pfxVGbXK+x1GW108EDCmu825gujq6sSJULjBC1x1wTHsv6ZGzAaOnsXKA0oZGSiYXwbEd3Dmz9xnea2rm/QRgWTWKW179X2yy74z7+Mxp9Bxtx8WRrGwL/5up+QTR85CsXz6K/f7zz8ChGOchGE1mTVEbsqWB/lxvVk0m2X167D7zyO91GufE4F9AKd0W79HhJMhkLMPk3dao5mq/UZs6Ik0kR2ZBD1XX//7/PFk8ibcNIGgUDh6G0f+pP5G/qpMWA5b/9uihAu8SW7IYGA0fSSawZ3BC3omsfEfhqmWVPzkrlNfv48cCiVWtEYMf/b+59om7joaVqbxQux+M5oCVM/vX8K+A3GDlBQdXeMXLckqlLdE9be8vWuYmAMri224hhBMO/keHE6vv9UD/IoHPiwRJJ+nid6cFr7xalfPxPf8mkzemQ+Pb8AJBI802WtoKZxRq/j9ATuHJNwj9m59+F7vovJLwqKuEavP8dJStm9KgSSGnVsRgPryEYlsrFUFIGRybjVpB2KAm2/20Lyyhwt+8nSV46ms9gRggQlw7vnj2MPErljhN4sjx4iKzRaIjoH7Hm2zd0FDOxj9kLdmNB0ULT39CUpR9UtAGS9Eo2FnZz/Dz6mYyUJhlKGCDtIsbz1Dvas8wBT7/S47m4+GL6Z8cxtyuDSKWLGCqxCRfP9Vv/SmK4FiWTijQs1qHxRlNVpuvy5PrJysIr4VMwH9EPA3WxfUJ+v1j5JZXK29cPzsCyvPiaDFxPKe92/fIFV9FcqLoMqgjXTV+4EkWfOt/uIjPOe78z6VpUJhsELJ33DKUSdctRXoqEH0eRsd1MR6BzxxJBc4va5DcotwZG23nO8GdOyAT3QVOM0xdCSNWI54YmygV9reGb1rO94HhdX+xqwtLRmd//uvfET4/KmmKzuZFr4fr0MSnHfPexiHIJmmVzLtBom2A4momzt41Q4nHCC32yw2JJvjbcnsTfkI0rdF4ad47nk358dLHQDTREOl/RqMjNQF0tUKA7e9HMbzAaj66IROLbl+0I+bJggQZBj1EQhnSPNUSQCmcOzO7fWFmdWpGONMkUrtnIQN/GsnK4XlVJCYC4JuJBHFJjpQjPPTQ+dHBQwTa9eKRbpBfXXC+tpp8ViRVkPbUf7KCmebTpz7IerHs6wVKbdoCnwp1BX44+pL/zsipUfrcAoDIZBV/MJCrWt8KQrJOP9hLfqqjsbWmKkWjDhXXHeR2YdGbGo6grI3dbiEoF2TiISZ8bpExxIQIGaeZxA9X4UUEBpdZXxX0TjdzyJDBgjwTPXLPE1ldW6j47VmCFSvE518w5a+G/fuwAG8DLZYBs+BbORRlBZlq+LRsip3FBn/UeKU5MV9Cfva9d2QgOjCckEX3gk9ndi7sxk90bzevf8WusxMpkZQv89eejjaDPre0wIzs4WehVPFf27xQzoAI/KUNOrmfAIrTGqptj7x6TnhHYpGUj4xTHU3N3qABW4ODQ912fOF42IhukB1quWp1mfd9ngOKJYNHvSj28b57vyIa3NTI42bEJKYf5dDvVqPZr9s0YB5Y8o2Q98Yqzqj2g9088RGRi7wN7fGm1uzDDNvQrawxP4NACfyrYNXITwKs9fLwiRF9zzn3jaM8+vCn1bzJ5dNOgByOrVwvBl3d93HV6gkvXqXVGD44c51G/NDYJYRiaxhjfuKgL6WvaaBI3nCqYlH08LCghiEwhyiVbrZFI7Nfr/Lj1EHw0lYgE/DkLNyn2InXVrOY9Gr3e2gZL/ibQ2iK1dFcNkrkyQng4ueWOh2T+YfDjeYF20Ue7IsXqtLRq5ZTnwpPVbpDknfFuOPR9lwiUCUr+K/4T+c2oeUmkSim1szkiLlEw0mxN8lQPhwj3ziPmVaQ+P9PbUvV4w34a2nQD2r7M7xO20n6GM7FGtB5nh85BCSfpno4kiNVQem9xTIOhh99g1SB3pCMoqv6sRGtUSoG25FDIPHx63J7WC59WC9tTsJA3sVe+9GfyBbpBNsa996kHgT+/zdgnwySBOwJ39alXWJzTrUKJTKez+RGXp87pCyxs8eFb/1N4wfpBKXVBzvcb1A2pMI67HwP3TlS9P6vzbmueaho2YJcb2RD3Dl2KrbaHHTPnRXJK1dtWT6fBfVGQNqODWDZpTr230kXjuNFQl+amJFSjeKkyTOveJsBwDmbeRnzBoEdPo3Civ2Jc29vTpHu45c0GNqgDQFxNmMyMsh+0KxbSEGIeWKg8FAXfD9xSiEpsP6MYBcoEjq6/nSRlrpR8UmvlBnnc+3VWczCBRnKqtbhuExy9/G9FF6vO7tsY3MPdWb57CuqvdH/nR4ukjS4vD5jlXVIfuoGWjwwLgKtbxtyTNaiUQdQtpbNyRSnhq/cSFQQQpOSDEaNBSEagtdgFJEnn6TeXUHIAoEuPyW/Nb04uyoSzmf6wsmmzfJHH05f4F9GbzSq4YcZKjrXkPi/ZWtlVJ0OSef/X1R7tHC/R1ZQRhdIsO1vZTG2NN1L/EHWGQiFhwh2jbIBD1X2+8gmjW1s9kqG2HQco09bhTiAbXkVIMBtbrh7blmAuv/80HLcnh1127gALvnQRjNw+oLP4wQSra3GziefwrxfY5Kxc8QmRumlN7svYBleMvDafSI0dqnPFSbxBhZLLLOlP+Kk0x+kFBTFY8troamtmaV/Ip1GqrXfVGnCe1TXXAWoU7+o0rLRthIbiYyswP3qXOhqM7zEKFTrJ8QZq4c4uxJ//86dQXrtd2jasBUpQntpE5+Fd7bNTuRQz+K6fP+w28c+e6cMih7MXf9cq0KjN6u/cVhrldDmqs8+wFIF39fghlVdyBvEguwzNOf6mwnWqtNU3ZECnvj2wvH9xpbz41Ogs96GH76JeG97+aJ+Xh6Jp2L6mHfWOBdZLc+JKngREadao7CfwpXg+TKomiaKLjuZ0yhXWgPMAn1PmxF/lZt73O1VAoYTVH46QZiU9WnpiluX1qNcYx855Cd07re27/v9eDocqe/T7xtJwDknGzXJWFg+YYmNv95BaK9kPjwQUOmT1FEwChBnfQ5PVOUO78IVSSxoLPaHzsBFkEtwet/Hi/fqrjIf3ubh5yzX79a4dbwejkuK3cLv1XvdP7td1agW9zUJtSCrvwKtuzAAf94+5a8cRytDUN+WXZH2jtHMmvOSq+AwxqTNts/vr3SuXwBBmsYyOMh8Xve9oDsj/gZzzxo4GK92lWiKp4Nof/yh0mlpX82lZNRb5MQidnkPeDBP7nOqD2qmbGECMcTWmmx6Ue8hcPL4zFbsLzi85YIOjA2BP47twAMcXN6vUFivivw5F0XkKArEFouAWaba7cfFw0wyGLCwmbJ20guTXZGP6jP/qJD1jNzddNT/FE2gGI9aPPFrEQ5Om3xb/suhmWyj2fsgNT34jmB3OhrdUxE9fzK2sFSRwcYjBvYADeEjb8To8AUg8VD5CFevBJCnwNlIjz4d3WiDvpoBSE89rEJWiohu/EbyTjclqmb/rZI9F3ZqUzxmkgLimiWM7u0RutoGMeQ9JXY5uNJdu62lZxDT8vUa7T0w+K2Cxm1/5uzY91cHXYB0T9X4yy7kbQ8imQ4euEVwvBLvWe2Y9KB+nxA02UVYgLM/KqfaCeW22T6p5QSGfJuvCja/AaY6HDAwrIz8W0ydt5KspEFZ4CGBUcuK2TMC3ywcKGtI3fFsMwQ0qrrh+T0pmtXsQ/ToDHvxZrN1ujup9gHy1VRtRzoM86RbfG//lEj/g62NI04PDRy+/saExVQ4p1rZ6n0rixgnak5sTvsFM9z6g3pKb7374ZvtUmUQUjosoBfZTpdQV9XHmdiUdyMN/x6o81PsC+yepxXEpBY99o9ed7hNJW3vR2cJ4CyYr8OEwgDL7K0X+gPnyRIzolVtzxTXHR/CdsPcoF69zN5Go2acx6Px+Yjfx8vOCWgcgWFXkQxo9plH+2V41wvZ6Cxuy19BxSkaPH1JOYM5b/lQ7vkCkCaixorGofWmSI4zuxvYNur2qirLU/6GEWI3MxqQPJ0P/FY3R0qtY5kpZEZ07cGCACrUtdGK87DuyAbF7lwjqOIIxW/j3a42irzPQnIp3PTY5Y0u1yPcKNLOGK6070778x+RD9qz/x2Kk4OJX6fwbRGAkVj5HsRwrm/S6bk9yXpiDhFZ1REMo74Lmx/lHz/G++A3/ohFuVpjPxZTkBv/gXe+d0LmD8uXGzxyecJUszyqVDeQXiKBJAwaej1mGqfqiwZ6awuRrjnnql+UF3TepVaesilazAr0Fey5XqgMvHJnzyXn7xJPCcfwR+2/RN/IhyI/TxJCDn6gwZeISn7VAYxK/JXKFuFaUaiWx06XlWxAahFXnWr1LhFgGxB7Mi/d6WDqbeCvkeTlJa7dOkF8TXgrJpXfRHNX0pNTpW3a88Hj+fJ4fVO+3OacFdyr2XzV1fIny33Mjfw0FFllsIi0hHJ6B6/DKO3rGmgpmJjxN9Gs6IxOOxNcQ0ESx0xa1ghinzeEKQaWivCD/MYpu4ysUsF2YCIC5H7ynAIyQ2+dAIVoFnWnoTUKh2Q33Z6eUUf6XvKUNXZi45IMmibTYPWSDhDFXy+r8kA5dID1pqEAFn2hZzZprNrIdYBkLgMop7YP7gewbA/Aik0UjVc7UnZZRPs3kwoYFRDNk0Q7QnYYhokoQg8aJNpNJe0zY4YTY6q+QWEt/GHND750EQ3Ik9vyO1AuQbUlqr3JWeeGA75xo7BHNMW0APXO0TXyy6E5beIKaoErvVK+BxQoBPueDvbxnuav/DjYI5xdUJ9ZgVF5cMO/oQG/NfoEtx61zeX7riY2nbBTcIrVGE/+UeYfkt+tRHOZZuqdKbssorpupblR+PLmUWKoCEDFId5sJud7s3mEDfWpHwnHzCIiP0XXBtaZE9bZdK4BlX6eX9x4jBPPeLyE1odkqQXGFaMqwMYglDEk8bQ3g/5nc6LMmzZ4KXOWn7bmXdSmCOTj+K74M6rBuRpfx0i+sfEVD/NFgpkXeynFY2MOHfamuq9fVpBZWyY/ruhoyA+gWV4LCPkWskv+eJ/kUsMMlo4DLErFcF/4CH8lXR63iaqBMTOuLes6/Z3VwIpf1yRylwLP5+GN//c+JS/wbo8HgX5uyBdksiWD8e3/eT/y9DU5rJv1ZTKuX0I0aelWv1ZZyHrYwTT6MR0Q+tWpSxq/XBk+MqYU9gg02/O2otSPjSy6Ajf0j2OMPc7Ur7bkkfymsLMOpdsDS0CpyTTPwwUiSYZJgf+RWkGwzbnk5ddzKSwBc8OmwtEq9besu8zenRHCHwvG3q5Q1FtcmeFiNvfEXPbQWlpnCKFoNpE4WWLfBWwpCGVpuBhP7HSCZrAgsRTrv3T5yNyFnn6/pyf/QPUEQ0W8rvTSNBimiZygLruiqZ18Eyi6ivSEN+4dM+I2xyJBU0YxbmPGX67vL+XLgVWq3yJGH6JxkW6fc5WFy4/eU8d2f71A5BoHTj1swWJ47kMJmXtuglZsSF3zKG0mZhyNw16U+s/Bu6a5AkL9c15Ta50niB4mxUtR/UjEstgnT6TF1wA0JBFDykS3uSFkhR3yzTU5qBtK/yGZ64CSG046hr2wNAT5UUcW6vawrpgLe5phz2Y1pTDwLifdmae97EFyWu3TV1l/fGDR2CVI0SwIOyH4+4XmTTnjv1ycsz9wXT73uN0JpWKt9S06YIRWTQnbypiGX966NGbDWnKdhYvV67dh6aUMY2fBEtscaQX9ROcpVG8wVGLJJX7/703gJXo6QKQmjnDiXuvJ3jx2v5aL3JGERYjaOPJcqM8D9lzYAI9IjE6Hp73Rne1tApzGZ+/cHuLA6gIYFDVxcFvdcfyrqC6abQFl+EfpBWLamDpQ9J186dLOsXi+vYj902KcW142o0gx/sES1eCD5rS01nxZFsfb8R8n/xT19NF6S4k+UDQo1n75O36pZXnSws74ld1wx+HPxrXN3PcRFahjGUEVC6fvI9g+GUIM+m2s2iNjEbu0hKyyrn0E+sz9e5vsMSZWo4j0ikw5Kw+GyQpXdUkT/JX3fZdgls8E9BAdMudyM5+klSu4+L4Lf4bwUmV4ymowGHShVrKB2ufaSP9k0pSuc/aDvEUvzMtVay12F5WEkDWLL+2Uj7ow/KAU3UNwInmVSJz14cLG6xoQaIslYuhVPXm2vTfKolo7ICGo/jXRSDNVVhwMGQZanWJlNLtJy7cKlmrBgF5GiihghN3i8AvLG6ZJI70OxqhVAkKVvWm2kvqOmLWer9QE9/0OqGjwcnODqyf6bhPCjZNWASuZer997+Zpi8kmcj+SrB4w0e3gkItAxqIFx/SJIg1cS7MUOgs1PFbdgfoSwlRgAIcXEhXgQxJm+vOe7mNjBW88y0ezMSJNj/0C9ZehvE8wam+qE/xpCyx5tFmGkga+Pctz45eBHR1VsNVSC+Q7ZjAp0FN5ZvvzPfWLJX4FxBvT8ajx52Py/EB4HOyk1bYfYBrHAprYZVxxor3MlMiNhLHZQJQEldJ1HbXvhIWCnp7MCXuBrCjnTrKaxMk0V29e8Cw93ZVLBfYU43ruU3XnVSo+dZylDughsFrXIe9cZc0eB/jZVaF5H2GI9ZZ8eD4p8/TJtjMJWkiDjVnNK5r+u8dbjq6lyD3jVSi4Clr1TkXeHGd2fz/D2Z2i2f9l/QeBtaOWlpmgP7rxZTm7UcjY95zB4WFxicNNyoy6IX1IprW3UIQw/4d+S9fQb0VqMJjFrXBJNlrcF/Pv2OcCNBnt4ZTpDQXlQNiDstnCA0GDyPE8W+ZvdWXh/0XpzPfgYV7+Rt8iNyj3zTJeVLyKU6niYZ9OTNKgV/q7t2D8o1IezlT4GfYjDLS7T7q+RTL2at3IZghHASHZu8E6C+U7i/uxQh0rd2854lC13UxMhOCrn8kw/ysV/W01p4ME2Si2eiKDz24sFm7yFgXdBmcO0m+1PEEM49mphSRpbLoD9Ow7XTF/o+0GI3aGBaDSKuCsKzqX1QlOoApoA9YRBMlmOz1SkeVaZ3ip9gdrQvqHKtEyHlFm8+/XZnNU1ayQzApK2kXz0gGm3MLhg2pXZL51pcE3+4jHSFx1+vEiE6uytjUAAjE3ClBWMXc9wlkTseVcdt38bwM6oWKGERx91CsuNgjfV1vAEoYOBupwT2j1rn6sPrUx7I2nZXU+R/ybHBQ4HWOA9SPJX3PEueUWx6Ev0/GDNLc/NHuuEiqncq5PGisEv2DgBwKKvcMREgzrgNqD+UwioF9YByGDkY02dyp07DLpwctbv6qiCIsJR34s0Gf3zEIHnutFlEmffH4EyRGAFKJ/0m02DVE8Xg/lfUOAtYMtIo7W1MY0phXJMAFX3yZuSlld2k4ShsU6bXfaWb1+nWqFA+7pBnE1YsYdUID1keGl47NJ36bAkoPx/5veczGKzUwVW+qGkEhZezXmypjPWugudvi4dj+BB4f/WyPSzm/k1fI5i56Z+i03Wf6X2OZ0B/yJXQgLCJ8Km4YuX5ZwQRK3lJHi93AFkPAC0yT7syOG/lPpulA7MliaYivOgjjQnBOMZ7xl5AfjAKcJc0Phswg7bU1azi9dh0pJJhtlK/iiX2fzMtwV0el9HNEu4S4sCgcpRmr8hr5W0ZfJXhsJbuW8Tnx5tRrT8cQPED/39LaNq4NMlHf3USk6j3Ju5AHru/5S3fmQzky0L5p0TTbIH7OonZbGXLYcC4T8q0kIvNX6IGkcFxrWm36jPhSZPE84fJavPSPYHEt4iXNIIqsB7cYPphJx0A12rT/qVahx/clyNnQl72O2ROCY/mQNh9aOIAZgKt6OwYe+eVgH5cSEiP0SyzK1L6cClTcaizexe2vzy5Ajsb1gEmJEijnkpwPHfXEeebxbedb0kl+u/6+XZh2lk5zb33aJz586ITP7mag9+IIdv/JvG4+c4mXeekzMrkfXaKHw7yBcOUbxOwrOGvFRwaZ4YJVxToRozpTcQaKYgMjuLKI+IWiz3HUVCH+xVhdsSgmQonfgBbj734gQQ9Ulll0UfqSAXx4d+ubd/GN7wzpYQKi85idwaXxDhxskVQhXWDwabCueOGjBC+lmci+DGHhea+O6dNzhWfkJpRmk9mxjLDlW9QVT0i4fJ3Wjxk4vAG/VvRpRgtANYbdgpJXGLaMnQdPDZjtPgMs3nqpS657Wx/lD5lt2FpuRTiDZ1MnO2fm/8DlOWxXpejVKK7tU2WY5t/Hfy/z2azOB27BurAWA2Wd+cqgA5u33xeP2E44lnVdSbeKOA9IgpXJEMMOLwM2umIBdCi3Cd1AyLxzJ8c14WABR9kwoXrKhxjiMVpudOaPdZr/sknbTzaX0za2e5pkkRZxViDNuMXcvHNwxqeSAC0A73/BcWHino+KNPy/m49xvgroLs+IxfpsV1/5oIyxwwI+2/BOxUNe9dGraM5BVv5oY8I2Wj8F2wN16iocMywAcbAhHXh6UhqG8r3MXiHLdM2imUudkdrq84tG3/UgFKJFts956gilc6aRVPq/GFiygJc/6ftITkrLGSzCyJD2hjK8dk1wfmB0hkLsRwo/eferf/crhmXxKoS6UiiydiRp8KkMNMK/mbDXEWsbXLARuVhOGn/wrI8EUcbu9xsLIzF+Y2zPKcbyEaduYHCFSFxs0tUky8OIdgjsrfLZWtRWFCHsWV2wAq4098l73j3FG0jujE+KDzF/h/dyz+QepEim1ngT/8qFg7vN2EKgxulbzOJZZDAxPkdEA8HaZks9myedEccjVeq50Q3xFhXl4VmqCDWhYBTjijeWs1AdGXTb8kPaNYAMVpiOIiiqW+m16FcpMIfYFtM871vcTcDMG1y63Af2GgYfQcap3DUl/xReDN7O9LQ0yppchluER79VQESe4wbEwN+PqBbSECA2EhlmKGY1r7luVogESSF7N2Cx5fnj8YWh75uQc1l6O2iGtmp0TYnRigafWKum8P56vBZ+IZoz/ooRPGzDxCfFcF3FCVVyNPXDvxXB4+M+rdZJrUYX5uMmNQxPqkn9YY3zWD5OAhjK6+TpD0ZYsP6T2CxD6oe+xRyqyBevc/I7ABeTDPayijcAwiaqfIppRSs4ldTpa18G+hCDQTfUV5eAclmIeO6w9XMWEF7M39dd88hxXmbVvPHa1/g5xdce8CGNRoNAA9mPGGqAxmDy5HwEqaY0hDz3b2+f6vJ/DNPr+gO6Mr5d41Z5GlJVV0T4FeGQlZm72TxPd0+XvGr5T8cGWA7l0k6AWfLRxzntnq4UeMuS/xIfLCgoTBC0IYCxbSg3zOwJ2eaRVq2U2+uWiXFMMw/u3RTmNU6OT6lVYu33m8FP+SSksK29csVOmikzU3FhIK4TDsqepvd5KjqgZm6WaKZvM5fGCYgn/vX+ctDabC+M3kgHXhGeNfLFhF2b70mLcqCxLBwcLHWU/6aQQ+ZysJNy1/6/grZbVnMdbUlhq/bPnh3i+OPY5UtbgzP4SuCpxZ9mjPmQPAm4NOe8obBkNQIfuWt//S5LY2o18ev4Bo/9F4MCLj8TZAOK83+f2DlJUZB6iAGM0CUVh7uYAqzr13GIoi0mxuLE20bdcEnMv+zOF3SnLsYOEAH+3GvNaaJ4Joe5gfY6N/2JTApehPqP/YQWCLceBeUoCkZYxQCxg7GyWOHAZdKhgHzRtHe4ijDU7McoknJEhLoM4/6OsorGUSBuNpT9xqmwfalDEjSesdPf2bOCb2oUC1/1NsRLvSnFbuT7fV7DE358o56KZHbz6BzV04kGjLVqwAw6P8Vp3qgyMiEDyCMj7Q8//4pGsVzj7YdcX+VP4AwKEkxnYVowLNTbHqO26Lnh1z2oNJXz3PPXtfKTgLcekQHdCpr5AjbxphAqqAU7ATl9c3mG24dst8/2akg7iJOmfd63btVKVcxjo6nziuI8N/iBrObuZFZh87I/qPKLgKhPrXV2iGQBMWf2G+Eg6Vf0XAh8+lv+foS9IUty4eTlWftmRO6OsUFOKSPj0l26CrH4d31/yS3q73Jtc+knoeyB0JUoKoD3v1gT0TYJHudOjo6lNiZc9bM4T48DI2rw1fs3Upxa87aewDcCJeX/ihrQi/h89409N+YQ0fkcNztWntXfeQ7DwEEojUfBLh3vTIt4lds2VJpU7i0WRUhM9OYRESmvgy87bL1glitrWdDViy8V5OZgqy7fAcg7pSGqtYFRFcurVX5zRaXS/eAc86V/hv+Mbma029D8vheg1ezjd/MsvNW8MVcUpQfGPySeMtnrNbDajmymdFCM+zgsd+UfCtM4kydLMgRldVJAl4C3Qq+2QhEiZ/6FKGw7ICFnZaf5Yb8VCPwippWGP/LFb5ZI1YmZBdn+iWxWdrd02Zuds38mxn33fd5jvvjMPPFmWlR0y3cfvG8BFl3I04t/02FnJ/agJolJeHUDG2vppzUaysSUZGcJbXGKcOfFL+fnAwsvNjnFnjE5HlyapfWJGfx83Rw10zle8tWjzaX55YolSy3S1HUa7wG2Vmn9sLiP3ki/06pKMXnD/rggSwNszmxSikWLgcnQ/5QH/5pQ++Nd2aOCCIwQG0qo1evjwHLabd1UXFZl47yIFj6V1R2VtH15o7naVVeV6vIVPKJqfKFGLoZWl7iSq7gN3O2erMtJoqpf4GcrcrfLlRHsAMOadw4lIe1Tbe8FxJjHeEHCs80Uu/8vV79PfhxsbQ76+/4eVAIN0qiR0K5gJwJLDpfVfO6C5Q6AQylHPalMxqbILoChHLEAXy0cvveY/s67N+fwmrNYh3RZAsNt5V+uKX2e2Zxwv+Myu8gySd8/kaL4fNjyK1igv50rSDZaafPU+UStW077P/PrkotZLMGwPOfO9mn9ylLPdmj3b7R8pXf7YnBZzRGdmMmVlJmDUza/ox8HfpFTYEw09p/3W1diEmUSiNEtUwm9LMqLk452YGUeTgRTEaMp6wyXheocekqbJ3s3doByelmF0U8EL9CyO+9/2VM4f9c+TWtIYbWRykES+lJe3jUDjgrjdT2wUGuJsqo9NIttBbRK5gKKy0tH12Y79Z8EQE6T50XbIw3y5NhG2vZMLg15MROMsR+B2h2O7xvV9YmAna3f/BQfyW6eVabpHteRtUSJ49o2KahbDOcEy/O+W8KsK8UVAXmh/mqIUTgDVuLIggjE76KD8n+dpiZ8omQjYMcT51eeY3J7g+NLyMGN2dE28Fs11ikEIcIYaQlgif01/MNjcyuJr3c3ANqK+rBD30H8k7CVbBr+hu6cw7tljRpJx1YdRYGd0TREfGwQ/QLbXr4iOZIGupz8X0aw9QOQOiw5yKiII/ctpgJ6WnLXLqFjUW34P0AGnq06qAd01qgbvaiBcmRcw0XbCootri1AQwtOQoh8CS81AgCK0z2DdHsp4FzUyN+Bdjhx8GUwaz26BZb02isUr5rB/UxgxmWu3kGI9lvqYGw59iL6kJ3RWbwJLCmXj494+BDGsArjU3jeoPoRP+hC8x4177NSsW5UHeRc6iwnqNfivP2wFv05hQPDqlcJ6XLxpG4VcH/TcBfprAg/NJfd9FEwYNB3DDdlRAqukZ2TdxQlhKFZ4N+XSCFAAAA';
    // Follow the host page's appearance, live. X flips theme by changing classes,
    // attributes or a background colour, so watch all three rather than polling.
    // Pick the first opaque colour out of a computed `background-color`.
    const opaqueRGB = node => {
        const parts = getComputedStyle(node).backgroundColor.match(/[\d.]+/g);
        if (!parts || parts.length < 3) return null;
        if (parts.length > 3 && Number(parts[3]) < 0.5) return null; // transparent
        return parts.slice(0, 3).map(Number);
    };
    const luminance = rgb => (0.2126 * rgb[0] + 0.7152 * rgb[1] + 0.0722 * rgb[2]) / 255;

    const detectHostDark = () => {
        try {
            const root = document.documentElement;
            // 1) What the page actually paints. This is the only evidence that
            //    matches what the user sees, so it outranks every metadata hint.
            //    X keeps a dark <html> behind a light page in some builds, so walk
            //    body → html and take the first one that is actually opaque.
            for (const node of [document.body, root]) {
                if (!node) continue;
                const rgb = opaqueRGB(node);
                if (rgb) return luminance(rgb) < 0.5;
            }
            // 2) No opaque background anywhere — fall back to the text colour,
            //    which is inverted relative to the surface it sits on.
            const body = document.body;
            if (body) {
                const ink = getComputedStyle(body).color.match(/[\d.]+/g);
                if (ink && ink.length >= 3) {
                    const rgb = ink.slice(0, 3).map(Number);
                    return luminance(rgb) > 0.5; // light text = dark page
                }
            }
            // 3) Theme markers on <html>.
            const theme = (root.dataset.theme || '') + ' ' + (root.getAttribute('data-theme') || '');
            if (/dark/.test(theme)) return true;
            if (/light/.test(theme)) return false;
            // 4) color-scheme -- the FIRST token is the preferred scheme, so
            //    "light dark" means light. Testing the whole string for /dark/
            //    is what made a light page render a dark panel.
            const scheme = getComputedStyle(root).getPropertyValue('color-scheme').trim();
            const first = (scheme.split(/\s+/)[0] || '').toLowerCase();
            if (first === 'dark') return true;
            if (first === 'light') return false;
        } catch (error) {}
        return false;
    };
    const applyHostTheme = () => {
        const dark = detectHostDark();
        const root = document.documentElement;
        if (root.classList.contains('xmd-root-dark') === dark) return;
        root.classList.toggle('xmd-root-dark', dark);
    };
    const watchHostTheme = () => {
        applyHostTheme();
        // Class / attribute flips on <html> and <body>.
        const observer = new MutationObserver(applyHostTheme);
        [document.documentElement, document.body].forEach(node => {
            if (node) observer.observe(node, {attributes: true, attributeFilter: ['class', 'style', 'data-theme', 'color-scheme']});
        });
        // X also swaps a stylesheet; re-check when that happens and on focus.
        new MutationObserver(applyHostTheme).observe(document.head, {childList: true, subtree: true});
        window.addEventListener('focus', applyHostTheme);
        // Safety net: some builds repaint purely through CSS variables, which
        // fires no mutation we listen for. A cheap 1s poll guarantees the panel
        // can never stay stuck on the wrong surface.
        setInterval(applyHostTheme, 1000);
        [300, 1200, 3000].forEach(delay => setTimeout(applyHostTheme, delay));
    };
    const applyVisualIntensity = value => {
        const root = document.documentElement;
        root.classList.remove('xmd-visual-simple', 'xmd-visual-standard', 'xmd-visual-rich');
        root.classList.add('xmd-visual-' + (['simple', 'rich'].includes(value) ? value : 'standard'));
    };
    const confetti = () => {
        if (document.documentElement.classList.contains('xmd-visual-simple')) return;
        const host = document.createElement('div');
        host.className = 'xmd-confetti';
        const count = document.documentElement.classList.contains('xmd-visual-rich') ? 18 : 10;
        for (let i = 0; i < count; i++) {
            const bit = document.createElement('i');
            bit.style.setProperty('--i', i);
            bit.style.setProperty('--x', (Math.random() * 100 - 50).toFixed(1) + 'vw');
            bit.style.setProperty('--d', (2600 + Math.random() * 900).toFixed(0) + 'ms');
            host.appendChild(bit);
        }
        document.body.appendChild(host);
        setTimeout(() => host.remove(), 4000);
    };

    // Keep credentials in memory only. Observe in both the userscript and page worlds:
    // Safari may expose wrappers that do not intercept the page's own fetch/XHR calls.
    const likesSource = (() => {
      let template = null;
      let rejection = '';
      let bridgeReady = false;
      let injectionFailure = '';
      let inlineBlocked = false;
      document.addEventListener('securitypolicyviolation', event => {
        if (String(event.effectiveDirective).startsWith('script-src') && event.blockedURI === 'inline') inlineBlocked = true;
      });
      const viewer = () => {
        try { return decodeURIComponent(document.cookie.match(/(?:^|;\s*)twid=([^;]+)/)?.[1] || '').replace(/^u=/, ''); }
        catch { return ''; }
      };
      const capture = (rawURL, method, rawHeaders) => {
        try {
          const url = new URL(rawURL, location.href);
          if (url.origin !== location.origin || String(method).toUpperCase() !== 'GET' ||
              !/^\/i\/api\/graphql\/[^/]+\/Likes$/.test(url.pathname)) return;
          const variables = JSON.parse(url.searchParams.get('variables') || '{}');
          const owner = String(variables.userId || '');
          const account = viewer();
          if (!account) { rejection = '无法读取当前登录账号（twid），请确认 X 登录状态。'; return; }
          if (!/^\d+$/.test(owner) || owner !== account) {
            rejection = '捕获的 Likes 请求不属于当前账号，请打开自己的喜欢列表。'; return;
          }
          const headers = {};
          new Headers(rawHeaders).forEach((value, key) => {
            if (/^(authorization|x-csrf-token|x-twitter-active-user|x-twitter-auth-type|x-twitter-client-language|x-client-transaction-id)$/.test(key)) headers[key] = value;
          });
          if (!headers.authorization) { rejection = '已捕获 Likes 请求，但未能读取认证请求头。'; return; }
          template = {url: url.href, variables, headers, owner, account};
          rejection = '';
        } catch (_) { rejection = '已发现 Likes 请求，但无法解析请求参数或请求头。'; }
      };
      // Self-contained so this function can also run in the actual page realm.
      function observe(page, receive) {
        const report = (rawURL, method, rawHeaders) => {
          try {
            const url = new page.URL(rawURL, page.location.href);
            if (url.origin !== page.location.origin || String(method).toUpperCase() !== 'GET' ||
                !/^\/i\/api\/graphql\/[^/]+\/Likes$/.test(url.pathname)) return;
            const headers = {};
            new page.Headers(rawHeaders).forEach((value, key) => {
              if (/^(authorization|x-csrf-token|x-twitter-active-user|x-twitter-auth-type|x-twitter-client-language|x-client-transaction-id)$/.test(key)) headers[key] = value;
            });
            receive(url.href, method, headers);
          } catch (_) { /* Never interfere with the original network request. */ }
        };
        const wrap = fn => typeof exportFunction === 'function' ? exportFunction(fn, page) : fn;
        let installed = false;
        try {
          const originalFetch = page.fetch;
          page.fetch = wrap(function(input, init) {
            report(typeof input?.url === 'string' ? input.url : String(input),
              init?.method || input?.method || 'GET', init?.headers ?? input?.headers);
            return Reflect.apply(originalFetch, this, arguments);
          });
          installed = true;
        } catch (_) {}
        try {
          const proto = page.XMLHttpRequest.prototype;
          const open = proto.open, setHeader = proto.setRequestHeader, send = proto.send;
          const requests = new WeakMap();
          proto.open = wrap(function(method, url) {
            const result = Reflect.apply(open, this, arguments);
            requests.set(this, {method: String(method), url: String(url), headers: {}});
            return result;
          });
          proto.setRequestHeader = wrap(function(name, value) {
            const result = Reflect.apply(setHeader, this, arguments);
            const request = requests.get(this);
            if (request) {
              const key = String(name).toLowerCase();
              request.headers[key] = request.headers[key] ? request.headers[key] + ', ' + value : String(value);
            }
            return result;
          });
          proto.send = wrap(function() {
            const request = requests.get(this);
            if (request) report(request.url, request.method, request.headers);
            return Reflect.apply(send, this, arguments);
          });
          installed = true;
        } catch (_) {}
        return installed;
      }
      try { observe(typeof unsafeWindow !== 'undefined' ? unsafeWindow : window, capture); }
      catch (_) {}

      // String event details cross isolated worlds without sharing privileged functions.
      // Only same-origin Likes requests and the allowlisted headers cross this bridge.
      const channel = 'x-pro-likes-' + crypto.randomUUID();
      document.addEventListener(channel, event => {
        try {
          const data = JSON.parse(event.detail);
          if (data.type === 'ready') bridgeReady = data.installed === true;
          else if (data.type === 'request') capture(data.url, data.method, data.headers);
        } catch (_) {}
      });
      const source = `(() => {
        const key = Symbol.for(${JSON.stringify(channel)});
        if (window[key]) return;
        const emit = data => document.dispatchEvent(new CustomEvent(${JSON.stringify(channel)}, {detail: JSON.stringify(data)}));
        const installed = (${observe.toString()})(window, (url, method, headers) => emit({type: 'request', url, method, headers}));
        if (installed) window[key] = true;
        emit({type: 'ready', installed});
      })();`;
      // GM_addElement can exist but reject or fail to execute the inline script.
      // Retry via a normal script element with the page's existing CSP nonce.
      let domAttempts = 0;
      const injectDOM = () => {
        if (bridgeReady || domAttempts >= 3 || !document.documentElement) return;
        domAttempts++;
        try {
          const nonce = document.querySelector('script[nonce], link[nonce]')?.nonce;
          if (!nonce && document.readyState === 'loading') { domAttempts--; return; }
          const node = document.createElement('script');
          if (nonce) node.nonce = nonce;
          node.textContent = source;
          (document.head || document.documentElement).appendChild(node);
          node.remove();
        } catch (_) { injectionFailure = 'DOM 注入异常'; }
      };
      const inject = () => {
        try {
          if (typeof GM_addElement === 'function') {
            const result = GM_addElement('script', {textContent: source});
            Promise.resolve(result).then(node => node?.remove()).catch(() => {
              injectionFailure = 'GM_addElement 拒绝';
              injectDOM();
            });
          } else injectDOM();
        } catch (_) {
          injectionFailure = 'GM_addElement 异常';
          injectDOM();
        }
        // A resolved insertion is not proof of execution: require the ready event.
        setTimeout(injectDOM, 250);
        setTimeout(injectDOM, 1500);
      };
      // X can issue its first Likes XHR before the 250 ms fallback. Watch for
      // the parser's first nonce-bearing preload/script and inject immediately,
      // before deferred application bundles run, including on warm-cache loads.
      const nonceObserver = new MutationObserver(() => {
        if (bridgeReady) { nonceObserver.disconnect(); return; }
        if (document.querySelector('script[nonce], link[nonce]')?.nonce) injectDOM();
        if (bridgeReady) nonceObserver.disconnect();
      });
      nonceObserver.observe(document, {childList: true, subtree: true, attributes: true, attributeFilter: ['nonce']});
      injectDOM();
      document.addEventListener('DOMContentLoaded', () => {
        injectDOM();
        nonceObserver.disconnect();
      }, {once: true});
      if (document.documentElement) inject();
      else {
        const rootObserver = new MutationObserver(() => {
          if (document.documentElement) { rootObserver.disconnect(); inject(); }
        });
        rootObserver.observe(document, {childList: true});
      }
      return {
        get: () => template && viewer() === template.account ? template : null,
        viewer,
        explain: () => {
          if (template && viewer() !== template.account) return '账号已切换，请重新打开当前账号的喜欢列表。';
          if (rejection) return rejection;
          return bridgeReady
            ? '页面请求监听已安装，但尚未捕获 Likes 接口。请向下滚动喜欢列表，直到加载新内容后重试；若仍失败，需要检查 X 实际使用的接口。'
            : `未捕获 Likes 请求，页面桥接未确认启动（X 媒体下载套件 ${SCRIPT_VERSION}；${inlineBlocked ? '检测到内联脚本被 CSP 阻止' : injectionFailure || '未收到页面回执'}）。请确认脚本已更新，并检查 Tampermonkey 是否将此脚本设为页面环境（raw）运行。`;
        }
      };
    })();

    // --- AD Filter ---
    const adFilter = (function () {
        function hideAd(node) {
            if (!node || node.nodeName !== "DIV") return;
            const testId = node.getAttribute("data-testid");
            const placement = node.querySelector("div[data-testid='placementTracking'] > article");
            if (testId === "cellInnerDiv" && placement) {
                node.style.display = "none";
            }
        }

        function init() {
            const observer = new IntersectionObserver((entries, obs) => {
                entries.forEach(entry => {
                    if (entry.isIntersecting) {
                        hideAd(entry.target);
                        obs.unobserve(entry.target);
                    }
                });
            }, {
                rootMargin: "100px",
                threshold: 0.1
            });

            const initialNodes = document.querySelectorAll("div[data-testid='cellInnerDiv']");
            initialNodes.forEach(node => observer.observe(node));

            const pageObserver = new MutationObserver(mutations => {
                mutations.forEach(mutation => {
                    mutation.addedNodes.forEach(node => {
                        if (node.nodeType === Node.ELEMENT_NODE &&
                            node.getAttribute("data-testid") === "cellInnerDiv") {
                            observer.observe(node);
                        }
                    });
                });
            });

            const mainContent = document.querySelector('main') || document.body;
            pageObserver.observe(mainContent, {
                childList: true,
                subtree: true,
                attributes: false
            });

            const sidebarAd = document.querySelector(
                "[data-testid='sidebarColumn'] aside, " +
                "main > div > div > div > div > div > div > div > div > aside"
            );
            if (sidebarAd) sidebarAd.style.display = "none";
        }

        return { init };
    })();

    // --- Bookmark Remover ---
    const bookmarkRemover = (function () {
        function isBookmarkPage() {
            // Keep the legacy bookmarks routes, including bookmark folders.
            const bookmarkPath = '/i/bookmarks';
            const pathname = window.location.pathname.replace(/\/+$/, '') || '/';
            if (pathname === bookmarkPath || pathname.startsWith(`${bookmarkPath}/`)) {
                return true;
            }

            // The redesigned X interface puts Bookmarks in the History page.
            // Only enable removal while the Bookmarks tab is selected, never on Likes.
            if (pathname !== '/i/history') return false;

            return Array.from(document.querySelectorAll('[role="tab"][aria-selected="true"]'))
                .some(tab => isBookmarkHistoryTab(tab));
        }

        function isBookmarkHistoryTab(tab) {
            const label = [tab.getAttribute('aria-label'), tab.textContent]
                .filter(Boolean)
                .join(' ')
                .trim()
                .toLowerCase();

            // English and the Chinese labels used by X's History tabs.
            return label.includes('bookmark') || label.includes('书签');
        }

        function getSafeBottomOffset(tweetBottom) {
            const potentialObstacles = [
                'nav[role="navigation"]',
                'div[role="navigation"]',
                'footer',
                'div[style*="position: fixed"][style*="bottom"]'
            ].map(selector => document.querySelector(selector)).filter(Boolean);

            let minOffset = 20;
            const viewportHeight = window.innerHeight;
            for (const obstacle of potentialObstacles) {
                const rect = obstacle.getBoundingClientRect();
                if (rect.bottom > viewportHeight * 0.8) {
                    minOffset = Math.max(minOffset, rect.height + 10);
                }
            }
            return Math.max(minOffset, viewportHeight - tweetBottom + 20);
        }

        function updateButtonPosition(button) {
            if (!isBookmarkPage()) {
                button.style.display = 'none';
                return;
            }

            const tweets = document.querySelectorAll('article[data-testid="tweet"]');
            if (!tweets.length) {
                button.style.display = 'flex';
                button.style.bottom = '20px';
                button.style.left = '50%';
                button.style.transform = 'translateX(-50%)';
                return;
            }

            button.style.display = 'flex';
            const lastTweet = tweets[tweets.length - 1];
            const lastTweetRect = lastTweet.getBoundingClientRect();
            const tweetBottom = lastTweetRect.bottom + window.scrollY;

            button.style.bottom = `${getSafeBottomOffset(tweetBottom)}px`;
            button.style.left = '50%';
            button.style.transform = 'translateX(-50%)';
        }

        function delay(ms) {
            return new Promise(resolve => setTimeout(resolve, ms));
        }

        async function removeSingleBookmark(item) {
            const bookmarkButton = item.querySelector('[data-testid="bookmark"]');
            const removeButton = item.querySelector('[data-testid="removeBookmark"]');

            if (removeButton) {
                removeButton.click();
                return true;
            } else if (bookmarkButton) {
                bookmarkButton.click();
                await delay(200);
                const newRemoveButton = document.querySelector('[data-testid="removeBookmark"]');
                if (newRemoveButton) {
                    newRemoveButton.click();
                    return true;
                }
            }
            return false;
        }

        function init() {
            const button = document.createElement('button');
            button.innerHTML = icon('trash-2', 24);
            button.style.cssText = `
                position: fixed;
                z-index: 9999;
                width: 56px;
                height: 56px;
                background: var(--xmd-surface);
                color: var(--xmd-ink);
                border: 1px solid var(--xmd-line);
                border-radius: 999px;
                cursor: pointer;
                display: flex;
                align-items: center;
                justify-content: center;
                padding: 0;
                box-shadow: var(--xmd-shadow);
                transition: transform var(--xmd-dur) var(--xmd-ease), background var(--xmd-dur) var(--xmd-ease), color var(--xmd-dur) var(--xmd-ease);
            `;

            const styleSheet = document.createElement('style');
            styleSheet.textContent = `
                @keyframes xmd-pulse { 0% { transform: scale(1); } 50% { transform: scale(1.08); } 100% { transform: scale(1); } }
                @keyframes xmd-bounce { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-6px); } }
                .idle { animation: xmd-pulse 2.4s infinite ease-in-out; }
                .removing svg { animation: xmd-spin 1s linear infinite; }
                .completed { animation: xmd-bounce 420ms var(--xmd-ease); color: var(--xmd-success); }
            `;
            document.head.appendChild(styleSheet);

            let isRemoving = false;

            if (isBookmarkPage()) {
                document.body.appendChild(button);
                button.classList.add('idle');
                updateButtonPosition(button);
            }

            button.addEventListener('click', async () => {
                if (!isBookmarkPage() || isRemoving) return;
                isRemoving = true;
                button.disabled = true;
                button.classList.remove('idle', 'completed');
                button.classList.add('removing');
                button.innerHTML = icon('loader-circle', 24);

                const removeAllBookmarks = async () => {
                    window.scrollTo({
                        top: 0,
                        behavior: 'smooth'
                    });
                    await delay(500);
                    let bookmarkItems = Array.from(document.querySelectorAll('article[data-testid="tweet"]'));
                    if (!bookmarkItems.length || !isBookmarkPage()) return 0;

                    let removedCount = 0;
                    for (const item of bookmarkItems) {
                        item.scrollIntoView({ behavior: 'smooth', block: 'center' });
                        await delay(300);

                        if (await removeSingleBookmark(item)) {
                            removedCount++;
                            await delay(300);
                        }
                    }
                    return removedCount;
                };

                let removed = await removeAllBookmarks();
                while (isBookmarkPage() && removed > 0) {
                    await delay(500);
                    removed = await removeAllBookmarks();
                }

                if (isBookmarkPage()) {
                    button.classList.remove('removing');
                    button.classList.add('completed');
                    button.innerHTML = icon('circle-check', 24);
                    button.disabled = false;
                    isRemoving = false;
                    setTimeout(() => {
                        if (isBookmarkPage()) {
                            button.classList.remove('completed');
                            button.classList.add('idle');
                            button.innerHTML = icon('trash-2', 24);
                        }
                    }, 3000);
                } else {
                    button.classList.remove('removing', 'completed');
                    button.innerHTML = icon('trash-2', 24);
                    button.disabled = false;
                    isRemoving = false;
                }
                updateButtonPosition(button);
            });

            button.addEventListener('mouseover', () => {
                if (!isRemoving) { button.style.background = 'var(--xmd-accent-soft)'; button.style.color = 'var(--xmd-accent)'; }
            });

            button.addEventListener('mouseout', () => {
                if (!isRemoving) { button.style.background = 'var(--xmd-surface)'; button.style.color = 'var(--xmd-ink)'; }
            });

            const observer = new MutationObserver(() => {
                if (isBookmarkPage() && !document.body.contains(button)) {
                    document.body.appendChild(button);
                    button.classList.add('idle');
                    updateButtonPosition(button);
                } else if (!isBookmarkPage() && document.body.contains(button)) {
                    button.remove();
                } else if (isBookmarkPage()) {
                    updateButtonPosition(button);
                }
            });

            observer.observe(document.documentElement, {
                childList: true,
                subtree: true,
                attributes: true,
                attributeFilter: ['aria-selected', 'data-testid']
            });

            window.addEventListener('resize', () => {
                if (isBookmarkPage() && document.body.contains(button)) updateButtonPosition(button);
            });

            window.addEventListener('scroll', () => {
                if (isBookmarkPage() && document.body.contains(button)) updateButtonPosition(button);
            });

            window.addEventListener('popstate', () => {
                if (!isBookmarkPage() && isRemoving) {
                    isRemoving = false;
                    button.classList.remove('removing', 'completed');
                    button.disabled = false;
                    button.innerHTML = icon('trash-2', 24);
                }
                if (isBookmarkPage()) updateButtonPosition(button);
            });
        }

        return { init };
    })();

    // --- Original Image Helper (merged from "X/Twitter 推特原图下载" v2.2) ---
    // Page-level original-image downloads for the photo lightbox and the profile
    // media grid. The tweet action bar itself keeps a single download button.
    // Shared registry for blob-based photo downloads (fetchImage path), which do
    // not go through downloader/GM_download and previously had no progress bar.
    const photoTasks = (function () {
      const tasks = new Map();
      const listeners = new Set();
      let uid = 0;
      // Coalesce parallel completions into one notification. Without this, a
      // concurrent batch emits once per file start AND finish, and each emit
      // rebuilds the whole record panel — the same main-thread stall that
      // throttled video downloads.
      let emitTimer = null;
      const emit = () => {
        if (emitTimer) return;
        emitTimer = setTimeout(() => {
          emitTimer = null;
          listeners.forEach(fn => { try { fn(); } catch (_) {} });
        }, 100);
      };
      return {
        start: function (name, type, control, meta) {
          const id = 'photo-' + (++uid);
          const m = meta || {};
          tasks.set(id, {
            id, name: String(name || 'photo'), type: type || 'image', state: 'running',
            error: '', index: m.index || 0, total: m.total || 0,
            postId: m.postId || '', author: m.author || '', tweetUrl: m.tweetUrl || '',
            url: m.url || '', native: m.native || '', size: Number(m.size) || 0, bytes: 0,
            createdAt: Date.now(), updatedAt: Date.now(),
            control: control || {}
          });
          emit();
          return id;
        },
        patch: function (id, state, extra) {
          const task = tasks.get(id);
          if (!task) return;
          if (state) task.state = state;
          if (extra) Object.assign(task, extra);
          task.updatedAt = Date.now();
          if (state && ['done', 'failed', 'cancelled'].includes(state)) {
            try {
              mediaDownloader.records.remember({
                name: task.name, url: task.url || '', postId: task.postId || '',
                author: task.author || '', index: task.index || 0, total: task.total || 0,
                type: task.type || 'image', tweetUrl: task.tweetUrl || '',
                state, error: task.error || '', size: task.size || task.bytes || 0,
                source: 'photo', native: task.native || '',
                createdAt: task.createdAt, updatedAt: task.updatedAt
              });
            } catch (_) {}
          }
          emit();
        },
        isPaused: function (id) { return !!tasks.get(id)?.paused; },
        pause: function (id) {
          const task = tasks.get(id);
          if (!task || ['done', 'failed', 'cancelled'].includes(task.state)) return false;
          task.paused = true;
          task.state = 'cancelled';
          try { task.control.onPause?.(); } catch (_) {}
          emit();
          return true;
        },
        resume: function (id) {
          const task = tasks.get(id);
          if (!task || !task.paused) return false;
          task.paused = false;
          task.state = 'running';
          emit();
          try { task.control.onResume?.(); } catch (_) {}
          return true;
        },
        dismiss: function (id) {
          const task = tasks.get(id);
          if (task) { try { task.control.onAbort?.(); } catch (_) {} }
          tasks.delete(id);
          emit();
        },
        retryFailed: function () {
          const ids = Array.from(tasks.values())
            .filter(t => t.state === 'failed' || t.state === 'cancelled')
            .map(t => t.id);
          ids.forEach(id => this.resume(id));
          return ids.length;
        },
        clearCompleted: function () {
          let count = 0;
          for (const [id, t] of tasks) {
            if (['done', 'cancelled'].includes(t.state)) { tasks.delete(id); count++; }
          }
          if (count) emit();
          return count;
        },
        snapshot: function () {
          return Array.from(tasks.values()).map(t => ({
            id: t.id, name: t.name, type: t.type, state: t.state, error: t.error,
            index: t.index, total: t.total, postId: t.postId, author: t.author,
            tweetUrl: t.tweetUrl, url: t.url, size: t.size || t.bytes || 0,
            createdAt: t.createdAt, updatedAt: t.updatedAt
          }));
        },
        subscribe: function (fn) { listeners.add(fn); return () => listeners.delete(fn); }
      };
    })();

    const pngDownloader = (function () {
        const STYLE = {DATE_ONLY: 1, DATE_HMS: 2};
        const STORE_KEY = 'png_naming_style';
        const ICON = icon('download', 16);
        // Styling for these controls lives in TMD.css (token-based, theme-aware).
    // Keeping a second hardcoded copy here caused a light-mode flash before the
    // token styles were injected and forced duplicate maintenance.
        let namingStyle = Number(GM_getValue(STORE_KEY, STYLE.DATE_ONLY)) || STYLE.DATE_ONLY;
        let menuIDs = [];

        function registerMenu() {
            for (const id of menuIDs) { try { GM_unregisterMenuCommand(id); } catch (error) {} }
            menuIDs = [];
            const choose = value => {
                namingStyle = value;
                GM_setValue(STORE_KEY, value);
                registerMenu();
            };
            menuIDs.push(GM_registerMenuCommand(
                (namingStyle === STYLE.DATE_ONLY ? '✅ ' : '❌ ') + '查看器原图命名：年月日',
                () => choose(STYLE.DATE_ONLY)));
            menuIDs.push(GM_registerMenuCommand(
                (namingStyle === STYLE.DATE_HMS ? '✅ ' : '❌ ') + '查看器原图命名：年月日-时分秒',
                () => choose(STYLE.DATE_HMS)));
        }

        function formatDate(date) {
            const year = date.getFullYear();
            const month = String(date.getMonth() + 1).padStart(2, '0');
            const day = String(date.getDate()).padStart(2, '0');
            let stamp = `${year}${month}${day}`;
            if (namingStyle === STYLE.DATE_HMS) {
                stamp += `-${String(date.getHours()).padStart(2, '0')}${String(date.getMinutes()).padStart(2, '0')}${String(date.getSeconds()).padStart(2, '0')}`;
            }
            return stamp;
        }

        function sanitize(name) {
            return String(name || 'unknown')
                .replace(/[\\/:*?"<>|]/g, '_')
                .replace(/^[.\s]+|[.\s]+$/g, '') || 'unknown';
        }

        const IMAGE_FETCH_TIMEOUT = 30000; // per-attempt watchdog; abort unsticks paused downloads
        async function fetchImage(base, native, signal) {
            const format = /^(jpg|jpeg|png|webp|gif)$/.test(native || '') ? native : 'jpg';
            // Follow the shared "prefer PNG" setting; X answers 404 for format
            // values it cannot serve, so keep the native rendition as fallback.
            const attempts = [
                ...(GM_getValue('prefer_png', false) ? [{url: base + '?format=png&name=orig', ext: 'png'}] : []),
                {url: base + '?format=' + format + '&name=orig', ext: format},
                {url: base + '?name=orig', ext: format},
                {url: base + '?name=large', ext: format}
            ];
            const seen = new Set();
            let lastError = null;
            for (const attempt of attempts) {
                if (seen.has(attempt.url)) continue;
                seen.add(attempt.url);
                const controller = typeof AbortController === 'function' ? new AbortController() : null;
                const onExternalAbort = () => { try { controller?.abort(); } catch (_) {} };
                if (signal?.aborted) throw new Error('DOWNLOAD_ABORTED');
                signal?.addEventListener('abort', onExternalAbort, {once: true});
                const timer = controller ? setTimeout(() => controller.abort(), IMAGE_FETCH_TIMEOUT) : null;
                try {
                    const response = await fetch(attempt.url, controller ? {signal: controller.signal} : undefined);
                    if (!response.ok) { lastError = new Error('HTTP_' + response.status); continue; }
                    const blob = await response.blob();
                    if (!blob.size) { lastError = new Error('EMPTY_RESPONSE'); continue; }
                    return {blob, ext: attempt.ext, size: blob.size};
                } catch (error) {
                    lastError = signal?.aborted ? new Error('DOWNLOAD_ABORTED')
                      : (error?.name === 'AbortError' ? new Error('DOWNLOAD_TIMEOUT') : error);
                } finally {
                    if (timer) clearTimeout(timer);
                    signal?.removeEventListener('abort', onExternalAbort);
                }
            }
            throw lastError || new Error('DOWNLOAD_FAILED');
        }

        function saveBlob(blob, filename) {
            if (!blob || !blob.size) throw new Error('EMPTY_RESPONSE');
            const href = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = href;
            link.download = filename;
            link.rel = 'noopener';
            link.style.display = 'none';
            (document.body || document.documentElement).appendChild(link);
            link.click();
            link.remove();
            setTimeout(() => URL.revokeObjectURL(href), 60000);
        }

        // Bounded-parallel photo downloads. The video downloader already runs 5
        // threads; photo batches used to await each file with an 80ms gap. The
        // limit is read from storage at batch start so the next run picks up a
        // settings change without a reload. Pause is honoured at batch boundaries
        // (in-flight files finish); cancel aborts via the shared signal.
        async function runPhotoPool(items, opts) {
            const raw = Number.parseInt(GM_getValue('photo_concurrency', 4), 10);
            const limit = Math.max(1, Math.min(10, Number.isFinite(raw) ? raw : 4));
            const total = items.length;
            let next = 0;
            const worker = async () => {
                for (;;) {
                    if (opts.stopped() || opts.paused()) return;
                    const i = next++;
                    if (i >= total) return;
                    await opts.task(items[i], i);
                    if (!opts.stopped() && !opts.paused()) {
                        await new Promise(resolve => setTimeout(resolve, 80));
                    }
                }
            };
            await Promise.all(Array.from({length: Math.min(limit, total)}, worker));
            return next;
        }

        const LIGHTBOX_BTN_ID = 'xmd-lightbox-btn';
        const GRID_BTN_ID = 'xmd-grid-btn';
        const GRID_PILL_ID = 'xmd-grid-pill';

        function lightboxInfo() {
            const match = location.pathname.match(/^\/[^/]+\/status\/(\d+)\/photo\/(\d+)/);
            return match ? {id: match[1], index: Number(match[2]) || 1} : null;
        }

        function isMediaGridPage() {
            return /^\/[^/]+\/media\/?$/.test(location.pathname);
        }

        function largestPhoto() {
            let best = '', area = 0;
            for (const image of document.querySelectorAll('img[src*="pbs.twimg.com/media"]')) {
                const rect = image.getBoundingClientRect();
                const size = rect.width * rect.height;
                if (rect.width >= 200 && size > area) { area = size; best = image.currentSrc || image.src; }
            }
            return best;
        }

        function ensureFloating(id, label, handler) {
            let button = document.getElementById(id);
            if (button) return button;
            button = document.createElement('button');
            button.id = id;
            button.type = 'button';
            button.className = 'xmd-float';
            button.innerHTML = ICON + `<span>${label}</span>`;
            button.addEventListener('click', event => {
                event.preventDefault();
                event.stopPropagation();
                handler(button);
            });
            document.body.appendChild(button);
            return button;
        }

        // Photo lightbox (/user/status/<id>/photo/<n>): X renders the viewer in a
        // portal outside any article, so the tweet-level button never appears.
        async function runLightbox(button) {
            if (button.disabled) return;
            const info = lightboxInfo();
            if (!info) return;
            button.disabled = true;
            const label = button.querySelector('span');
            const original = '下载原图';
            label.textContent = '准备中…';
            try {
                let base = '', native = 'jpg', stem = '';
                try {
                    const json = await mediaDownloader.fetchJson(info.id);
                    const tweet = json.legacy || {};
                    const result = json.core?.user_results?.result || {};
                    const user = {...(result.legacy || {}), ...(result.core || {})};
                    const media = tweet.extended_entities?.media || [];
                    const item = media[info.index - 1] || media[0];
                    if (item && item.type === 'photo') {
                        const source = new URL(item.media_url_https);
                        base = source.origin + source.pathname;
                        native = (source.pathname.split('.').pop() || 'jpg').toLowerCase();
                        const stamp = formatDate(new Date(tweet.created_at || Date.now()));
                        stem = `${sanitize(user.name || user.screen_name || 'unknown')}-${stamp}${media.length > 1 ? '-' + info.index : ''}`;
                    }
                } catch (error) {
                    console.warn('[X 媒体下载套件] 读取推文信息失败，改用当前图片', error);
                }
                if (!base) {
                    const image = largestPhoto();
                    if (!image) throw new Error('IMAGE_NOT_FOUND');
                    const source = new URL(image, location.href);
                    base = source.origin + source.pathname;
                    native = (source.searchParams.get('format') || source.pathname.split('.').pop() || 'jpg').toLowerCase();
                    stem = `twitter-${info.id}-${info.index}`;
                }
                label.textContent = '下载中…';
                const pathUser = (location.pathname.match(/^\/([^/]+)\/status\//) || [])[1] || '';
                const taskId = photoTasks.start(stem || '原图', 'image', null, {
                    postId: info.id, author: pathUser, index: info.index, total: 1,
                    url: base, native,
                    tweetUrl: pathUser ? 'https://' + location.hostname + '/' + encodeURIComponent(pathUser) + '/status/' + info.id : ''
                });
                try {
                    const {blob, ext, size} = await fetchImage(base, native);
                    saveBlob(blob, `${stem}.${ext}`);
                    photoTasks.patch(taskId, 'done', {size});
                    label.textContent = '已保存 ✓';
                } catch (error) {
                    photoTasks.patch(taskId, 'failed', {error: error.message || 'DOWNLOAD_FAILED'});
                    throw error;
                }
            } catch (error) {
                console.warn('[X 媒体下载套件] 原图下载失败', error);
                label.textContent = '下载失败';
            } finally {
                button.disabled = false;
                setTimeout(() => { label.textContent = original; }, 1600);
            }
        }

        // Profile photos tab (/user/media): the grid cells are plain links, not
        // tweet articles, so offer one batch action for everything on screen.
        function collectGridItems(map) {
            for (const link of document.querySelectorAll('main a[href*="/photo/"]')) {
                if (link.closest('article')) continue;
                const match = link.getAttribute('href').match(/^\/([^/]+)\/status\/(\d+)\/photo\/(\d+)/);
                if (!match) continue;
                const source = gridSource(link);
                if (!source || map.has(source.base)) continue;
                map.set(source.base, {
                    base: source.base,
                    native: source.native,
                    name: `${sanitize(match[1])}-${match[2]}-${match[3]}`,
                    postId: match[2], author: match[1], index: Number(match[3]) || 1,
                    tweetUrl: 'https://' + location.hostname + '/' + encodeURIComponent(match[1]) + '/status/' + match[2]
                });
            }
            return map;
        }

        function gridSource(link) {
            const image = link.querySelector('img[src*="pbs.twimg.com/media"]');
            let source = image ? new URL(String(image.currentSrc || image.src), location.href) : null;
            if (!source) {
                const background = getComputedStyle(link).backgroundImage || '';
                const found = background.match(/https:\/\/pbs\.twimg\.com\/media\/[^"')]+/);
                if (found) source = new URL(found[0]);
            }
            if (!source) return null;
            const base = source.origin + source.pathname;
            if (!/^https:\/\/pbs\.twimg\.com\/media\//.test(base)) return null;
            const native = (source.searchParams.get('format') || source.pathname.split('.').pop() || 'jpg').toLowerCase();
            return {base, native};
        }

        async function downloadGridItem(badge, link, match) {
            if (badge.disabled) return;
            const source = gridSource(link);
            if (!source) return;
            badge.disabled = true;
            const taskId = photoTasks.start(`${match[2]}-${match[3]}`, 'image', null, {
                postId: match[2], author: match[1], index: Number(match[3]) || 1, total: 1,
                url: source.base, native: source.native,
                tweetUrl: 'https://' + location.hostname + '/' + encodeURIComponent(match[1]) + '/status/' + match[2]
            });
            try {
                const {blob, ext, size} = await fetchImage(source.base, source.native);
                saveBlob(blob, `${sanitize(match[1])}-${match[2]}-${match[3]}.${ext}`);
                gridDownloaded.add(source.base);
                photoTasks.patch(taskId, 'done', {size});
                badge.dataset.state = 'done';
                badge.innerHTML = '<span>✓</span>';
                badge.title = '已保存';
            } catch (error) {
                photoTasks.patch(taskId, 'failed', {error: error.message || 'DOWNLOAD_FAILED'});
                badge.dataset.state = 'failed';
                badge.innerHTML = '<span>✕</span>';
                badge.title = '下载失败';
                console.warn('[X 媒体下载套件] 原图下载失败', source.base, error);
                mediaDownloader.toast('下载失败：' + (error.message || '未知错误'), 'error');
            } finally {
                badge.disabled = false;
                setTimeout(() => {
                    if (!badge.isConnected) return;
                    badge.dataset.state = '';
                    badge.innerHTML = ICON;
                    badge.title = '下载这张原图';
                }, 1600);
            }
        }

        // One badge per grid cell, pinned to the bottom-right corner of the photo.
        function addGridBadges() {
            if (!isMediaGridPage()) return;
            for (const link of document.querySelectorAll('main a[href*="/photo/"]')) {
                if (link.closest('article')) continue; // tweet media already has its own button
                if (link.dataset.xmdBadge) continue;
                const match = link.getAttribute('href').match(/^\/([^/]+)\/status\/(\d+)\/photo\/(\d+)/);
                if (!match || !gridSource(link)) continue;
                link.dataset.xmdBadge = '1';
                if (getComputedStyle(link).position === 'static') link.style.position = 'relative';
                const badge = document.createElement('button');
                badge.type = 'button';
                badge.className = 'xmd-grid-badge';
                badge.title = '下载这张原图';
                badge.setAttribute('aria-label', '下载这张原图');
                badge.innerHTML = ICON;
                badge.addEventListener('pointerdown', event => event.stopPropagation());
                badge.addEventListener('click', event => {
                    event.preventDefault();
                    event.stopPropagation();
                    downloadGridItem(badge, link, match);
                });
                link.appendChild(badge);
            }
        }

        const gridDownloaded = new Set();
        // One-time cleanup: the URL-persistence key was removed in v4.6.5.
        // Delete any legacy value left in storage by earlier versions.
        try { GM_setValue('grid_downloaded_urls', null); } catch (_) {}
        let gridRun = null;

        // --- Photo-grid batch selection mode (v3.7) ---
        const batch = {active: false, picked: new Set(), marquee: null, origin: null};

        function gridLinks() {
          return Array.from(document.querySelectorAll('main a[href*="/photo/"]'))
            .filter(link => !link.closest('article') && gridSource(link));
        }

        function setChecked(link, checked) {
          const box = link.querySelector('.xmd-pick');
          if (!box) return;
          box.checked = checked;
          link.classList.toggle('xmd-picked', checked);
          const key = gridSource(link)?.base;
          if (!key) return;
          if (checked) batch.picked.add(key);
          else batch.picked.delete(key);
          updateBatchToolbar();
        }

        function updateBatchToolbar() {
          const bar = document.getElementById('xmd-batch-bar');
          if (!bar) return;
          const count = bar.querySelector('.xmd-batch-count');
          // During a page run the readout shows progress instead of the selection.
          if (count && !gridRun) count.textContent = '已选 ' + batch.picked.size;
          const toggle = bar.querySelector('.xmd-batch-toggleall');
          if (toggle) {
            const links = gridLinks();
            const allChecked = links.length > 0 && links.every(l => l.querySelector('.xmd-pick')?.checked);
            toggle.textContent = allChecked ? '取消全选' : '全选';
          }
        }

        function addPickBoxes() {
          for (const link of gridLinks()) {
            if (link.querySelector('.xmd-pick')) continue;
            if (getComputedStyle(link).position === 'static') link.style.position = 'relative';
            const label = document.createElement('label');
            label.className = 'xmd-pick-label';
            label.title = '勾选此图';
            const box = document.createElement('input');
            box.type = 'checkbox';
            box.className = 'xmd-pick';
            // Restore the saved selection when re-entering the grid (e.g. after
            // viewing a photo), keyed by image base so it survives DOM rebuilds.
            const key = gridSource(link)?.base;
            const checked = !!(key && batch.picked.has(key));
            box.checked = checked;
            link.classList.toggle('xmd-picked', checked);
            box.addEventListener('change', () => setChecked(link, box.checked));
            box.addEventListener('click', event => event.stopPropagation());
            label.appendChild(box);
            link.appendChild(label);
          }
        }

        function clearPickBoxes() {
          for (const link of document.querySelectorAll('.xmd-pick-label')) link.remove();
          for (const link of document.querySelectorAll('.xmd-picked')) link.classList.remove('xmd-picked');
        }

        function exitBatch() {
          // Stop any in-flight selected download at the next file boundary, but
          // keep already-saved files; leaving the page never silently restarts it.
          if (pickRun) { pickRun.stopping = true; try { pickRun.abort?.abort(); } catch (_) {} }
          if (gridRun) {
            gridRun.stop = true;
            try { gridRun.abort?.abort(); } catch (_) {}
            wakeRun(gridRun);
          }
          batch.active = false;
          batch.picked.clear();
          removeMarquee();
          clearPickBoxes();
          collapseBatchBar();
          document.removeEventListener('mousedown', onMarqueeStart, true);
          syncFloating();
        }

        function removeMarquee() {
          if (batch.marquee) { batch.marquee.remove(); batch.marquee = null; }
          batch.origin = null;
        }

        function onMarqueeStart(event) {
          if (!batch.active || event.button !== 0) return;
          if (event.target.closest('.xmd-batch-bar, .xmd-pick-label, button, a')) return;
          const startX = event.clientX, startY = event.clientY;
          batch.origin = {x: startX, y: startY};
          const box = document.createElement('div');
          box.className = 'xmd-marquee';
          box.style.left = startX + 'px';
          box.style.top = startY + 'px';
          document.body.appendChild(box);
          batch.marquee = box;
          event.preventDefault();

          const move = e => {
            if (!batch.marquee) return;
            const left = Math.min(startX, e.clientX), top = Math.min(startY, e.clientY);
            const width = Math.abs(e.clientX - startX), height = Math.abs(e.clientY - startY);
            Object.assign(batch.marquee.style, {
              left: left + 'px', top: top + 'px', width: width + 'px', height: height + 'px'
            });
          };
          const up = e => {
            document.removeEventListener('mousemove', move, true);
            document.removeEventListener('mouseup', up, true);
            if (!batch.marquee) return;
            const rect = {
              left: Math.min(startX, e.clientX), top: Math.min(startY, e.clientY),
              right: Math.max(startX, e.clientX), bottom: Math.max(startY, e.clientY)
            };
            removeMarquee();
            if (rect.right - rect.left < 4 || rect.bottom - rect.top < 4) return;
            const hits = gridLinks().filter(link => {
              const r = link.getBoundingClientRect();
              return r.right > rect.left && r.left < rect.right && r.bottom > rect.top && r.top < rect.bottom;
            });
            // If everything in the marquee is already selected, deselect; else select all.
            const allChecked = hits.length > 0 && hits.every(link => link.querySelector('.xmd-pick')?.checked);
            hits.forEach(link => setChecked(link, !allChecked));
          };
          document.addEventListener('mousemove', move, true);
          document.addEventListener('mouseup', up, true);
        }

        let pickRun = null; // {items, index, done, failed, paused, stopping}

        function collectPickedItems() {
          return gridLinks()
            .filter(link => link.querySelector('.xmd-pick')?.checked)
            .map(link => {
              const source = gridSource(link);
              const href = link.getAttribute('href').match(/^\/([^/]+)\/status\/(\d+)\/photo\/(\d+)/);
              return {
                base: source.base, native: source.native,
                name: href ? `${sanitize(href[1])}-${href[2]}-${href[3]}` : 'photo-' + Date.now(),
                postId: href ? href[2] : '', author: href ? href[1] : '',
                index: href ? Number(href[3]) || 1 : 1,
                tweetUrl: href ? 'https://' + location.hostname + '/' + encodeURIComponent(href[1]) + '/status/' + href[2] : ''
              };
            });
        }

        function updatePickButton() {
          const bar = document.getElementById('xmd-batch-bar');
          if (!bar) return;
          const button = bar.querySelector('.xmd-batch-download');
          if (!button) return;
          // Icon-only button: reflect the state through the glyph + tooltip.
          let glyph = 'download', label = '下载选中';
          if (pickRun && pickRun.paused) {
            glyph = 'play';
            label = `继续 (${pickRun.index}/${pickRun.items.length})`;
          } else if (pickRun) {
            glyph = 'pause';
            label = `暂停 (${pickRun.index}/${pickRun.items.length})`;
          }
          button.innerHTML = icon(glyph, 15);
          button.title = label;
          button.setAttribute('aria-label', label);
        }

        async function runPickedLoop() {
          if (!pickRun || pickRun.running) return;
          pickRun.running = true;
          if (pickRun.paused) {
            pickRun.paused = false;
            mediaDownloader.toast(`继续下载 ${pickRun.items.length - pickRun.index} 张`, 'success');
          }
          updatePickButton();
          const run = pickRun;
          while (run.index < run.items.length && !run.stopping) {
            if (run.paused) break;
            // One parallel batch; pause is checked at each batch boundary, so
            // in-flight files finish and are counted exactly once on resume.
            const batch = run.items.slice(run.index);
            const claimed = await runPhotoPool(batch, {
              stopped: () => run.stopping,
              paused: () => run.paused,
              task: async item => {
                const taskId = photoTasks.start(item.name, 'image', null, {
                  postId: item.postId, author: item.author, index: item.index || 1, total: 1,
                  url: item.base, native: item.native, tweetUrl: item.tweetUrl
                });
                run.ids.push(taskId);
                try {
                  const {blob, ext, size} = await fetchImage(item.base, item.native, run.abort?.signal);
                  saveBlob(blob, `${item.name}.${ext}`);
                  gridDownloaded.add(item.base);
                  photoTasks.patch(taskId, 'done', {size});
                  run.done++;
                } catch (error) {
                  const cancelled = run.stopping || error?.name === 'AbortError' || /ABORTED/i.test(error?.message || '');
                  photoTasks.patch(taskId, cancelled ? 'cancelled' : 'failed',
                    {error: cancelled ? '已取消' : (error.message || 'DOWNLOAD_FAILED')});
                  if (!cancelled) run.failed++;
                  if (!cancelled) console.warn('[X 媒体下载套件] 勾选下载失败', item.base, error);
                }
              }
            });
            run.index += claimed;
            if (run.stopping) break;
            updatePickButton();
          }
          run.running = false;
          if (run.stopping) {
            // Mark whatever is still pending as failed so no row hangs forever.
            run.ids.forEach(id => {
              const row = photoTasks.snapshot().find(r => r.id === id);
              if (row && !['done', 'failed', 'cancelled'].includes(row.state)) {
                photoTasks.patch(id, 'failed', {error: '已停止'});
              }
            });
            pickRun = null;
            updatePickButton();
            return;
          }
          if (run.paused) {
            mediaDownloader.toast(`已暂停，已完成 ${run.index}/${run.items.length} 张，可点「继续」`);
            updatePickButton();
            return;
          }
          mediaDownloader.toast(run.failed
            ? `勾选下载完成 ${run.done} 张，失败 ${run.failed} 张`
            : `勾选下载完成 ${run.done} 张`, run.failed ? 'error' : 'success');
          pickRun = null;
          updatePickButton();
        }

        function downloadPicked() {
          // Dispatcher: start / pause / resume depending on current state.
          if (pickRun && pickRun.paused) {
            // Resume: if a fetch is still in flight, just clear the pause flag so
            // the loop continues at the next boundary; otherwise restart it.
            pickRun.paused = false;
            if (!pickRun.running) runPickedLoop();
            else updatePickButton();
            return;
          }
          if (pickRun && pickRun.running) {
            pickRun.paused = true; // pauses at the next file boundary
            updatePickButton();
            return;
          }
          const items = collectPickedItems();
          if (!items.length) { mediaDownloader.toast('请先勾选要下载的图片'); return; }
          // Flat records: every checked image becomes its own panel entry.
          pickRun = {items, index: 0, done: 0, failed: 0, paused: false, stopping: false, running: false, ids: [],
            abort: typeof AbortController === 'function' ? new AbortController() : null};
          mediaDownloader.toast(`开始下载 ${items.length} 张勾选图片`, 'success');
          runPickedLoop();
        }

        // One pill, two states. Collapsed it is just the toggle button; expanded
        // the action strip appears to its left. Single element = no seam.
        function mountGridPill() {
          let pill = document.getElementById(GRID_PILL_ID);
          if (pill) return pill;
          pill = document.createElement('div');
          pill.id = GRID_PILL_ID;
          pill.className = 'xmd-grid-pill collapsed';
          pill.innerHTML =
            '<div id="xmd-batch-bar" class="xmd-batch-bar">' +
              '<div class="xmd-batch-count">已选 0</div>' +
              '<button type="button" class="xmd-batch-toggleall">全选</button>' +
              '<button type="button" class="xmd-batch-allphotos">自动全下</button>' +
              '<button type="button" class="xmd-batch-download" aria-label="下载选中" title="下载选中">' + icon('download', 15) + '</button>' +
            '</div>' +
            '<button type="button" id="' + GRID_BTN_ID + '" class="xmd-grid-main">' + ICON + '<span>批量下载</span></button>';
          const bar = pill.querySelector('.xmd-batch-bar');
          // One toggle button flips between select-all and clear-all.
          bar.querySelector('.xmd-batch-toggleall').addEventListener('click', () => {
            const links = gridLinks();
            const allChecked = links.length > 0 && links.every(l => l.querySelector('.xmd-pick')?.checked);
            links.forEach(l => setChecked(l, !allChecked));
          });
          bar.querySelector('.xmd-batch-download').addEventListener('click', downloadPicked);
          // Stays in batch mode: the pill itself becomes the run controller.
          bar.querySelector('.xmd-batch-allphotos').addEventListener('click', event => {
            const zone = event.target.closest('.seg');
            if (zone) {
              if (zone.dataset.seg === 'pause' && gridRun) { toggleGridPause(); return; }
              if (zone.dataset.seg === 'stop' && gridRun) { stopGridRun(); return; }
            }
            if (!gridRun) runGrid();
          });
          pill.querySelector('.xmd-grid-main').addEventListener('click', event => {
            event.preventDefault();
            toggleBatch();
          });
          document.body.appendChild(pill);
          return pill;
        }

        function mountBatchBar() {
          const pill = mountGridPill();
          pill.classList.remove('collapsed');
          pill.classList.add('expanded');
          document.addEventListener('mousedown', onMarqueeStart, true);
          updateBatchToolbar();
          updatePickButton();
          return pill.querySelector('.xmd-batch-bar');
        }

        function collapseBatchBar() {
          const pill = document.getElementById(GRID_PILL_ID);
          if (pill) {
            pill.classList.add('collapsed');
            pill.classList.remove('expanded');
          }
        }

        function enterBatch() {
          batch.active = true;
          addPickBoxes();
          const pill = mountGridPill();
          const label = pill.querySelector('.xmd-grid-main span');
          if (label) label.textContent = '退出批量';
          mountBatchBar();
          mediaDownloader.toast('批量模式：勾选图片或按住左键框选', 'success');
        }

        // Viewing a photo navigates off the grid; keep the selection intact and
        // restore it on return instead of silently dropping the batch mode.
        function suspendBatch() {
          if (!batch.active) return;
          removeMarquee();
          clearPickBoxes();
          // Collapse rather than remove: the pill survives page navigation.
          collapseBatchBar();
          document.removeEventListener('mousedown', onMarqueeStart, true);
        }

        function resumeBatch() {
          if (!batch.active) return;
          addPickBoxes();
          mountBatchBar();
          const gridBtn = document.getElementById(GRID_BTN_ID);
          if (gridBtn) {
            const label = gridBtn.querySelector('span');
            if (label) label.textContent = '退出批量';
          }
        }

        function toggleBatch(button) {
          if (batch.active) { exitBatch(); return; }
          if (gridRun || (pickRun && !pickRun.stopping)) {
            mediaDownloader.toast('请等待当前批量下载结束');
            return;
          }
          enterBatch();
        }

        // The pill doubles as the run controller while a page-wide run is active.
        function setGridPill(state, text) {
          const bar = document.getElementById('xmd-batch-bar');
          const pill = document.getElementById(GRID_PILL_ID);
          if (!bar) return;
          const auto = bar.querySelector('.xmd-batch-allphotos');
          if (!auto) return;
          if (pill) pill.classList.toggle('collecting', state === 'collecting');
          // Both collecting and downloading expose pause/cancel so the user can
          // interrupt at any point, not only once files start.
          if (state === 'collecting' || state === 'run') {
            const paused = !!(gridRun && gridRun.paused);
            auto.classList.add('split');
            auto.innerHTML =
              '<button type="button" class="seg' + (paused ? ' paused' : '') + '" data-seg="pause">' + (paused ? '继续' : '暂停') + '</button>' +
              '<span class="divider"></span>' +
              '<button type="button" class="seg stop" data-seg="stop">取消</button>';
          } else {
            auto.classList.remove('split');
            auto.innerHTML = text || '自动全下';
          }
        }

        function toggleGridPause() {
          if (!gridRun) return;
          gridRun.paused = !gridRun.paused;
          // Keep the phase (collecting vs downloading) so the marquee and the
          // readout stay truthful while paused.
          setGridPill(gridRun.phase === 'collect' ? 'collecting' : 'run');
          const count = document.querySelector('#xmd-batch-bar .xmd-batch-count');
          if (count && gridRun.paused) count.textContent = '已暂停 · ' + (gridRun.lastText || '');
        }

        function stopGridRun() {
          if (!gridRun) return;
          gridRun.stop = true;
          // Abort the in-flight file and cut any scroll wait short.
          try { gridRun.abort?.abort(); } catch (_) {}
          wakeRun(gridRun);
          const pill = document.getElementById(GRID_PILL_ID);
          if (pill) pill.classList.remove('collecting');
        }

        // Sleep that a cancel can interrupt immediately instead of waiting it out.
        function wakeableWait(run, ms) {
          return new Promise(resolve => {
            run.waker = resolve;
            run.wakeTimer = setTimeout(() => { run.waker = null; resolve(); }, ms);
          });
        }

        function wakeRun(run) {
          if (!run || !run.waker) return;
          clearTimeout(run.wakeTimer);
          const waker = run.waker;
          run.waker = null;
          waker();
        }

        async function runGrid() {
            if (gridRun) { toggleGridPause(); return; }
            const run = {stop: false, paused: false, count: 0, phase: 'collect', lastText: '',
              abort: typeof AbortController === 'function' ? new AbortController() : null};
            gridRun = run;
            const bar = document.getElementById('xmd-batch-bar');
            const pillEl = document.getElementById(GRID_PILL_ID);
            if (pillEl) pillEl.classList.add('collecting');
            // Collection progress goes to the count readout; the pill itself
            // keeps the marquee until downloading starts. The split pause/cancel
            // control is available from the very first frame.
            setGridPill('collecting');
            const label = {set textContent(v) {
              run.lastText = v;
              const count = bar && bar.querySelector('.xmd-batch-count');
              if (count && !run.paused) count.textContent = v;
            }};
            try {
                // Walk the whole media page: scroll to the bottom until the grid
                // stops growing, then download everything collected.
                const items = new Map();
                let idle = 0;
                for (let i = 0; i < 300 && !run.stop; i++) {
                    while (run.paused && !run.stop) {
                        await new Promise(resolve => setTimeout(resolve, 200));
                    }
                    if (run.stop) break;
                    collectGridItems(items);
                    label.textContent = `收集 ${items.size} 张…`;
                    if (items.size >= 2000) break;
                    const height = document.documentElement.scrollHeight;
                    if (height <= window.innerHeight + 100) break; // nothing more to load
                    window.scrollTo(0, height);
                    // Wait for lazy content in short slices so cancel is felt at once.
                    await wakeableWait(run, 900);
                    if (run.stop) break;
                    collectGridItems(items);
                    const grew = document.documentElement.scrollHeight > height || items.size > run.count;
                    run.count = items.size;
                    if (grew) idle = 0;
                    else if (++idle >= 3) break;
                }
                if (run.stop) return;
                // Keep the items the user already downloaded in this session so
                // the confirm dialog can offer to fetch selected ones again.
                [...items.values()].forEach(item => {
                  if (gridDownloaded.has(item.base)) mediaDownloader.collectSkipped({
                    key: item.base, name: item.name, url: item.base,
                    postId: item.postId, author: item.author,
                    index: item.index || 1, total: 1, type: 'photo', photo: true,
                    tweetUrl: item.tweetUrl || ''
                  });
                });
                const list = [...items.values()].filter(item => !gridDownloaded.has(item.base));
                if (!list.length) {
                  const pill = document.getElementById(GRID_PILL_ID);
                  if (pill) pill.classList.remove('collecting');
                  mediaDownloader.toast('没有新图片可下载');
                  return;
                }
                // Collection finished: switch the pill to the download phase.
                run.phase = 'run';
                setGridPill('run');
                // One record per image (no aggregate row): the panel lists every
                // file exactly as downloaded, like any other entry.
                run.ids = [];
                let done = 0, failed = 0, cursor = 0;
                while (cursor < list.length && !run.stop) {
                    // Pause holds between batches; in-flight files still finish.
                    while (run.paused && !run.stop) {
                        await new Promise(resolve => setTimeout(resolve, 200));
                    }
                    if (run.stop) break;
                    const batch = list.slice(cursor);
                    const claimed = await runPhotoPool(batch, {
                      stopped: () => run.stop,
                      paused: () => run.paused,
                      task: async (item, i) => {
                        label.textContent = `下载 ${Math.min(list.length, cursor + i + 1)}/${list.length}`;
                        const taskId = photoTasks.start(item.name, 'image', null, {
                          postId: item.postId, author: item.author, index: item.index || 1, total: 1,
                          url: item.base, native: item.native, tweetUrl: item.tweetUrl
                        });
                        run.ids.push(taskId);
                        try {
                            const {blob, ext, size} = await fetchImage(item.base, item.native, run.abort?.signal);
                            saveBlob(blob, `${item.name}.${ext}`);
                            gridDownloaded.add(item.base);
                            photoTasks.patch(taskId, 'done', {size});
                            done++;
                        } catch (error) {
                            // An abort means the user cancelled, not a real failure.
                            const cancelled = run.stop || error?.name === 'AbortError' || /ABORTED/i.test(error?.message || '');
                            photoTasks.patch(taskId, cancelled ? 'cancelled' : 'failed',
                              {error: cancelled ? '已取消' : (error.message || 'DOWNLOAD_FAILED')});
                            if (!cancelled) failed++;
                            if (!cancelled) console.warn('[X 媒体下载套件] 原图下载失败', item.base, error);
                        }
                      }
                    });
                    cursor += claimed;
                }
                if (failed) mediaDownloader.toast(`原图下载完成 ${done} 张，失败 ${failed} 张`, 'error');
                else mediaDownloader.toast(`原图下载完成 ${done} 张`);
            } catch (error) {
                // Fail whichever per-file tasks are still pending.
                (run.ids || []).forEach(id => {
                  const row = photoTasks.snapshot().find(r => r.id === id);
                  if (row && !['done', 'failed'].includes(row.state)) {
                    photoTasks.patch(id, 'failed', {error: error.message || 'DOWNLOAD_FAILED'});
                  }
                });
                console.warn('[X 媒体下载套件] 批量下载异常', error);
                mediaDownloader.toast('批量下载失败：' + (error.message || '未知错误'), 'error');
            } finally {
                gridRun = null;
                // Restore the pill: no marquee, no split control.
                const pillEnd = document.getElementById(GRID_PILL_ID);
                if (pillEnd) pillEnd.classList.remove('collecting');
                setGridPill('idle');
                updateBatchToolbar();
                // Same confirm flow as the other download paths: list the
                // already-downloaded images that were filtered out above.
                setTimeout(offerRedownload, 0);
            }
        }

        function syncFloating() {
            const info = lightboxInfo();
            const lightbox = document.getElementById(LIGHTBOX_BTN_ID);
            if (info) ensureFloating(LIGHTBOX_BTN_ID, '下载原图', runLightbox).hidden = false;
            else if (lightbox) lightbox.hidden = true;

          const grid = !info && isMediaGridPage();
          const pill = document.getElementById(GRID_PILL_ID);
          if (grid) {
            const node = mountGridPill();
            node.hidden = false;
            const label = node.querySelector('.xmd-grid-main span');
            if (label) label.textContent = batch.active ? '退出批量' : '批量下载';
            if (batch.active) resumeBatch();
            addGridBadges();
          } else {
            if (pill) pill.hidden = true;
            if (gridRun) gridRun.stop = true;
            // Suspend (not exit) so opening a photo and coming back keeps the
            // batch mode and its checked items.
            suspendBatch();
          }
        }

        function init() {
            registerMenu();
            syncFloating();
            setInterval(syncFloating, 500);
        }

        // Re-download a failed photo through the SAME pipeline that produced it:
        // fetchImage (with its PNG/format fallbacks) + saveBlob. Called from the
        // panel when a persisted record carries source:'photo'. Records retried
        // through GM_download would get a different (often 404) result.
        async function retryPhoto(record) {
            const base = record.url;
            if (!base) throw new Error('NO_URL');
            const native = record.native || (/\.(jpe?g|png|webp|gif)$/i.exec(base.split('?')[0]) || [])[1] || 'jpg';
            const taskId = photoTasks.start(record.name, record.type || 'image', null, {
                postId: record.postId, author: record.author, index: record.index || 1,
                total: record.total || 1, url: base, native,
                tweetUrl: record.tweetUrl || ''
            });
            try {
                const {blob, ext, size} = await fetchImage(base, native);
                saveBlob(blob, `${String(record.name).replace(/\.[^.]+$/, '')}.${ext}`);
                photoTasks.patch(taskId, 'done', {size});
                return true;
            } catch (error) {
                photoTasks.patch(taskId, 'failed', {error: error.message || 'DOWNLOAD_FAILED'});
                throw error;
            }
        }

        return {init, registerMenu, retryPhoto};
    })();

    // ---Media Downloader ---
    const mediaDownloader = (function () {
        const filename = 'twitter_{user-name}(@{user-id})_{date-time}_{status-id}_{file-type}';
        // In-memory ring of download events, rendered by the "日志诊断" settings
        // page so progress fields can be inspected without opening DevTools.
        const diagLog = [];
        const DIAG_LIMIT = 200;
        const diagAdd = entry => {
            diagLog.push(Object.assign({at: Date.now()}, entry));
            if (diagLog.length > DIAG_LIMIT) diagLog.splice(0, diagLog.length - DIAG_LIMIT);
        };
        // Wall-clock timing per transfer, kept outside the capped ring so a
        // large download's start/finish is never pushed out by progress spam.
        // Trace of the auto-download-on-like click handler: which step accepted
        // or rejected a click, shown on the diagnostics page.
        const likeDiag = [];
        const likeDiagAdd = step => {
            likeDiag.push({at: Date.now(), step});
            if (likeDiag.length > 60) likeDiag.splice(0, likeDiag.length - 60);
        };
        const diagTiming = [];
        const diagTimingStart = (id, name, url, total) => {
            const t = {id, name: String(name || ''), url: String(url || '').slice(0, 120),
              startAt: Date.now(), finishAt: 0, bytes: 0, total: Number(total) || 0, ok: false};
            diagTiming.push(t);
            if (diagTiming.length > 40) diagTiming.splice(0, diagTiming.length - 40);
            return t;
        };

const TMD = (function () {
  let lang, host, history, show_sensitive, skip_downloaded, prefer_png, auto_download_on_like, download_interval, stop_before_date_enabled, stop_before_date, consecutive_skip_limit_enabled, consecutive_skip_limit, nextFetchAt = 0;
  // The internal skip is now ALWAYS on; this switch only controls whether the
  // user gets a confirm dialog listing skipped items after the run finishes.
  let confirm_redownload = false;
  const skippedItems = [];
  const activePosts = new Set();
  const completedMedia = new Map(); // Session-only partial progress; never marks a whole post complete.
  // Skipped items are accumulated only while confirm_redownload is on. Each
  // entry keeps everything needed to re-submit the exact same download later.
  const collectSkipped = item => {
    if (!confirm_redownload || !item) return;
    const key = String(item.key || item.url || item.name || '');
    if (!key || skippedItems.some(x => x.key === key)) return;
    skippedItems.push({
      key, name: item.name || '', url: item.url || '', postId: item.postId || '',
      author: item.author || '', tweetUrl: item.tweetUrl || '',
      index: item.index || 0, total: item.total || 0,
      type: item.type || (item.photo ? 'photo' : 'video'),
      photo: !!item.photo, postOnly: !!item.postOnly
    });
  };
  const clearSkipped = () => { skippedItems.length = 0; };

  // After a run finishes, offer to re-fetch a subset of the items that were
  // skipped for being already-downloaded. All are checked by default; the user
  // can uncheck specific ones. Confirmed file-level items go straight back into
  // the downloader (which never checks history); post-level items re-enter via
  // click() with force:true.
  // Clicking an already-green download button is an explicit request to get
  // the post again. Unlike the automatic path, this must work regardless of
  // the "confirm_redownload" setting, so build a one-item list and show the
  // same dialog directly.
  const offerPostRedownload = postId => {
    if (!postId) return;
    skippedItems.length = 0;
    // Prefer the real file name / author from the saved records so the dialog
    // says something recognisable instead of a bare numeric post id.
    let name = '帖子 ' + postId, author = '';
    try {
      const rows = downloader.records.findByPostId(postId);
      if (rows.length) {
        const first = rows[0];
        author = first.author || '';
        name = rows.length > 1
          ? (first.name.replace(/\.\w+$/, '') + ' 等 ' + rows.length + ' 个文件')
          : first.name;
      }
    } catch (error) {}
    skippedItems.push({key: 'post:' + postId, postId: String(postId),
      name, author, postOnly: true});
    offerRedownload(true);
  };

  const offerRedownload = (manual = false) => {
    if ((!confirm_redownload && !manual) || !skippedItems.length) { clearSkipped(); return; }
    const items = skippedItems.slice();
    clearSkipped();

    const dialog = document.createElement('dialog');
    dialog.className = 'tmd-redownload tmd-surface';
    dialog.setAttribute('aria-label', '已下载项 · 是否重新拉取');
    const esc = text => String(text).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    const rows = items.map((item, i) => {
      const glyph = item.postOnly ? 'file-text' : (item.type === 'video' ? 'video' : 'image');
      const meta = item.postOnly ? '整帖' : (item.total > 1 ? '#' + item.index + '/' + item.total : '单文件');
      const who = item.author ? ' · @' + esc(item.author) : '';
      return '<label class="xrd-row">' +
        '<input type="checkbox" data-i="' + i + '" checked>' +
        '<span class="xrd-ico">' + icon(glyph, 15) + '</span>' +
        '<span class="xrd-main"><span class="xrd-name">' + esc(item.name || item.key) + '</span>' +
        '<span class="xrd-meta">' + meta + who + '</span></span>' +
        '</label>';
    }).join('');

    dialog.innerHTML =
      '<div class="xrd-head">' +
        '<div class="xrd-title">' + icon('rotate-ccw', 17) + '<h3>已下载项 · 重新拉取</h3></div>' +
        '<button type="button" class="xrd-close" aria-label="关闭">' + icon('x', 15) + '</button>' +
      '</div>' +
      '<p class="xrd-note">本次有 ' + items.length + ' 项因为已下载被跳过。勾选的文件会按原文件名重新下载并覆盖。</p>' +
      '<div class="xrd-tools"><button type="button" class="xrd-all">全选</button>' +
        '<button type="button" class="xrd-none">取消全选</button>' +
        '<span class="xrd-count"></span></div>' +
      '<div class="xrd-list">' + rows + '</div>' +
      '<div class="xrd-foot"><button type="button" class="xrd-cancel">取消</button>' +
        '<button type="button" class="xrd-go">' + icon('download', 14) + '重新下载</button></div>';

    const countNode = dialog.querySelector('.xrd-count');
    const boxes = [...dialog.querySelectorAll('.xrd-row input')];
    const updateCount = () => {
      const n = boxes.filter(b => b.checked).length;
      countNode.textContent = n + ' / ' + boxes.length + ' 项';
    };
    updateCount();
    dialog.querySelector('.xrd-all').onclick = () => { boxes.forEach(b => { b.checked = true; }); updateCount(); };
    dialog.querySelector('.xrd-none').onclick = () => { boxes.forEach(b => { b.checked = false; }); updateCount(); };
    boxes.forEach(b => b.addEventListener('change', updateCount));

    const close = () => { try { dialog.close(); } catch (_) {} dialog.remove(); };
    dialog.querySelector('.xrd-close').onclick = close;
    dialog.querySelector('.xrd-cancel').onclick = close;
    dialog.addEventListener('close', () => dialog.remove(), {once: true});

    dialog.querySelector('.xrd-go').onclick = async () => {
      const chosen = boxes.filter(b => b.checked).map(b => items[Number(b.dataset.i)]);
      close();
      if (!chosen.length) return;
      const files = chosen.filter(x => !x.postOnly && x.url);
      const posts = chosen.filter(x => x.postOnly && x.postId);
      // Snapshot history so one post re-fetch does not block the others.
      const snapshot = history.slice();
      files.forEach(item => {
        downloader.add({url: item.url, name: item.name, key: item.key,
          photo: item.photo, postId: item.postId, author: item.author,
          index: item.index, total: item.total, type: item.type,
          tweetUrl: item.tweetUrl});
      });
      for (const item of posts) {
        const keep = history;
        history = snapshot.slice(); // pretend not downloaded for this call
        try { await TMD.click(null, item.postId, false, undefined, null, {force: true}); }
        finally { history = keep; }
      }
      TMD.toast('已重新提交 ' + chosen.length + ' 项下载', 'ok');
    };

    document.body.appendChild(dialog);
    try { dialog.showModal(); } catch (_) { close(); }
  };
  let fetchChain = Promise.resolve();
  let apiStartChain = Promise.resolve();
  let storageChain = Promise.resolve();
  const normalizeDownloadInterval = value => {
    const number = Number.parseFloat(value);
    return Number.isFinite(number) ? Math.min(3600, Math.max(1, number)) : 3;
  };
  // Page classification for the per-page auto-download-on-like switches.
  // Order matters: photo/status are more specific than profile.
  const LIKE_PAGE_TYPES = ['home', 'profile', 'status', 'media', 'photo', 'likes', 'other'];
  // Single-segment X routes that are NOT a profile handle.
  const RESERVED_ROOTS = new Set(['home', 'explore', 'notifications', 'messages',
    'search', 'settings', 'compose', 'bookmarks', 'i', 'jobs', 'communities',
    'premium', 'account', 'login', 'logout', 'signup', 'tos', 'privacy', 'download']);
  const likePageType = () => {
    const p = location.pathname.replace(/\/+$/, '') || '/';
    if (p === '/home') return 'home';
    if (/^\/i\/history(\/likes)?$/.test(p)) return 'likes';
    if (/^\/[^/]+\/status\/\d+\/photo\/\d+/.test(p)) return 'photo';
    if (/^\/[^/]+\/status\/\d+/.test(p)) return 'status';
    if (/^\/[^/]+\/media$/.test(p)) return 'media';
    // A bare /<handle> is a profile, but /explore, /notifications and friends
    // are single-segment system routes and must not be treated as profiles.
    if (/^\/[^/]+$/.test(p) && !RESERVED_ROOTS.has(p.slice(1).toLowerCase())) return 'profile';
    return 'other';
  };
  const likePageEnabled = type => {
    const v = GM_getValue('like_pages', null);
    return !(v && typeof v === 'object' && v[type] === false); // default: all on
  };
  const normalizeConsecutiveSkipLimit = value => Math.max(1, Number.parseInt(value, 10) || 50);
  const normalizeStopBeforeDate = value => {
    const match = String(value || '').trim().match(/^(\d{4})[/-](\d{1,2})[/-](\d{1,2})$/);
    if (!match) return '';
    const year = Number(match[1]);
    const month = Number(match[2]);
    const day = Number(match[3]);
    const date = new Date(Date.UTC(year, month - 1, day));
    if (date.getUTCFullYear() !== year || date.getUTCMonth() !== month - 1 || date.getUTCDate() !== day) return '';
    return `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  };
  return {
    // The photo-grid module lives outside this IIFE and needs to record the
    // images it skipped; expose the collector rather than leaving a bare call
    // that resolves to an undefined identifier at runtime.
    collectSkipped,
    // UI copy for modules that live outside this IIFE (download panel, progress
    // stack, settings dialog). Resolved lazily because the panel is built before
    // init() gets a chance to run, and it still has to read the right language.
    strings: function () {
      if (!lang) lang = this.resolveLanguage();
      return lang;
    },
    init: async function () {
      const menuLocale = navigator.language || 'en';
      GM_registerMenuCommand((this.language[menuLocale] || this.language[menuLocale.split('-')[0]] || this.language.en).settings, this.settings);
      lang = this.resolveLanguage();
      host = location.hostname;
      history = this.storage_obsolete();
      if (history.length) {
        await this.storage(history);
        this.storage_obsolete(true);
      }
      history = await this.storage();
      show_sensitive = GM_getValue('show_sensitive', false);
      skip_downloaded = true; // always skip; confirmation is opt-in via confirm_redownload
      confirm_redownload = GM_getValue('confirm_redownload', false) === true;
      prefer_png = GM_getValue('prefer_png', false);
      // Visual intensity is fixed to "rich"; there is no longer a control for it.
      applyVisualIntensity('rich');
      watchHostTheme();
      auto_download_on_like = GM_getValue('auto_download_on_like', true);
      download_interval = normalizeDownloadInterval(GM_getValue('download_interval', 3));
      stop_before_date_enabled = GM_getValue('stop_before_date_enabled', false);
      stop_before_date = normalizeStopBeforeDate(GM_getValue('stop_before_date', ''));
      consecutive_skip_limit_enabled = GM_getValue('consecutive_skip_limit_enabled', true) !== false;
      consecutive_skip_limit = normalizeConsecutiveSkipLimit(GM_getValue('consecutive_skip_limit', 50));
      document.head.insertAdjacentHTML('beforeend', '<style>' + this.css + '</style>');
      // Sensitive-media rules sit in their own sheet so the toggle can flip
      // without a page reload once the settings dialog commits.
      document.head.insertAdjacentHTML('beforeend', '<style id="xmd-sensitive-css">' + this.css_ss + '</style>');
      const sensitiveSheet = document.getElementById('xmd-sensitive-css');
      if (sensitiveSheet) sensitiveSheet.disabled = !show_sensitive;
      let observer = new MutationObserver(ms => ms.forEach(m => m.addedNodes.forEach(node => this.detect(node))));
      observer.observe(document.body, {childList: true, subtree: true});
      this.detect(document.body);
      this.initBulkDownload();
      this.initAutoDownloadOnLike();
      this.initCrossTabSync();
    },
    // Another tab finishing a download should show up here without a reload.
    // Only storage keys change (never in-memory state), so we invalidate the
    // affected day bucket and re-render once, throttled.
    initCrossTabSync: function () {
      if (typeof GM_addValueChangeListener !== 'function') return;
      const DAY_PREFIX = 'download_records_';
      const INDEX_KEY = 'download_records_index';
      let pending = null, timer = null;
      const flush = () => {
        timer = null;
        if (pending === null) return;
        const changed = pending;
        pending = null;
        try {
          mediaDownloader.records.invalidate(changed);
          document.dispatchEvent(new Event('xmd-records-external'));
        } catch (_) {}
      };
      const onKey = key => {
        if (typeof key !== 'string') return;
        if (key !== INDEX_KEY && !key.startsWith(DAY_PREFIX)) return;
        pending = key;
        if (!timer) timer = setTimeout(flush, 300);
      };
      const listen = key => {
        try {
          GM_addValueChangeListener(key, (_k, _old, _new, remote) => {
            if (!remote) return; // our own write, already rendered here
            onKey(key);
          });
        } catch (_) {}
      };
      listen(INDEX_KEY);
      // Day buckets are created over time, so register a listener on demand
      // whenever the index changes. A bounded sweep keeps this cheap.
      const sweep = () => {
        try {
          const days = GM_getValue(INDEX_KEY, []) || [];
          if (Array.isArray(days)) days.forEach(day => listen(DAY_PREFIX + day));
        } catch (_) {}
      };
      sweep();
      GM_addValueChangeListener(INDEX_KEY, () => setTimeout(sweep, 0));
    },
    detect: function(node) {
      if (!node || node.nodeType !== Node.ELEMENT_NODE) return;
      let articles = node.tagName == 'ARTICLE' ? [node] : Array.from(node.querySelectorAll('article'));
      const closestArticle = node.closest && node.closest('article');
      if (closestArticle && !articles.includes(closestArticle)) articles.push(closestArticle);
      articles.forEach(article => this.addButtonTo(article));
    },
    isLikesHistoryPage: function() {
      const pathname = location.pathname.replace(/\/+$/, '') || '/';
      // New History URLs open Likes directly instead of relying on the selected tab.
      if (pathname === '/i/history/likes') return true;
      if (pathname !== '/i/history') return false;
      return Array.from(document.querySelectorAll('[role="tab"][aria-selected="true"]')).some(tab => {
        const label = [tab.getAttribute('aria-label'), tab.textContent]
          .filter(Boolean)
          .join(' ')
          .trim()
          .toLowerCase();
        return label.includes('likes') || label.includes('liked') ||
          label.includes('喜欢') || label.includes('喜歡') || label.includes('いいね');
      });
    },
    initAutoDownloadOnLike: function() {
      const requestedStatusIds = new Set();
      const findArticleByStatusId = statusId => Array.from(document.querySelectorAll('article'))
        .find(article => this.getStatusId(article) === statusId);
      const downloadLikedTweet = async (statusId, article, attempt = 0) => {
        if (!auto_download_on_like) { likeDiagAdd('async:master-off'); return; }
        // Profile / video tabs re-render the card after a Like, so hold the node
        // captured at click time and only re-query if React replaced it.
        if (!article || !article.isConnected) article = findArticleByStatusId(statusId);
        if (!article) {
          likeDiagAdd('async:no-article:' + attempt);
          if (attempt < 4) { await this.delay(250); return downloadLikedTweet(statusId, article, attempt + 1); }
          likeDiagAdd('async:giveup-article');
          return;
        }
        likeDiagAdd('async:article-ok');

        // Rebuild the normal inline control after X/React finishes the Like update.
        this.addButtonTo(article, true);
        const downloadBtn = article.querySelector('.tmd-down:not(.tmd-img)');
        if (!downloadBtn) {
          likeDiagAdd('async:no-button:' + attempt);
          if (attempt < 4) { await this.delay(250); return downloadLikedTweet(statusId, article, attempt + 1); }
          likeDiagAdd('async:giveup-button');
          return;
        }
        likeDiagAdd('async:click');
        await this.click(downloadBtn, statusId, history.includes(statusId));
        likeDiagAdd('async:done');
      };
      document.addEventListener('click', event => {
        likeDiagAdd('click:' + location.pathname);
        if (!auto_download_on_like) { likeDiagAdd('stop:master-off'); return; }
        const pageType = likePageType();
        if (!likePageEnabled(pageType)) { likeDiagAdd('stop:page-off:' + pageType); return; }
        likeDiagAdd('page:' + pageType + ':on');
        const target = event.target instanceof Element ? event.target : event.target.parentElement;
        // Record what was actually clicked so a selector mismatch is diagnosable
        // instead of blind. Kept short: tag + testid + role + aria-label.
        const chain = [];
        for (let node = target, i = 0; node && i < 7; node = node.parentElement, i++) {
          const tag = (node.tagName || '').toLowerCase();
          const tid = node.getAttribute && node.getAttribute('data-testid');
          const role = node.getAttribute && node.getAttribute('role');
          const al = node.getAttribute && node.getAttribute('aria-label');
          chain.push(tag + (tid ? '#' + tid : '') + (role ? '[' + role + ']' : '') + (al ? '{' + al.slice(0, 24) + '}' : ''));
        }
        const found = target && target.closest([
          '[data-testid="like"]', '[data-testid="like-button"]',
          '[data-testid*="like" i]', '[aria-label*="like" i]',
          '[aria-label*="喜欢"]', '[aria-label*="赞"]', '[aria-label*="いいね"]'
        ].join(','));
        // Fallback: any toggle ancestor whose label or testid reads as a "like".
        let likeButton = found;
        if (!likeButton && target) {
          const toggle = target.closest('[aria-pressed]');
          if (toggle) {
            const hay = ((toggle.getAttribute('aria-label') || '') + ' ' +
              (toggle.getAttribute('data-testid') || '')).toLowerCase();
            if (/like|喜欢|赞|いいね/.test(hay)) likeButton = toggle;
          }
        }
        // Last resort: walk the full composed path. This survives Shadow DOM,
        // Xray wrappers and any wrapper whose closest() misses.
        if (!likeButton && typeof event.composedPath === 'function') {
          for (const node of event.composedPath()) {
            if (!node || node.nodeType !== 1) continue;
            const tid = (node.getAttribute && node.getAttribute('data-testid')) || '';
            const al = (node.getAttribute && node.getAttribute('aria-label')) || '';
            if (/^like/i.test(tid) || /like|喜欢|赞|いいね/i.test(al)) { likeButton = node; break; }
          }
        }
        if (!likeButton) { likeDiagAdd('stop:no-button:' + chain.join('<')); return; }
        likeDiagAdd('button:' + (found ? 'selector' : 'path'));
        const toggle = likeButton.matches('[aria-pressed]') ? likeButton
          : likeButton.querySelector('[aria-pressed]') || likeButton.parentElement?.querySelector('[aria-pressed]');
        const pressed = toggle && toggle.getAttribute('aria-pressed');
        // In capture phase this is the state BEFORE the click. true = unlike.
        // Only skip when explicitly true; a missing attribute must not block.
        if (pressed === 'true') { likeDiagAdd('stop:was-liked'); return; }
        likeDiagAdd('pressed:' + (pressed || 'none'));

        let article = likeButton.closest('article');
        let statusId = article && this.getStatusId(article);
        if (!statusId) {
          for (let node = likeButton, i = 0; node && i < 12; node = node.parentElement, i++) {
            statusId = this.getStatusId(node);
            if (statusId) break;
          }
        }
        // Detail / photo pages carry the status id in the URL itself; if the
        // card markup changed, fall back to that instead of giving up.
        if (!statusId) {
          const m = location.pathname.match(/\/status\/(\d+)/);
          if (m) statusId = m[1];
        }
        likeDiagAdd('status:' + (statusId || 'none'));

        // Photo detail: the image on screen belongs to the opened post. Liking
        // THAT post (bottom bar or the side card — they are the same like) must
        // download the current original image. Liking a REPLY in the thread is a
        // different post and must download that reply's own media instead.
        if (pageType === 'photo') {
          const opened = (location.pathname.match(/\/status\/(\d+)\/photo\/\d+/) || [])[1];
          if (!opened || !statusId || statusId === opened) {
            const lb = document.getElementById('xmd-lightbox-btn');
            if (lb && !lb.hidden && !lb.disabled) {
              likeDiagAdd('photo:lightbox');
              window.setTimeout(() => { try { lb.click(); } catch (_) {} }, 250);
            } else {
              likeDiagAdd('photo:no-button');
            }
            return;
          }
          likeDiagAdd('photo:reply-like:' + statusId);
          // Fall through: a reply is a normal post; download its own media.
        }
        if (!statusId || requestedStatusIds.has(statusId)) { likeDiagAdd('stop:no-status-or-busy'); return; }

        requestedStatusIds.add(statusId);
        likeDiagAdd('fire');
        // Let X apply the Like state, then use the card we captured at click time.
        window.setTimeout(() => downloadLikedTweet(statusId, article).catch(console.error).finally(() => requestedStatusIds.delete(statusId)), 250);
      }, true);
    },
    getStatusId: function(root) {
      const statusLink = root && (root.querySelector('a[href*="/status/"] time')?.closest('a') || root.querySelector('a[href*="/status/"]'));
      if (!statusLink) return null;
      const match = statusLink.href.match(/\/status\/(\d+)/);
      return match ? match[1] : null;
    },
    delay: function(ms) {
      return new Promise(resolve => setTimeout(resolve, ms));
    },
    parseLikesPage: function(data) {
      if (data.errors?.length) throw new Error(data.errors.map(e => e.message || 'GRAPHQL_ERROR').join(' · '));
      const instructions = [];
      let foundTimeline = false;
      const find = node => {
        if (!node || typeof node !== 'object') return;
        if (Array.isArray(node.instructions)) { foundTimeline = true; instructions.push(...node.instructions); return; }
        for (const value of Object.values(node)) find(value);
      };
      find(data.data);
      if (!foundTimeline) throw new Error('LIKES_SCHEMA_CHANGED: 未找到列表数据，请重新打开喜欢页面');
      const posts = new Map();
      let cursor = null, terminated = false;
      const readItem = (item, fallbackId) => {
        if (!item || item.promotedMetadata) return;
        let tweet = item.tweet_results?.result;
        if (!tweet && !item.tweet_results) return;
        tweet = tweet?.tweet || tweet;
        const id = String(tweet?.rest_id || tweet?.legacy?.id_str || fallbackId || '');
        if (/^\d+$/.test(id)) posts.set(id, {id, tweet});
      };
      const readEntry = entry => {
        if (!entry || /^promoted/.test(entry.entryId || '')) return;
        const content = entry.content || entry;
        if (content.cursorType === 'Bottom' && typeof content.value === 'string') cursor = content.value;
        readItem(content.itemContent, entry.entryId?.match(/^tweet-(\d+)$/)?.[1]);
        for (const item of content.items || []) readItem(item.item?.itemContent || item.itemContent);
      };
      for (const instruction of instructions) {
        if (instruction.type === 'TimelineTerminateTimeline' && instruction.direction === 'Bottom') terminated = true;
        for (const entry of instruction.entries || []) readEntry(entry);
        if (instruction.entry) readEntry(instruction.entry);
        for (const item of instruction.moduleItems || []) readItem(item.item?.itemContent);
      }
      return {posts: [...posts.values()], cursor: terminated ? null : cursor};
    },
    waitForBatch: async function(ms, signal) {
      if (signal.aborted) throw new DOMException('Stopped', 'AbortError');
      await new Promise((resolve, reject) => {
        const abort = () => { clearTimeout(timer); reject(new DOMException('Stopped', 'AbortError')); };
        const timer = setTimeout(() => { signal.removeEventListener('abort', abort); resolve(); }, Math.max(0, ms));
        signal.addEventListener('abort', abort, {once: true});
      });
    },
    fetchLikesPage: async function(template, cursor, signal, notify) {
      const url = new URL(template.url);
      const variables = {...template.variables};
      delete variables.cursor;
      if (cursor) variables.cursor = cursor;
      // Preserve the count/features actually used by this version of X.
      url.searchParams.set('variables', JSON.stringify(variables));
      for (let attempt = 0; attempt < 4; attempt++) {
        if (likesSource.viewer() !== template.account) throw new Error('ACCOUNT_CHANGED: 账号已切换，请重新打开喜欢页面');
        await this.acquireApiSlot(signal, notify);
        const controller = new AbortController();
        const abort = () => controller.abort();
        signal.addEventListener('abort', abort, {once: true});
        if (signal.aborted) controller.abort();
        const timer = setTimeout(abort, 30000);
        try {
          const headers = {...template.headers, 'x-csrf-token': this.getCookie('ct0') || ''};
          const response = await fetch(url.href, {headers, credentials: 'include', signal: controller.signal});
          if (response.status === 429 || response.status >= 500) {
            const retry = response.headers.get('retry-after');
            const reset = Number(response.headers.get('x-rate-limit-reset')) * 1000;
            const retryAt = retry ? (Number.isFinite(Number(retry)) ? Date.now() + Number(retry) * 1000 : Date.parse(retry)) : reset;
            nextFetchAt = Math.max(nextFetchAt, Number.isFinite(retryAt) && retryAt > Date.now() ? retryAt : Date.now() + (response.status === 429 ? 60000 : 2000 * 2 ** attempt));
            if (attempt < 3) continue;
          }
          if (!response.ok) throw new Error(`LIKES_HTTP_${response.status}: 请重新打开喜欢页面捕获最新接口；若断点失效可用油猴菜单清除断点`);
          return this.parseLikesPage(await response.json());
        } catch (error) {
          if (signal.aborted) throw new DOMException('Stopped', 'AbortError');
          if (attempt < 3 && (error.name === 'AbortError' || error instanceof TypeError)) {
            nextFetchAt = Math.max(nextFetchAt, Date.now() + 2000 * 2 ** attempt);
            continue;
          }
          throw error;
        } finally {
          clearTimeout(timer);
          signal.removeEventListener('abort', abort);
        }
      }
    },
    runLikesBatch: async function(signal, notify) {
      const template = likesSource.get();
      if (!template) throw new Error(likesSource.explain());
      const filter = JSON.stringify([stop_before_date_enabled, stop_before_date,
        consecutive_skip_limit_enabled, consecutive_skip_limit, skip_downloaded]);
      const incremental = await GM_getValue('stop_at_previous', true) !== false;
      const normalKey = 'likes_checkpoint_' + template.account;
      const key = incremental ? 'likes_incremental_checkpoint_' + template.account : normalKey;
      const boundaryKey = 'likes_download_boundary_' + template.account;
      const boundary = await GM_getValue(boundaryKey, null);
      const targetId = incremental && boundary?.filter === filter ? boundary.headId : null;
      const saved = await GM_getValue(key, null);
      const compatible = saved?.version === 1 && saved.filter === filter;
      let cursor = !incremental && compatible && !saved.done ? saved.cursor : null;
      // Incremental scans always start at the head; unfinished full scans retain their own cursor.
      let headId = cursor ? saved.headId || null : null;
      let reachedBoundary = false;
      const failures = new Set(compatible && Array.isArray(saved.failedIds) ? saved.failedIds : []);
      if (incremental) {
        const fullScan = await GM_getValue(normalKey, null);
        if (fullScan?.filter === filter && Array.isArray(fullScan.failedIds)) {
          for (const id of fullScan.failedIds) failures.add(id);
        }
      }
      const stats = {completed: 0, skipped: 0, failed: 0, pages: 0};
      // Failures kept outside the checkpoint survive filter changes and let the
      // status bar retry them without rescanning the whole Likes timeline.
      const retryKey = 'likes_failed_' + template.account;
      const retryIds = await GM_getValue(retryKey, []);
      if (Array.isArray(retryIds)) {
        for (const id of retryIds) if (/^\d+$/.test(String(id))) failures.add(String(id));
      }
      const processed = new Set(), cursors = new Set(), pending = new Set();
      let consecutive = 0, stopBySkips = false, finished = false;
      const cutoff = stop_before_date_enabled ? Date.parse(`${stop_before_date}T00:00:00Z`) : NaN;
      const report = extra => notify(`完成 ${stats.completed} 帖 · 跳过 ${stats.skipped} · 失败 ${stats.failed} · 已读取 ${stats.pages} 页${extra ? ' · ' + extra : ''}`);
      const checkpoint = () => GM_setValue(key, {version: 1, filter, cursor, headId, done: finished,
        failedIds: [...failures], updatedAt: new Date().toISOString()});
      const processPost = async ({id, tweet}) => {
        if (signal.aborted || processed.has(id)) return;
        processed.add(id);
        if (skip_downloaded && history.includes(id)) {
          stats.skipped++; failures.delete(id); consecutive++;
          if (consecutive_skip_limit_enabled && consecutive >= consecutive_skip_limit) stopBySkips = true;
          return;
        }
        consecutive = 0;
        const published = Date.parse(tweet?.legacy?.created_at || '');
        // Likes are not sorted by publication date: filter each post, never terminate on an old one.
        if (Number.isFinite(cutoff) && Number.isFinite(published) && published < cutoff) {
          stats.skipped++; failures.delete(id); return;
        }
        if (tweet?.legacy?.entities && !tweet.legacy.extended_entities?.media?.length && !tweet.legacy.entities.media?.length) {
          stats.skipped++; failures.delete(id); return;
        }
        let job;
        job = (async () => {
          // Share in-flight manual/auto-like downloads instead of discarding a busy post.
          while (activePosts.has(id)) await this.waitForBatch(200, signal);
          if (signal.aborted) return;
          const result = await this.click(null, id, false, undefined, tweet, {cutoff, signal, batch: true});
          if (result.completed) { stats.completed++; failures.delete(id); }
          else if (result.skipped) { stats.skipped++; failures.delete(id); }
          else if (!result.cancelled) { stats.failed++; failures.add(id); }
        })().catch(error => {
          if (error.name !== 'AbortError') { stats.failed++; failures.add(id); }
        }).finally(() => { pending.delete(job); report(); });
        pending.add(job);
        // At most eight posts (plus one prefetched page) are buffered.
        if (pending.size >= 8) await Promise.race(pending);
      };
      const pageController = new AbortController();
      const abortPages = () => pageController.abort();
      signal.addEventListener('abort', abortPages, {once: true});
      if (signal.aborted) abortPages();
      let prefetch = null;
      const fetchPage = value => this.fetchLikesPage(template, value, pageController.signal, notify)
        .then(page => ({page}), error => ({error})); // No unhandled rejection during downloads.
      try {
        report(incremental ? targetId ? '从最新喜欢下载到上次位置' : '尚无匹配的上次位置，本次完成后建立位置' : cursor ? '从已保存游标继续' : '从最新喜欢开始');
        // Retry previous failed posts even when their page was already checkpointed.
        for (const id of [...failures]) {
          if (signal.aborted) break;
          await processPost({id});
        }
        await Promise.all([...pending]);
        consecutive = 0; stopBySkips = false;
        await checkpoint();
        if (signal.aborted) return stats;
        prefetch = fetchPage(cursor);
        while (!signal.aborted && !stopBySkips) {
          const outcome = await prefetch;
          prefetch = null;
          if (outcome.error) throw outcome.error;
          const page = outcome.page;
          stats.pages++;
          if (!cursor && !headId && page.posts.length) headId = page.posts[0].id;
          const boundaryOnPage = targetId && page.posts.some(post => post.id === targetId);
          const repeated = page.cursor && (page.cursor === cursor || cursors.has(page.cursor));
          if (cursor) cursors.add(cursor);
          // Fetch the next page concurrently with this page's downloads.
          if (page.cursor && !repeated && !boundaryOnPage) prefetch = fetchPage(page.cursor);
          for (const post of page.posts) {
            if (signal.aborted || stopBySkips) break;
            // Exact list-position equality, not numeric tweet ID or publication-time comparison.
            if (targetId && post.id === targetId) { reachedBoundary = true; break; }
            await processPost(post);
          }
          await Promise.all([...pending]);
          if (signal.aborted || stopBySkips) break;
          if (reachedBoundary) { finished = true; cursor = null; break; }
          if (repeated) throw new Error('游标重复，已停止；保留当前页断点，避免无限请求');
          cursor = page.cursor;
          finished = !cursor;
          await checkpoint(); // Advance only after every admitted file from this page settles.
          report();
          if (finished) break;
        }
      } finally {
        abortPages();
        signal.removeEventListener('abort', abortPages);
        await Promise.all([...pending]);
        await checkpoint();
        await GM_setValue(retryKey, [...failures]);
        // Do not move the boundary after interruption, an early skip stop, or failed downloads.
        if (finished && !signal.aborted && !failures.size && headId) {
          await GM_setValue(boundaryKey, {version: 1, filter, headId, updatedAt: new Date().toISOString()});
        }
        report(signal.aborted ? '已停止，当前页可续抓' : stopBySkips ? '达到连续已下载跳过阈值，当前页可续抓' : reachedBoundary ? '已到达上次下载位置，停止新增下载' : finished ? targetId ? '未找到旧位置，已扫描到列表末尾' : '列表读取完成，上次位置已记录（若有失败则保留旧位置）' : '断点已保存');
        // One dialog for the whole likes run, after every post has settled.
        setTimeout(offerRedownload, 0);
      }
      return stats;
    },
    runLikesFailures: async function (signal, notify) {
      const account = likesSource.viewer();
      if (!account) throw new Error('LOGIN_REQUIRED: 请先登录 X');
      const key = 'likes_failed_' + account;
      const stored = await GM_getValue(key, []);
      const ids = (Array.isArray(stored) ? stored : []).map(String).filter(id => /^\d+$/.test(id));
      if (!ids.length) return {total: 0, completed: 0, failed: 0};
      const remaining = new Set();
      let completed = 0, failed = 0;
      for (let i = 0; i < ids.length; i++) {
        if (signal.aborted) {
          for (let j = i; j < ids.length; j++) remaining.add(ids[j]);
          break;
        }
        notify(`重试 ${i + 1}/${ids.length} · 成功 ${completed} · 失败 ${failed}`);
        let result;
        try {
          result = await this.click(null, ids[i], false, undefined, undefined, {signal, batch: true});
        } catch (error) {
          result = error.name === 'AbortError' ? {cancelled: true} : {failed: true};
        }
        if (result.completed || result.skipped) completed++;
        else if (result.cancelled) remaining.add(ids[i]);
        else { failed++; remaining.add(ids[i]); }
      }
      await GM_setValue(key, [...remaining]);
      return {total: ids.length, completed, failed};
    },
    initBulkDownload: function() {
      let running = false, expanded = false, batchController = null;
      let message = '', heading = '', hadError = false;
      const widget = document.createElement('div');
      widget.className = 'tmd-bulk-widget tmd-surface';
      widget.hidden = true;

      const start = document.createElement('button');
      start.type = 'button';
      start.className = 'tmd-bulk-launch';
      start.innerHTML = icon('download', 24);
      start.title = lang.batch_download;
      start.setAttribute('aria-label', lang.batch_download);
      start.setAttribute('aria-expanded', 'false');
      start.setAttribute('aria-controls', 'tmd-bulk-status');

      const panel = document.createElement('div');
      panel.id = 'tmd-bulk-status';
      panel.className = 'tmd-bulk-status';
      panel.hidden = true;
      const stateIcon = document.createElement('span');
      stateIcon.className = 'tmd-bulk-icon';
      stateIcon.setAttribute('aria-hidden', 'true');
      const content = document.createElement('div');
      content.className = 'tmd-bulk-content';
      const title = document.createElement('strong');
      const progress = document.createElement('div');
      progress.className = 'tmd-bulk-progress';
      progress.setAttribute('role', 'status');
      progress.setAttribute('aria-live', 'polite');
      progress.setAttribute('aria-atomic', 'true');
      content.append(title, progress);
      const controls = document.createElement('div');
      controls.className = 'tmd-bulk-controls';
      const action = document.createElement('button');
      action.type = 'button';
      action.className = 'tmd-bulk-action tmd-control tmd-primary';
      action.innerHTML = icon('download', 14) + '<span></span>';
      const collapse = document.createElement('button');
      collapse.type = 'button';
      collapse.className = 'tmd-bulk-collapse tmd-control';
      collapse.innerHTML = icon('chevron-right', 14) + '<span>收起</span>';
      collapse.setAttribute('aria-label', '收起下载状态栏');
      const settingsButton = document.createElement('button');
      settingsButton.type = 'button';
      settingsButton.className = 'tmd-control';
      settingsButton.innerHTML = icon('settings-2', 14) + '<span>' + lang.settings + '</span>';
      settingsButton.onclick = () => this.settings();
      const retryButton = document.createElement('button');
      retryButton.type = 'button';
      retryButton.className = 'tmd-control';
      retryButton.innerHTML = icon('rotate-ccw', 14) + '<span>重试失败</span>';
      retryButton.title = '只重试上次批量下载失败的帖子，不重新扫描列表';
      controls.append(settingsButton, retryButton, action, collapse);
      panel.append(stateIcon, content, controls);
      widget.append(start, panel);
      document.body.appendChild(widget);

      const setText = (node, value) => { if (node.textContent !== value) node.textContent = value; };
      const render = () => {
        widget.classList.toggle('expanded', expanded);
        start.hidden = expanded;
        panel.hidden = !expanded;
        start.setAttribute('aria-expanded', String(expanded));
        setText(title, heading);
        setText(progress, message);
        stateIcon.innerHTML = icon(running ? 'loader-circle' : hadError ? 'circle-alert' : 'circle-check', 19);
        action.querySelector('svg').outerHTML = icon(running ? 'square' : hadError ? 'rotate-ccw' : 'download', 14);
        setText(action.querySelector('span'), running ? batchController?.signal.aborted ? '正在停止…' : '停止' : hadError ? '重试' : '继续 / 重新扫描');
        action.disabled = running && !!batchController?.signal.aborted;
        retryButton.disabled = running;
        collapse.hidden = running;
      };
      const run = async () => {
        if (running) {
          batchController.abort();
          heading = '正在停止';
          message = '正在保存断点，等待已提交的下载结束…';
          render();
          return;
        }
        if (!this.isLikesHistoryPage()) return;
        running = true;
        expanded = true;
        hadError = false;
        this.bulkRunning = true;
        batchController = new AbortController();
        heading = '正在下载喜欢列表';
        message = '正在准备接口和读取断点…';
        render(); // Expand synchronously, before the first API/storage await.
        action.focus({preventScroll: true});
        const notify = text => { message = text; render(); };
        try {
          await this.runLikesBatch(batchController.signal, notify);
          heading = batchController.signal.aborted ? '下载已停止' : '本次处理结束';
          if (!batchController.signal.aborted) confetti();
        } catch (error) {
          if (error.name === 'AbortError') {
            heading = '下载已停止';
          } else {
            hadError = true;
            heading = '批量抓取暂停';
            message = error.message || 'UNKNOWN_ERROR';
          }
        } finally {
          batchController.abort();
          running = false;
          this.bulkRunning = false;
          render(); // Keep the result visible until the user collapses it.
        }
      };
      const runRetry = async () => {
        if (running || !this.isLikesHistoryPage()) return;
        running = true;
        expanded = true;
        hadError = false;
        this.bulkRunning = true;
        batchController = new AbortController();
        heading = '正在重试失败项';
        message = '正在读取失败清单…';
        render();
        const notify = text => { message = text; render(); };
        try {
          const result = await this.runLikesFailures(batchController.signal, notify);
          heading = batchController.signal.aborted ? '重试已停止' : '重试结束';
          message = result.total
            ? `共 ${result.total} 项 · 成功 ${result.completed} · 仍失败 ${result.failed}`
            : '没有待重试的失败项';
        } catch (error) {
          if (error.name === 'AbortError') {
            heading = '重试已停止';
          } else {
            hadError = true;
            heading = '重试暂停';
            message = error.message || 'UNKNOWN_ERROR';
          }
        } finally {
          batchController.abort();
          running = false;
          this.bulkRunning = false;
          render();
        }
      };
      start.addEventListener('click', run);
      action.addEventListener('click', run);
      retryButton.addEventListener('click', runRetry);
      collapse.addEventListener('click', () => {
        if (running) return;
        expanded = false;
        render();
        start.focus({preventScroll: true});
      });
      const updateVisibility = () => {
        const visible = this.isLikesHistoryPage();
        widget.hidden = !visible;
        if (!visible && running && !batchController.signal.aborted) {
          batchController.abort();
          heading = '正在停止';
          render();
        }
      };
      const observer = new MutationObserver(updateVisibility);
      observer.observe(document.documentElement, {
        childList: true, subtree: true, attributes: true,
        attributeFilter: ['aria-selected', 'data-testid']
      });
      window.addEventListener('popstate', updateVisibility);
      render();
      updateVisibility();
    },
    mediaSelector: [
      'a[href*="/photo/"]',
      'div[role="progressbar"]',
      'div[data-testid="playButton"]',
      'div[data-testid="videoPlayer"]',
      'div[data-testid="videoComponent"]',
      'video',
      'img[src*="amplify_video_thumb"]',
      'img[src*="ext_tw_video_thumb"]',
      'img[src*="tweet_video_thumb"]',
      'a[href="/settings/content_you_see"]', // hidden content
      'div.media-image-container', // for tweetdeck
      'div.media-preview-container', // for tweetdeck
      'div[aria-labelledby]>div:first-child>div[role="button"][tabindex="0"]' // for audio (experimental)
    ].join(','),
    findActionGroup: function (article) {
      // X now renders several role="group" containers per article; pick the one
      // that actually holds the reply/like/share actions instead of :last-of-type.
      // Quoted tweets live inside div[role="link"] and must not be picked.
      const groups = Array.from(article.querySelectorAll('div[role="group"]'));
      const own = groups.filter(group => !group.closest('[role="link"]'));
      const pick = list => list.find(group => group.querySelector('[data-testid="share"], [data-testid="like"], [data-testid="reply"]'));
      return pick(own) || pick(groups) || own[own.length - 1] || groups[groups.length - 1] ||
        article.querySelector('ul.tweet-actions, ul.tweet-detail-actions');
    },
    createButton: function (className) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = className;
      button.dataset.xmd = '1';
      button.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + this.svg + '</svg>';
      return button;
    },
    appendAction: function (group, button) {
      // Append instead of inserting mid-row: X sometimes renders more than one
      // share-like action, and splitting them makes the bar look duplicated.
      group.appendChild(button);
    },
    addButtonTo: function (article, force) {
      const existing = article.querySelectorAll('.tmd-down[data-xmd="1"]:not(.tmd-img)');
      if (existing.length) {
        // React can duplicate the action row while re-rendering; keep one.
        for (let i = 1; i < existing.length; i++) existing[i].remove();
        return;
      }
      if (!Array.from(article.querySelectorAll(this.mediaSelector)).some(node => !node.closest('[role="link"]'))) return;
      const status_id = this.getStatusId(article);
      const btn_group = this.findActionGroup(article);
      if (!status_id || !btn_group) return;
      const is_exist = history.indexOf(status_id) >= 0;
      const btn_down = this.createButton('tmd-down');
      this.status(btn_down, is_exist ? 'completed' : 'download', is_exist ? lang.completed : lang.download);
      this.appendAction(btn_group, btn_down);
      btn_down.onclick = e => { e.preventDefault(); e.stopPropagation(); this.click(btn_down, status_id, is_exist); };
      if (show_sensitive) {
        const btn_show = article.querySelector('div[aria-labelledby] div[role="button"][tabindex="0"]:not([data-testid]) > div[dir] > span > span');
        if (btn_show) btn_show.click();
      }
    },
    resolvePhoto: async function (task) {
      if (!prefer_png) return task;
      const png = task.url.replace(/([?&])format=[^&]*/, '$1format=png');
      if (png === task.url) return task;
      try {
        // X only serves the source format; probe first so a JPEG source keeps
        // its native URL instead of failing the whole download with 404.
        const response = await fetch(png, {method: 'HEAD'});
        if (response.ok) return {...task, url: png, name: task.name.replace(/\.[^.]+$/, '.png')};
      } catch (error) {}
      return task;
    },
    click: async function (btn, status_id, is_exist, index, prefetched, options = {}) {
      if (activePosts.has(status_id)) return {busy: true};
      is_exist = history.includes(status_id);
      // `force` comes from the redownload confirm dialog: ignore the history mark.
      if (!options.force && skip_downloaded && is_exist) {
        // A green button is a deliberate second click: offer to re-fetch that
        // post through the same confirm dialog, even if the automatic switch
        // is off. The dialog's own confirm path re-enters with force:true.
        this.status(btn, 'completed', lang.already_downloaded);
        offerPostRedownload(status_id);
        return {skipped: true};
      }
      activePosts.add(status_id);
      this.status(btn, 'loading');
      try {
      let out = (await GM_getValue('filename', filename)).split('\n').join('');
      let save_history = await GM_getValue('save_history', true);
      let json;
      try {
        json = prefetched;
        const mediaIncomplete = json?.legacy?.extended_entities?.media?.some(media =>
          media.type === 'photo' ? !media.media_url_https :
            !(media.video_info?.variants || []).some(v => v.content_type === 'video/mp4' && v.url));
        if (!json?.legacy || !json.core?.user_results?.result || mediaIncomplete ||
            (!json.legacy.extended_entities && json.legacy.entities?.media?.length)) {
          json = await this.fetchJson(status_id, options.signal);
        }
        if (options.signal?.aborted) return {cancelled: true};
        const published = Date.parse(json?.legacy?.created_at || '');
        if (Number.isFinite(options.cutoff)) {
          if (!Number.isFinite(published)) throw new Error('POST_DATE_NOT_FOUND');
          if (published < options.cutoff) return {skipped: true};
        }
        if (options.signal && json?.legacy?.entities &&
            !json.legacy.extended_entities?.media?.length && !json.legacy.entities.media?.length) return {skipped: true};
      } catch (error) {
        if (options.signal?.aborted) return {cancelled: true};
        this.status(btn, 'failed', error && error.message ? error.message : 'DOWNLOAD_FAILED');
        if (btn) this.toast('下载失败：' + this.friendlyError(error && error.message));
        return {failed: true};
      }
      if (!json || !json.legacy || !json.core || !json.core.user_results || !json.core.user_results.result || !(json.core.user_results.result.legacy || json.core.user_results.result.core)) {
        this.status(btn, 'failed', 'TWEET_DATA_NOT_FOUND');
        if (btn) this.toast('下载失败：' + this.friendlyError('TWEET_DATA_NOT_FOUND'));
        return {failed: true};
      }
      let tweet = json.legacy;
      let userResult = json.core.user_results.result;
      let user = {...userResult.legacy, ...userResult.core};
      let invalid_chars = {'\\': '＼', '\/': '／', '\|': '｜', '<': '＜', '>': '＞', ':': '：', '*': '＊', '?': '？', '"': '＂', '\u200b': '', '\u200c': '', '\u200d': '', '\u2060': '', '\ufeff': '', '🔞': ''};
      let datetime = out.match(/{date-time(-local)?:[^{}]+}/) ? out.match(/{date-time(?:-local)?:([^{}]+)}/)[1].replace(/[\\/|<>*?:"]/g, v => invalid_chars[v]) : 'YYYYMMDD-hhmmss';
      let info = {};
      info['status-id'] = status_id;
      info['user-name'] = String(user.name || '').replace(/([\\/|*?:"]|[\u200b-\u200d\u2060\ufeff]|🔞)/g, v => invalid_chars[v]);
      info['user-id'] = user.screen_name;
      info['date-time'] = this.formatDate(tweet.created_at, datetime);
      info['date-time-local'] = this.formatDate(tweet.created_at, datetime, true);
      info['full-text'] = String(tweet.full_text || '').split('\n').join(' ').replace(/\s*https:\/\/t\.co\/\w+/g, '').replace(/[\\/|<>*?:"]|[\u200b-\u200d\u2060\ufeff]/g, v => invalid_chars[v]);
      const allMedia = tweet.extended_entities?.media || [];
      const selected = allMedia.map((media, i) => ({media, i}))
        .filter(({i}) => !index || i === Number(index) - 1);
      if (!selected.length) throw new Error('MEDIA_NOT_FOUND');
      let completed = completedMedia.get(status_id);
      if (!completed) completedMedia.set(status_id, completed = new Set());
      // Build every task before starting downloads, so malformed media cannot strand half a post.
      const tasks = selected.map(({media, i}) => {
        let url;
        if (media.type === 'photo') {
          const photo = new URL(media.media_url_https);
          photo.searchParams.set('format', photo.pathname.split('.').pop());
          photo.searchParams.set('name', 'orig');
          url = photo.href;
        } else {
          url = (media.video_info?.variants || [])
            .filter(v => v.content_type === 'video/mp4' && v.url)
            .sort((a, b) => (Number(b.bitrate) || 0) - (Number(a.bitrate) || 0))[0]?.url;
        }
        if (!url) throw new Error('MEDIA_URL_NOT_FOUND: ' + (i + 1));
        const file = new URL(url).pathname.split('/').pop();
        const ext = media.type === 'photo' ? (file.split('.').pop() || 'jpg') : 'mp4';
        const values = {...info, 'file-name': file.replace(/\.[^.]+$/, ''),
          'file-ext': ext, 'file-type': media.type.replace('animated_', '')};
        const stem = (out.replace(/\.?{file-ext}/g, '') +
          ((allMedia.length > 1 && !out.includes('{file-name}')) ? '-' + i : ''))
          .replace(/{([^{}:]+)(:[^{}]+)?}/g, (match, key) => values[key] ?? '')
          .replace(/[\\/|<>*?:"\x00-\x1f]/g, '_').replace(/[. ]+$/, '').trim();
        const chars = Array.from(stem || status_id);
        const name = (chars.length > 150 ? chars.slice(0, 110).join('') + '-' + status_id + '-' + i : chars.join('')) + '.' + ext;
        return {
          url, name, key: String(media.id_str || media.media_key || i),
          photo: media.type === 'photo', postId: status_id,
          author: String(user.screen_name || ''), index: i + 1, total: allMedia.length,
          type: String(media.type || (media.type === 'photo' ? 'photo' : 'video')),
          tweetUrl: 'https://' + host + '/' + encodeURIComponent(String(user.screen_name || '')) + '/status/' + status_id
        };
      });
      const results = await Promise.all(tasks.map(async task => {
        if (skip_downloaded && completed.has(task.key)) {
          collectSkipped(task); // file-level: full url/name so we can re-download precisely
          return {ok: true};
        }
        const job = task.photo ? await this.resolvePhoto(task) : task;
        const result = await this.downloader.add({...job, signal: options.signal});
        if (result.ok) completed.add(task.key);
        return result;
      }));
      if (options.signal?.aborted) return {cancelled: true};
      // A file cancelled from the dock resolves {ok:false, cancelled:true}; it is
      // an intentional stop, not a failure, and must not poison the post's retry list.
      const wasCancelled = results.some(result => result.cancelled);
      const failures = results.filter(result => !result.ok && !result.cancelled);
      if (failures.length) throw new Error(failures.map(result => result.error).join(' · '));
      if (wasCancelled) {
        this.status(btn, 'download', lang.download);
        return {cancelled: true, completed: false};
      }
      const allComplete = allMedia.every((media, i) => completed.has(String(media.id_str || media.media_key || i)));
      if (save_history && allComplete && !history.includes(status_id)) {
        await this.storage(status_id);
        history.push(status_id);
      }
      this.status(btn, 'completed', lang.completed);
      return {queued: true, completed: true};
      } catch (error) {
        this.status(btn, 'failed', error?.message || 'DOWNLOAD_FAILED');
        if (btn) this.toast('下载失败：' + this.friendlyError(error?.message));
        return {failed: true};
      } finally {
        activePosts.delete(status_id);
        // A single manual download (or a photo-page batch routed here) is one
        // user-visible run: offer the skipped list right after it settles.
        // The likes-batch loop marks batch:true and shows its own dialog once.
        if (!options.batch && !options.force) setTimeout(offerRedownload, 0);
      }
    },
    // Resolve 'auto' against the host page, then stamp the class on <html>.
    toast: function (text, kind = 'error') {
      let host = document.getElementById('tmd-toast');
      if (!host) {
        host = document.createElement('div');
        host.id = 'tmd-toast';
        host.className = 'tmd-toast';
        document.body.appendChild(host);
      }
      const item = document.createElement('div');
      item.className = 'tmd-toast-item tmd-toast-' + kind;
      item.innerHTML = icon(kind === 'success' ? 'circle-check' : kind === 'info' ? 'info' : 'circle-alert', 16) + '<span></span>';
      item.lastChild.textContent = text;
      host.appendChild(item);
      setTimeout(() => item.classList.add('show'), 10);
      setTimeout(() => {
        item.classList.remove('show');
        setTimeout(() => item.remove(), 220);
      }, 4200);
      while (host.children.length > 3) host.firstElementChild.remove();
    },
    friendlyError: function (message) {
      const text = String(message || '');
      if (/LOGIN_REQUIRED/.test(text)) return '请先登录 X 后再下载';
      if (/HTTP_429|RATE_LIMIT/i.test(text)) return '请求过于频繁，请稍后再试';
      if (/HTTP_5\d\d/.test(text)) return 'X 服务器暂时不可用，请稍后重试';
      if (/MEDIA_NOT_FOUND|TWEET_DATA_NOT_FOUND|MEDIA_URL_NOT_FOUND/.test(text)) return '没有找到可下载的媒体';
      if (/DOWNLOAD_TIMEOUT/.test(text)) return '下载超时，请重试';
      if (/EMPTY_RESPONSE/.test(text)) return '服务器返回了空文件';
      return text || '下载失败';
    },
    status: function (btn, css, title, style) {
      if (!btn) return;
      if (css) {
        btn.classList.remove('download', 'completed', 'loading', 'failed');
        btn.classList.add(css);
      }
      if (title) btn.title = title;
      if (style) btn.style.cssText = style;
    },
    settings: async function () {
      const existing = document.querySelector('.tmd-settings');
      if (existing) { existing.focus(); return; }
      const previousFocus = document.activeElement;
      const dialog = document.createElement('dialog');
      dialog.className = 'tmd-settings tmd-surface';
      dialog.setAttribute('aria-labelledby', 'tmd-settings-title');
      const el = (parent, tag, text, className) => {
        const node = document.createElement(tag);
        if (text !== undefined) node.textContent = text;
        if (className) node.className = className;
        parent.appendChild(node);
        return node;
      };
      const header = el(dialog, 'header', undefined, 'tmd-settings-header');
      const brand = el(header, 'div', undefined, 'xmd-brand');
      // Illustrated mark, inlined as a data URI so the art travels with the
      // script. If a strict CSP ever refuses it, the error handler drops back
      // to the Lucide glyph so no slot is ever left broken.
      const brandImage = (fallbackSize = 19) => {
        const img = new Image();
        img.alt = '';
        img.src = BRAND_ART;
        img.addEventListener('error', () => {
          const host = img.parentNode;
          if (!host) return;
          host.insertAdjacentHTML('afterbegin', icon('download', fallbackSize));
          img.remove();
        });
        return img;
      };
      // The dialog header wears the same pixel mark as the dock panel; only the
      // About entries use the illustration.
      el(brand, 'span', undefined, 'xmd-brand-mark').innerHTML = BRAND_X;
      const brandText = el(brand, 'div', undefined, 'xmd-brand-text');
      el(brandText, 'h2', lang.settings.title, '').id = 'tmd-settings-title';
      // Header tools: status line + the dialog actions. There is no close X —
      // 完成 commits, 取消 discards, and Esc behaves like 取消.
      const tools = el(header, 'div', undefined, 'xmd-head-tools');
      const feedback = el(tools, 'div', '', 'tmd-settings-feedback');
      feedback.setAttribute('role', 'status');
      const headActions = el(tools, 'div', undefined, 'xmd-head-actions');

      const shell = el(dialog, 'div', undefined, 'xmd-settings-shell');
      const nav = el(shell, 'nav', undefined, 'xmd-sidenav');
      const body = el(shell, 'div', undefined, 'tmd-settings-body');
      const say = text => { feedback.innerHTML = icon('info', 14) + '<span>' + text + '</span>'; };
      // Nothing is written while the dialog is open. Every control stages its
      // value in `draft`; 完成 commits the whole object, 取消 throws it away.
      const DEFAULTS = {
        download_interval: 3, photo_concurrency: 4, prefer_png: false, auto_download_on_like: true,
        like_pages: {home: true, profile: true, status: true, media: true, photo: true, likes: true, other: true},
        show_sensitive: false, stop_at_previous: true,
        stop_before_date_enabled: false, stop_before_date: '',
        consecutive_skip_limit_enabled: true, consecutive_skip_limit: 50,
        save_history: true, confirm_redownload: false, filename
      };
      const draft = {
        download_interval, photo_concurrency: Number.parseInt(GM_getValue('photo_concurrency', 4), 10) || 4,
        prefer_png, auto_download_on_like,
        like_pages: Object.assign({home: true, profile: true, status: true, media: true, photo: true, likes: true, other: true},
          GM_getValue('like_pages', {}) || {}),
        show_sensitive,
        stop_at_previous: GM_getValue('stop_at_previous', true) !== false,
        stop_before_date_enabled, stop_before_date,
        consecutive_skip_limit_enabled, consecutive_skip_limit,
        save_history: GM_getValue('save_history', true),
        confirm_redownload, filename: GM_getValue('filename', filename)
      };
      // Controls register here so 恢复默认 can push defaults back into the UI.
      const controls = [];
      const commit = async () => {
        for (const [key, value] of Object.entries(draft)) await GM_setValue(key, value);
        // Push the staged values into the live variables the runtime reads.
        // save_history / stop_at_previous / filename are read from storage at
        // the point of use, so writing them above is enough.
        download_interval = draft.download_interval;
        prefer_png = draft.prefer_png;
        auto_download_on_like = draft.auto_download_on_like;
        show_sensitive = draft.show_sensitive;
        stop_before_date_enabled = draft.stop_before_date_enabled;
        stop_before_date = draft.stop_before_date;
        consecutive_skip_limit_enabled = draft.consecutive_skip_limit_enabled;
        consecutive_skip_limit = draft.consecutive_skip_limit;
        confirm_redownload = draft.confirm_redownload;
        const sensitiveSheet = document.getElementById('xmd-sensitive-css');
        if (sensitiveSheet) sensitiveSheet.disabled = !show_sensitive;
      };
      const sections = [];
      const activate = id => {
        for (const item of sections) {
          const on = item.id === id;
          item.tab.classList.toggle('active', on);
          item.group.classList.toggle('active', on);
        }
        body.scrollTop = 0;
      };
      const section = (id, name, iconName, pinBottom = false) => {
        const tab = el(nav, 'button', undefined, 'xmd-nav-item');
        tab.type = 'button';
        tab.innerHTML = icon(iconName, 16) + '<span>' + name + '</span>';
        if (pinBottom) tab.classList.add('pin-bottom');
        const group = el(body, 'section', undefined, 'tmd-settings-section');
        const head = el(group, 'div', undefined, 'xmd-card-head');
        el(head, 'h3', name);
        tab.onclick = () => activate(id);
        sections.push({id, tab, group});
        return group;
      };
      const checkbox = (group, label, key, onChange) => {
        const row = el(group, 'label', undefined, 'tmd-settings-row');
        el(row, 'span', label);
        const input = el(row, 'input');
        input.type = 'checkbox';
        input.checked = !!draft[key];
        input.onchange = () => {
          draft[key] = input.checked;
          if (onChange) onChange(input.checked);
        };
        controls.push({key, sync: value => { input.checked = !!value; }});
        return input;
      };
      const field = (group, label, type, key) => {
        const row = el(group, 'label', undefined, 'tmd-settings-row');
        el(row, 'span', label);
        const input = el(row, 'input');
        input.type = type;
        input.value = draft[key];
        controls.push({key, sync: value => { input.value = value; }});
        return input;
      };
      const button = (group, label, handler, primary = false, iconName = '') => {
        const node = el(group, 'button', undefined, 'tmd-control' + (primary ? ' tmd-primary' : ''));
        node.type = 'button';
        node.innerHTML = (iconName ? icon(iconName, 14) : '') + '<span>' + label + '</span>';
        node.onclick = handler;
        return node;
      };

      const speed = section('speed', lang.settings.sections.speed, 'gauge');
      const interval = field(speed, lang.settings.interval, 'number', 'download_interval');
      interval.min = '1'; interval.max = '3600'; interval.step = '0.5';
      interval.onchange = () => {
        const value = normalizeDownloadInterval(interval.value);
        interval.value = value;
        draft.download_interval = value;
      };
      checkbox(speed, lang.settings.preferPng, 'prefer_png');
      // Master switch = the whole feature on/off. When off, the chips stay
      // clickable and keep their own selection, but render muted so it is clear
      // nothing triggers regardless of which pages are ticked.
      const likeMaster = checkbox(speed, lang.dialog.auto_download_on_like, 'auto_download_on_like');
      const L = lang.settings.likePages;
      const chips = el(speed, 'div', undefined, 'xmd-like-chips');
      const chipNodes = [];
      const syncMasterLook = () => {
        chips.classList.toggle('is-muted', !draft.auto_download_on_like);
      };
      for (const type of LIKE_PAGE_TYPES) {
        const chip = el(chips, 'button', undefined, 'xmd-like-chip');
        chip.type = 'button';
        chip.textContent = L[type];
        chip.setAttribute('aria-pressed', 'true');
        const applyChip = () => {
          const on = draft.like_pages[type] !== false;
          chip.classList.toggle('is-on', on);
          chip.classList.toggle('is-off', !on);
          chip.setAttribute('aria-pressed', on ? 'true' : 'false');
          chip.title = draft.auto_download_on_like === false ? L.masterOff : (on ? L.on : L.off);
        };
        chip.onclick = () => {
          draft.like_pages[type] = draft.like_pages[type] === false;
          applyChip();
        };
        chipNodes.push({type, chip, applyChip});
        applyChip();
      }
      likeMaster.addEventListener('change', () => {
        syncMasterLook();
        chipNodes.forEach(({applyChip}) => applyChip()); // refresh titles too
      });
      controls.push({key: 'auto_download_on_like', sync: value => {
        draft.auto_download_on_like = value !== false;
        syncMasterLook();
        chipNodes.forEach(({applyChip}) => applyChip());
      }});
      syncMasterLook();
      controls.push({key: 'like_pages', sync: value => {
        // Restore-defaults hands us the DEFAULTS object; mirror it then redraw.
        if (value && typeof value === 'object') Object.assign(draft.like_pages, value);
        chipNodes.forEach(({applyChip}) => applyChip());
      }});
      checkbox(speed, lang.dialog.show_sensitive, 'show_sensitive');

      const naming = section('naming', lang.settings.sections.naming, 'file-text');
      const pattern = el(naming, 'textarea');
      pattern.setAttribute('aria-label', lang.dialog.pattern);
      pattern.value = draft.filename;
      pattern.rows = 3;
      const preview = el(naming, 'div', undefined, 'xmd-preview');
      const previewName = () => {
        const sample = {'user-name':lang.settings.sampleUser,'user-id':'example','status-id':'1234567890',
          'full-text':lang.settings.sampleText,'file-type':'photo','file-name':'ABC123','file-ext':'jpg'};
        const stem = String(pattern.value || '')
          .replace(/{([^{}:]+)(:[^{}]+)?}/g, (match, key, format) => {
            if (key === 'date-time' || key === 'date-time-local') {
              return format ? TMD.formatDate('2024-05-06T07:08:09Z', format.slice(1), key === 'date-time-local') : '20240506-150809';
            }
            return sample[key] ?? '';
          })
          .replace(/[\\/|<>*?:"\x00-\x1f]/g, '_').replace(/[. ]+$/, '').trim();
        preview.innerHTML = icon('file-text', 15) + '<span>' + lang.settings.preview + (stem || '1234567890') + (pattern.value.includes('{file-ext}') ? '' : '.jpg') + '</span>';
      };
      const updatePattern = () => { draft.filename = pattern.value; previewName(); };
      pattern.oninput = updatePattern;
      controls.push({key: 'filename', sync: value => { pattern.value = value; previewName(); }});
      previewName();
      const presets = el(naming, 'div', undefined, 'tmd-settings-actions');
      for (const [label, value] of [
        [lang.settings.presets.default, filename],
        [lang.settings.presets.simple, '{user-name}-{date-time:YYYYMMDD}-{status-id}'],
        [lang.settings.presets.authorTime, '{user-id}-{date-time:YYYYMMDD-HHmmss}-{status-id}'],
        [lang.settings.presets.dateOnly, '{date-time:YYYYMMDD-HHmmss}']
      ]) {
        button(presets, label, () => { pattern.value = value; updatePattern(); });
      }
      const tags = el(naming, 'div', undefined, 'tmd-settings-actions');
      for (const tag of ['user-name', 'user-id', 'status-id', 'date-time', 'full-text', 'file-type', 'file-name', 'file-ext']) {
        button(tags, '{' + tag + '}', () => {
          pattern.setRangeText('{' + tag + '}', pattern.selectionStart, pattern.selectionEnd, 'end');
          pattern.focus(); updatePattern();
        });
      }

      const filters = section('filters', lang.settings.sections.filters, 'list-filter');
      const photoConc = field(filters, lang.settings.photoConcurrency, 'number', 'photo_concurrency');
      photoConc.min = '1'; photoConc.max = '10'; photoConc.step = '1';
      photoConc.onchange = () => {
        const value = Math.max(1, Math.min(10, Number.parseInt(photoConc.value, 10) || 4));
        photoConc.value = value;
        draft.photo_concurrency = value;
      };
      checkbox(filters, lang.settings.stopAtPrevious, 'stop_at_previous');
      // Each value field shares a row with the switch that enables it, so the
      // two controls read as one setting instead of two unrelated rows.
      const inlineField = (label, toggleKey, fieldKey, type, normalize) => {
        const row = el(filters, 'label', undefined, 'tmd-settings-row');
        el(row, 'span', label);
        const input = el(row, 'input');
        input.type = type;
        const toggle = el(row, 'input');
        toggle.type = 'checkbox';
        const apply = () => {
          input.disabled = !toggle.checked;
          const value = normalize(input.value);
          input.value = value;
          draft[fieldKey] = value;
          draft[toggleKey] = toggle.checked;
        };
        controls.push({key: fieldKey, sync: value => { input.value = normalize(value); }});
        controls.push({key: toggleKey, sync: value => { toggle.checked = !!value; input.disabled = !value; }});
        input.value = normalize(draft[fieldKey]);
        toggle.checked = !!draft[toggleKey];
        input.onchange = apply;
        toggle.onchange = apply;
        apply();
        return input;
      };
      const date = inlineField(lang.dialog.stop_before_date, 'stop_before_date_enabled',
        'stop_before_date', 'date', normalizeStopBeforeDate);
      const limit = inlineField(lang.dialog.consecutive_skip_limit, 'consecutive_skip_limit_enabled',
        'consecutive_skip_limit', 'number', normalizeConsecutiveSkipLimit);
      limit.min = '1'; limit.step = '1';

      const records = section('records', lang.settings.sections.records, 'database');
      checkbox(records, lang.dialog.save_history, 'save_history');
      checkbox(records, lang.settings.confirmRedownload, 'confirm_redownload');
      const recordActions = el(records, 'div', undefined, 'tmd-settings-actions');
      button(recordActions, lang.dialog.export_history, () => {
        const statusIds = [...new Set(history.map(String).filter(id => /^\d+$/.test(id)))];
        const url = URL.createObjectURL(new Blob([JSON.stringify({format: 'x-media-download-history', version: 1,
          exportedAt: new Date().toISOString(), statusIds}, null, 2)], {type: 'application/json'}));
        const link = el(document.body, 'a');
        link.href = url; link.download = `x-media-download-history-${new Date().toISOString().slice(0, 10)}.json`;
        link.click(); link.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000);
        say(lang.dialog.history_exported.replace('{count}', statusIds.length));
      }, false, 'download');
      const file = el(records, 'input');
      file.type = 'file'; file.accept = 'application/json,.json'; file.hidden = true;
      button(recordActions, lang.dialog.import_history, () => file.click(), false, 'folder-open');
      file.onchange = async () => {
        if (!file.files?.[0]) return;
        try {
          const payload = JSON.parse(await file.files[0].text());
          const imported = Array.isArray(payload) ? payload : payload?.statusIds || payload?.download_history;
          if (!Array.isArray(imported)) throw new Error('INVALID_HISTORY_FILE');
          const old = new Set(history);
          const merged = await TMD.storage(imported);
          history = [...new Set([...history, ...merged])];
          const added = history.filter(id => !old.has(id)).length;
          TMD.history.changed();
          say(lang.dialog.history_imported.replace('{count}', added));
        } catch (error) { say(lang.dialog.history_import_failed); }
        finally { file.value = ''; }
      };
      button(recordActions, lang.settings.clearHistory, async () => {
        if (!confirm(lang.dialog.clear_confirm)) return;
        try {
          const clear = storageChain.then(async () => {
            await GM_setValue('download_history', []);
            history = []; completedMedia.clear();
          });
          storageChain = clear.catch(() => {});
          await clear;
          TMD.history.changed();
          say(lang.settings.historyCleared);
        } catch (error) { say(lang.settings.clearFailed + error.message); }
      }, false, 'trash-2');

      // Diagnostics page: shows what the download callbacks actually saw, so
      // byte-level progress and the like-click trace can be checked in-app.
      const diagnostics = section('diagnostics', lang.settings.sections.diagnostics, 'circle-alert');
      const D = lang.settings.diagnostics;
      const diagTable = el(diagnostics, 'div', undefined, 'xmd-diag-table');
      const diagVerdict = el(diagnostics, 'div', undefined, 'xmd-diag-verdict');
      const diagText = el(diagnostics, 'textarea');
      diagText.readOnly = true;
      diagText.rows = 8;
      diagText.setAttribute('aria-label', D.copyLabel);
      const diagActions = el(diagnostics, 'div', undefined, 'tmd-settings-actions');
      button(diagActions, D.refresh, () => { renderDiag(); say(D.refreshed); }, false, 'rotate-ccw');
      button(diagActions, D.copy, () => {
        diagText.value = buildDiagReport();
        diagText.focus(); diagText.select();
        let ok = false;
        try { ok = document.execCommand('copy'); } catch (_) {}
        if (!ok && navigator.clipboard?.writeText) {
          navigator.clipboard.writeText(diagText.value).then(() => say(D.copied), () => say(D.copyFailed));
        } else say(ok ? D.copied : D.copyFailed);
      }, false, 'clipboard-list');
      button(diagActions, D.clear, () => { this.downloader.diagClear(); renderDiag(); say(D.cleared); }, false, 'trash-2');

      // Objective speed straight from the event log timestamps and loaded bytes.
      // Deliberately independent of the live EMA rate, so the two can be compared.
      const humanRate = n => {
        if (!n || n <= 0) return '-';
        const units = ['B/s', 'KB/s', 'MB/s', 'GB/s'];
        let v = n, i = 0;
        while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
        return (v >= 100 ? v.toFixed(0) : v.toFixed(1)).replace(/\.0$/, '') + ' ' + units[i];
      };
      const humanSize = n => {
        if (!n || n <= 0) return '-';
        const units = ['B', 'KB', 'MB', 'GB'];
        let v = n, i = 0;
        while (v >= 1024 && i < units.length - 1) { v /= 1024; i++; }
        return (v >= 100 ? v.toFixed(0) : v.toFixed(1)).replace(/\.0$/, '') + ' ' + units[i];
      };
      const measureLogSpeed = events => {
        const pts = events.filter(e => e.kind === 'progress' && typeof e.loaded === 'number' && typeof e.at === 'number')
          .map(e => ({at: e.at, loaded: e.loaded}));
        if (pts.length < 2) return null;
        const first = pts[0], last = pts[pts.length - 1];
        const span = last.at - first.at;
        const bytes = last.loaded - first.loaded;
        const overall = span > 0 && bytes > 0 ? bytes * 1000 / span : null;
        const cutoff = last.at - 1500;
        const recent = pts.filter(p => p.at >= cutoff);
        let recentRate = null;
        if (recent.length >= 2) {
          const rSpan = recent[recent.length - 1].at - recent[0].at;
          const rBytes = recent[recent.length - 1].loaded - recent[0].loaded;
          if (rSpan > 0 && rBytes > 0) recentRate = rBytes * 1000 / rSpan;
        }
        return {overall, recentRate, bytes, span, count: pts.length};
      };
      // Authoritative speed: bytes actually transferred over the whole wall-clock
      // span of one transfer. Immune to progress-event batching/coalescing.
      const wallSpeed = () => {
        const list = this.downloader.diagTiming();
        if (!list.length) return null;
        const t = list[0];
        const ms = (t.finishAt || Date.now()) - t.startAt;
        const bytes = t.bytes || t.total || 0;
        if (ms <= 0 || bytes <= 0) return null;
        return {bytes, ms, rate: bytes * 1000 / ms,
          name: t.name, total: t.total, ok: t.ok, done: !!t.finishAt};
      };

      const buildDiagReport = () => {
        const events = this.downloader.diagEvents();
        const m = measureLogSpeed(events);
        const w = wallSpeed();
        const summary = 'wall-speed: ' + (w ? humanRate(w.rate) + ' (' + humanSize(w.bytes) + ' / ' +
          (w.ms / 1000).toFixed(2) + 's, ' + (w.done ? 'done' : 'ongoing') + ')' : '-') +
          ' | log-speed(unreliable): overall=' + (m && m.overall ? humanRate(m.overall) : '-') +
          ' | samples=' + (m ? m.count : 0);
        const lines = ['X Media Suite · Download diagnostics',
          'time: ' + new Date().toISOString(),
          'version: ' + SCRIPT_VERSION,
          'events: ' + events.length, summary,
          w ? 'transfer: name=' + w.name + ' | total=' + w.total + ' | bytes=' + w.bytes +
            ' | start=' + new Date(Date.now() - w.ms).toISOString() + ' | elapsed=' + (w.ms / 1000).toFixed(2) + 's' : '',
          'like-trace: ' + this.downloader.diagLike().map(x =>
            new Date(x.at).toISOString().slice(11, 23) + ' ' + x.step).join(' -> '),
          ''];
        events.forEach((e, i) => {
          const fields = ['at=' + new Date(e.at).toISOString(), 'kind=' + e.kind];
          if (e.where) fields.push('source=' + e.where);
          if (e.mode) fields.push('mode=' + e.mode);
          if (e.scriptHandler) fields.push('handler=' + e.scriptHandler);
          if (e.useBlobSave !== undefined) fields.push('useBlobSave=' + e.useBlobSave);
          if (e.shape) fields.push('shape=' + e.shape);
          if (e.keys) fields.push('keys=[' + e.keys.join(',') + ']');
          if (e.loaded !== undefined && e.loaded !== null) fields.push('loaded=' + e.loaded);
          if (e.total !== undefined && e.total !== null) fields.push('total=' + e.total);
          if (e.lengthComputable !== undefined) fields.push('lengthComputable=' + e.lengthComputable);
          if (e.name) fields.push('name=' + e.name);
          if (e.ok !== undefined) fields.push('ok=' + e.ok);
          if (e.error) fields.push('error=' + e.error);
          lines.push('#' + (i + 1) + ' ' + fields.join(' | '));
        });
        return lines.join('\n');
      };
      const renderDiag = () => {
        const events = this.downloader.diagEvents();
        const progress = events.filter(e => e.kind === 'progress');
        const bytes = progress.filter(e => e.loaded !== null || e.total !== null);
        diagTable.replaceChildren();
        const addRow = (k, v) => {
          const row = el(diagTable, 'div', undefined, 'xmd-about-row');
          el(row, 'span', k, 'xmd-about-key');
          el(row, 'span', v, 'xmd-about-val');
        };
        addRow(D.eventCount, String(events.length));
        addRow(D.progressCount, String(progress.length));
        addRow(D.byteFields, String(bytes.length));
        const env = events.find(e => e.kind === 'start') || events[0];
        if (env) {
          addRow('downloadMode', String(env.mode || 'unknown'));
          addRow('scriptHandler', String(env.scriptHandler || 'unknown'));
          addRow('useBlobSave', String(!!env.useBlobSave));
        }
        const source = progress.find(e => e.where) || {};
        addRow('source', String(source.where || '-'));
        addRow('loaded', source.loaded === null || source.loaded === undefined ? '-' : String(source.loaded));
        addRow('total', source.total === null || source.total === undefined ? '-' : String(source.total));
        addRow('lengthComputable', source.lengthComputable === undefined ? '-' : String(source.lengthComputable));
        addRow('keys', source.keys ? source.keys.join(', ') : '-');
        const w = wallSpeed();
        addRow(D.wallSpeed, w ? humanRate(w.rate) + (w.done ? '' : ' (进行中)') : '-');
        addRow(D.wallBytes, w ? humanSize(w.bytes) + ' / ' + (w.ms / 1000).toFixed(2) + 's' : '-');
        const m = measureLogSpeed(events);
        addRow(D.logOverall, m && m.overall ? humanRate(m.overall) + ' (不可靠)' : '-');
        addRow(D.logRecent, m && m.recentRate ? humanRate(m.recentRate) + ' (不可靠)' : '-');
        addRow(D.logWindow, m ? humanSize(m.bytes) + ' / ' + (m.span / 1000).toFixed(2) + 's' : '-');
        let verdict;
        if (!events.length) verdict = D.verdictNone;
        else if (!progress.length) verdict = D.verdictNoProgress;
        else if (!bytes.length) verdict = D.verdictNoBytes;
        else verdict = D.verdictBytes;
        diagVerdict.dataset.verdict = bytes.length && progress.length ? 'ok' : 'wait';
        diagVerdict.textContent = verdict;
        diagText.value = buildDiagReport();
      };
      renderDiag();

      // About sits at the foot of the rail. Its tab carries the app art rather
      // than a line glyph, so the icon there has to replace the default markup.
      const about = section('about', lang.settings.sections.about, 'info', true);
      // The rail already labels this panel, so the card skips its own heading
      // and opens straight on the identity block.
      about.querySelector('.xmd-card-head').remove();
      const aboutTab = sections[sections.length - 1].tab;
      aboutTab.innerHTML = '';
      el(aboutTab, 'span', undefined, 'xmd-nav-art').appendChild(brandImage(14));
      el(aboutTab, 'span', lang.settings.sections.about);

      const hero = el(about, 'div', undefined, 'xmd-about-hero');
      // The avatar doubles as the author's profile link: hovering lays a scrim
      // with a circled alert glyph over the art so the target is discoverable.
      const heroArt = el(hero, AUTHOR_GITHUB ? 'a' : 'span', undefined, 'xmd-about-art');
      heroArt.appendChild(brandImage(24));
      el(heroArt, 'span', undefined, 'xmd-about-art-hint').innerHTML = icon('circle-alert', 22);
      if (AUTHOR_GITHUB) {
        heroArt.href = AUTHOR_GITHUB;
        heroArt.target = '_blank';
        heroArt.rel = 'noopener noreferrer';
        heroArt.title = lang.settings.about.openGithub;
        heroArt.setAttribute('aria-label', lang.settings.about.openGithub);
      }
      const heroText = el(hero, 'div', undefined, 'xmd-about-text');
      el(heroText, 'h4', 'X 媒体下载套件');
      const fact = (key, value) => {
        const row = el(about, 'div', undefined, 'xmd-about-row');
        el(row, 'span', key, 'xmd-about-key');
        el(row, 'span', value, 'xmd-about-val');
      };
      fact(lang.settings.about.author, '糖心月');
      fact(lang.settings.about.version, 'v' + SCRIPT_VERSION);
      fact(lang.settings.about.license, 'MIT');
      fact(lang.settings.about.sites, 'x.com / twitter.com');

      const finish = () => { dialog.close(); };
      button(headActions, lang.settings.restore, () => {
        if (!confirm(lang.settings.restoreConfirm)) return;
        Object.assign(draft, DEFAULTS);
        for (const control of controls) control.sync(draft[control.key]);
        date.disabled = !draft.stop_before_date_enabled;
        limit.disabled = !draft.consecutive_skip_limit_enabled;
        say(lang.settings.restoreDone);
      }, false, 'rotate-ccw');
      button(headActions, lang.settings.cancel, finish);
      let committing = false;
      const done = button(headActions, lang.settings.done, async () => {
        if (committing) return;
        committing = true;
        done.disabled = true;
        try {
          await commit();
          dialog.close();
        } catch (error) {
          committing = false;
          done.disabled = false;
          say(lang.settings.saveFailed + (error.message || error));
        }
      }, true, 'check');
      // showModal() makes the page inert but Chrome still forwards wheel events
      // to the document behind the dialog. Freeze both scroll roots while open,
      // and pad for the removed scrollbar so the page does not jump sideways.
      const root = document.documentElement;
      const page = document.body;
      const prevRootOverflow = root.style.overflow;
      const prevPageOverflow = page.style.overflow;
      const prevPadRight = root.style.paddingRight;
      const scrollbar = Math.max(0, window.innerWidth - root.clientWidth);
      root.style.overflow = 'hidden';
      page.style.overflow = 'hidden';
      if (scrollbar > 0) {
        root.style.paddingRight = ((parseFloat(prevPadRight) || 0) + scrollbar) + 'px';
      }
      dialog.addEventListener('close', () => {
        root.style.overflow = prevRootOverflow;
        page.style.overflow = prevPageOverflow;
        root.style.paddingRight = prevPadRight;
        dialog.remove();
        if (previousFocus?.isConnected) previousFocus.focus({preventScroll: true});
      }, {once: true});
      document.body.appendChild(dialog);
      activate(sections[0].id);
      dialog.showModal();
      done.focus();
    },
    acquireApiSlot: function(signal, notify = () => {}) {
      const job = apiStartChain.then(async () => {
        // Claim the slot inside a shared gate; recheck server cooldowns after every wake.
        while (nextFetchAt > Date.now()) {
          const wait = nextFetchAt - Date.now();
          if (wait > 5000) notify(`接口限流等待：${Math.ceil(wait / 1000)} 秒，可随时停止`);
          if (signal) await this.waitForBatch(wait, signal);
          else await this.delay(wait);
        }
        if (signal?.aborted) throw new DOMException('Stopped', 'AbortError');
        nextFetchAt = Date.now() + 1000;
      });
      apiStartChain = job.catch(() => {});
      return job;
    },
    fetchJson: function (status_id, signal) {
      const job = fetchChain.then(async () => {
        for (let attempt = 0; ; attempt++) {
          if (signal?.aborted) throw new DOMException('Stopped', 'AbortError');
          try { return await this.fetchJsonOnce(status_id, signal); }
          catch (error) {
            if (signal?.aborted || attempt >= 2 || !error.retryable) throw error;
            if (signal) await this.waitForBatch(1000 * 2 ** attempt, signal);
            else await this.delay(1000 * 2 ** attempt);
          }
        }
      });
      fetchChain = job.catch(() => {});
      return job;
    },
    fetchJsonOnce: async function (status_id, signal) {
      await this.acquireApiSlot(signal);
      let base_url = `https://${host}/i/api/graphql/2ICDjqPd81tulZcYrtpTuQ/TweetResultByRestId`;
      let variables = {
       // "focalTweetId":status_id,
        "tweetId":status_id,
        "with_rux_injections":false,
        "includePromotedContent":true,
        "withCommunity":true,
        "withQuickPromoteEligibilityTweetFields":true,
        "withBirdwatchNotes":true,
        "withVoice":true,
        "withV2Timeline":true
      };
      let features = {
"articles_preview_enabled":true,
"c9s_tweet_anatomy_moderator_badge_enabled":true,
"communities_web_enable_tweet_community_results_fetch":false,
"creator_subscriptions_quote_tweet_preview_enabled":false,
"creator_subscriptions_tweet_preview_api_enabled":false,
"freedom_of_speech_not_reach_fetch_enabled":true,
"graphql_is_translatable_rweb_tweet_is_translatable_enabled":true,
"longform_notetweets_consumption_enabled":false,
"longform_notetweets_inline_media_enabled":true,
"longform_notetweets_rich_text_read_enabled":false,
"premium_content_api_read_enabled":false,
"profile_label_improvements_pcf_label_in_post_enabled":true,
"responsive_web_edit_tweet_api_enabled":false,
"responsive_web_enhance_cards_enabled":false,
"responsive_web_graphql_exclude_directive_enabled":false,
"responsive_web_graphql_skip_user_profile_image_extensions_enabled":false,
"responsive_web_graphql_timeline_navigation_enabled":false,
"responsive_web_grok_analysis_button_from_backend":false,
"responsive_web_grok_analyze_button_fetch_trends_enabled":false,
"responsive_web_grok_analyze_post_followups_enabled":false,
"responsive_web_grok_image_annotation_enabled":false,
"responsive_web_grok_share_attachment_enabled":false,
"responsive_web_grok_show_grok_translated_post":false,
"responsive_web_jetfuel_frame":false,
"responsive_web_media_download_video_enabled":false,
"responsive_web_twitter_article_tweet_consumption_enabled":true,
"rweb_tipjar_consumption_enabled":true,
"rweb_video_screen_enabled":false,
"standardized_nudges_misinfo":true,
"tweet_awards_web_tipping_enabled":false,
"tweet_with_visibility_results_prefer_gql_limited_actions_policy_enabled":true,
"tweetypie_unmention_optimization_enabled":false,
"verified_phone_label_enabled":false,
"view_counts_everywhere_api_enabled":true,
};
      let url = base_url + '?' + new URLSearchParams({variables: JSON.stringify(variables), features: JSON.stringify(features)});
      let cookies = this.getCookie();
      let headers = {
        'authorization': 'Bearer AAAAAAAAAAAAAAAAAAAAANRILgAAAAAAnNwIzUejRCOuH5E6I8xnZz4puTs%3D1Zv7ttfk8LF81IUq16cHjhLTvJu4FA33AGWWjCpTnA',
        'x-twitter-active-user': 'yes',
        'x-twitter-client-language': cookies.lang || 'en',
        'x-csrf-token': cookies.ct0
      };
      if (!cookies.ct0) throw new Error('LOGIN_REQUIRED');
      if (cookies.ct0.length === 32 && cookies.gt) headers['x-guest-token'] = cookies.gt;
      const controller = new AbortController();
      const abort = () => controller.abort();
      signal?.addEventListener('abort', abort, {once: true});
      if (signal?.aborted) abort();
      const timer = setTimeout(abort, 30000);
      try {
        const response = await fetch(url, {headers, signal: controller.signal, credentials: 'include'});
        if (!response.ok) {
          const error = new Error('HTTP_' + response.status);
          error.retryable = response.status === 429 || response.status >= 500;
          if (response.status === 429) {
            const value = response.headers.get('retry-after');
            const reset = Number(response.headers.get('x-rate-limit-reset')) * 1000;
            const retryAt = value ? (Number.isFinite(Number(value)) ? Date.now() + Number(value) * 1000 : Date.parse(value)) : reset;
            nextFetchAt = Math.max(nextFetchAt, Number.isFinite(retryAt) && retryAt > Date.now() ? retryAt : Date.now() + 60000);
          }
          throw error;
        }
        const data = await response.json();
        const result = data.data?.tweetResult?.result;
        if (!result) throw new Error(data.errors?.[0]?.message || 'TWEET_DATA_NOT_FOUND');
        return result.tweet || result;
      } catch (error) {
        if (error.name === 'AbortError' || error instanceof TypeError) error.retryable = true;
        throw error;
      } finally { clearTimeout(timer); signal?.removeEventListener('abort', abort); }
    },
    getCookie: function (name) {
      let cookies = {};
      document.cookie.split(';').filter(n => n.indexOf('=') > 0).forEach(n => {
        n.replace(/^([^=]+)=(.+)$/, (match, name, value) => {
          cookies[name.trim()] = value.trim();
        });
      });
      return name ? cookies[name] : cookies;
    },
    storage: function (value) {
      const job = storageChain.then(async () => {
        const stored = await GM_getValue('download_history', []);
        const data = Array.isArray(stored) ? stored : [];
        const merged = [...new Set([...data, ...(value ? (Array.isArray(value) ? value : [value]) : [])]
          .map(String).filter(id => /^\d+$/.test(id)))];
        if (value) await GM_setValue('download_history', merged);
        return merged;
      });
      storageChain = job.catch(() => {});
      return job;
    },
    storage_obsolete: function (is_remove) {
      let data;
      try { data = JSON.parse(localStorage.getItem('history') || '[]'); } catch { data = []; }
      if (!Array.isArray(data)) data = [];
      if (is_remove) localStorage.removeItem('history');
      else return data;
    },
    formatDate: function (i, o, tz) {
      let d = new Date(i);
      if (tz) d.setMinutes(d.getMinutes() - d.getTimezoneOffset());
      let m = ['JAN','FEB','MAR','APR','MAY','JUN','JUL','AUG','SEP','OCT','NOV','DEC'];
      let v = {
        YYYY: d.getUTCFullYear().toString(),
        YY: d.getUTCFullYear().toString(),
        MM: d.getUTCMonth() + 1,
        MMM: m[d.getUTCMonth()],
        DD: d.getUTCDate(),
        hh: d.getUTCHours(),
        mm: d.getUTCMinutes(),
        ss: d.getUTCSeconds(),
        h2: d.getUTCHours() % 12,
        ap: d.getUTCHours() < 12 ? 'AM' : 'PM'
      };
      return o.replace(/(YY(YY)?|MMM?|DD|hh|mm|ss|h2|ap)/g, n => ('0' + v[n]).substr(-n.length));
    },
    // --- History bridge: shared between the settings dialog and download panel ---
    history: {
      has: id => Array.isArray(history) && history.includes(String(id)),
      all: () => (Array.isArray(history) ? history.slice() : []),
      changed: () => document.dispatchEvent(new Event('xmd-history-changed')),
      add: async function (id) {
        const value = String(id);
        if (!/^\d+$/.test(value) || history.includes(value)) return false;
        const job = storageChain.then(async () => {
          const stored = await GM_getValue('download_history', []);
          const data = Array.isArray(stored) ? stored : [];
          const merged = [...new Set([...data, value].map(String).filter(x => /^\d+$/.test(x)))];
          await GM_setValue('download_history', merged);
          history = merged;
        });
        storageChain = job.catch(() => {});
        await job;
        this.changed();
        return true;
      },
      remove: async function (id) {
        const value = String(id);
        if (!history.includes(value)) return false;
        const job = storageChain.then(async () => {
          const next = history.filter(x => x !== value);
          await GM_setValue('download_history', next);
          history = next;
        });
        storageChain = job.catch(() => {});
        await job;
        this.changed();
        return true;
      }
    },
    // Persistent file-level download records: the panel reads from here so its
    // history survives reloads, unlike the in-memory task map.
    records: (function () {
      // One bucket per calendar day instead of a single array: a batch only ever
      // rewrites TODAY's bucket, so writing stays cheap no matter how much
      // history accumulates. The index lists the days that exist, newest first.
      const DAY_PREFIX = 'download_records_';
      const INDEX_KEY = 'download_records_index';
      const LEGACY_KEY = 'download_records'; // single-array format used before 1.2
      const cache = new Map();
      const loadedDays = new Set();
      const dirtyDays = new Set();
      const probeCache = new Map(); // url -> bytes, from Content-Length HEAD
      const probing = new Set();
      const probeWaiters = new Map(); // url -> Set<callback> (rows rebuilt on each render)
      let index = null;         // ['YYYY-MM-DD', ...] newest first
      let loaded = false, flushTimer = null, indexDirty = false, writeFails = 0;
      const keyOf = r => String(r.postId || 'x') + '|' + String(r.index || 0) + '|' + String(r.name || '');
      const dayOf = ts => {
        const d = new Date(Number(ts) || Date.now());
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
      };
      const saveIndex = () => {
        indexDirty = false;
        try { GM_setValue(INDEX_KEY, index); } catch (_) { writeFails++; }
      };
      const flush = () => {
        flushTimer = null;
        if (indexDirty) saveIndex();
        for (const day of Array.from(dirtyDays)) {
          dirtyDays.delete(day);
          const rows = Array.from(cache.values())
            .filter(r => dayOf(r.createdAt) === day)
            .sort((a, b) => (a.updatedAt || 0) - (b.updatedAt || 0));
          try { GM_setValue(DAY_PREFIX + day, rows); } catch (_) { writeFails++; }
        }
      };
      const schedule = () => { if (!flushTimer) flushTimer = setTimeout(flush, 250); };
      // Pull one day's bucket into the cache (idempotent). A day holds at most a
      // few hundred records, so this stays cheap.
      const ensureDay = day => {
        if (!day || loadedDays.has(day)) return;
        loadedDays.add(day);
        try {
          const stored = GM_getValue(DAY_PREFIX + day, []);
          (Array.isArray(stored) ? stored : []).forEach(r => {
            if (!r || !r.name) return;
            // Tasks still "running" when the page closed are stale: mark them
            // interrupted so they never show as permanently active.
            if (['running', 'queued', 'retrying'].includes(r.state)) {
              r.state = 'failed';
              r.error = r.error || '页面关闭时未完成';
            }
            cache.set(keyOf(r), r);
          });
        } catch (_) {}
      };
      const ensureIndex = () => {
        if (index) return;
        index = [];
        try {
          const stored = GM_getValue(INDEX_KEY, null);
          if (Array.isArray(stored)) index = stored.filter(d => typeof d === 'string');
        } catch (_) {}
      };
      return {
        keyOf,
        dayOf,
        load: function () {
          if (loaded) return;
          loaded = true;
          ensureIndex();
          // One-time migration of the old single-array ledger. Every bucket is
          // written BEFORE the legacy key is cleared, so an interrupted
          // migration cannot lose history.
          try {
            const legacy = GM_getValue(LEGACY_KEY, null);
            if (Array.isArray(legacy) && legacy.length) {
              const buckets = new Map();
              legacy.forEach(r => {
                if (!r || !r.name) return;
                if (['running', 'queued', 'retrying'].includes(r.state)) {
                  r.state = 'failed';
                  r.error = r.error || '页面关闭时未完成';
                }
                const day = dayOf(r.createdAt);
                if (!buckets.has(day)) buckets.set(day, []);
                buckets.get(day).push(r);
              });
              buckets.forEach((rows, day) => {
                try {
                  const existing = GM_getValue(DAY_PREFIX + day, []);
                  const merged = new Map();
                  (Array.isArray(existing) ? existing : []).forEach(r => merged.set(keyOf(r), r));
                  rows.forEach(r => merged.set(keyOf(r), r));
                  GM_setValue(DAY_PREFIX + day, Array.from(merged.values()));
                  if (!index.includes(day)) index.push(day);
                } catch (_) { writeFails++; }
              });
              index.sort().reverse();
              saveIndex();
              try { GM_setValue(LEGACY_KEY, []); } catch (_) {}
              buckets.forEach((rows, day) => {
                loadedDays.add(day);
                rows.forEach(r => cache.set(keyOf(r), r));
              });
            }
          } catch (_) {}
          // Materialise the newest days so the panel has content immediately.
          this.ensureRecent(7);
        },
        // Load the newest `n` day buckets (idempotent).
        ensureRecent: function (n) {
          ensureIndex();
          index.slice(0, Math.max(0, n)).forEach(day => ensureDay(day));
        },
        dayCount: function () { ensureIndex(); return index.length; },
        writeFailures: function () { return writeFails; },
        remember: function (record) {
          this.load();
          const day = dayOf(record.createdAt);
          ensureDay(day); // never rewrite a bucket we have not fully read
          cache.set(keyOf(record), {
            name: record.name, url: record.url, postId: record.postId, author: record.author,
            index: record.index, total: record.total, type: record.type, tweetUrl: record.tweetUrl,
            state: record.state, error: record.error || '',
            // Which pipeline wrote this: photo path (fetchImage, needs `native`)
            // or the GM_download path. Retry must use the same one.
            source: record.source || '', native: record.native || '',
            size: Number(record.size) || 0,
            createdAt: record.createdAt, updatedAt: record.updatedAt
          });
          if (!index.includes(day)) { index.push(day); index.sort().reverse(); indexDirty = true; }
          dirtyDays.add(day);
          schedule();
        },
        forget: function (key) {
          this.load();
          const record = cache.get(key);
          if (!record) return;
          cache.delete(key);
          dirtyDays.add(dayOf(record.createdAt));
          schedule();
        },
        setSize: function (key, size) {
          this.load();
          const record = cache.get(key);
          if (!record || !size || record.size) return;
          record.size = size;
          dirtyDays.add(dayOf(record.createdAt));
          schedule();
        },
        // Fallback file size for records that never reported live bytes (e.g.
        // a completed download from an earlier session): one cached HEAD per URL.
        // Live downloads get their size straight from onprogress.total.
        probeSize: function (url, onSize) {
          if (!url) return;
          if (probeCache.has(url)) { const hit = probeCache.get(url); if (hit > 0) onSize(hit); return; }
          // The panel rebuilds every row on each render, so a URL may be requested
          // again while its HEAD is in flight. Queue the callback instead of
          // dropping it, otherwise the rebuilt row never receives the result.
          if (probing.has(url)) {
            if (!probeWaiters.has(url)) probeWaiters.set(url, new Set());
            probeWaiters.get(url).add(onSize);
            return;
          }
          probing.add(url);
          const done = size => {
            probing.delete(url);
            const waiters = probeWaiters.get(url);
            probeWaiters.delete(url);
            if (size > 0) {
              probeCache.set(url, size);
              onSize(size);
              if (waiters) waiters.forEach(fn => { try { fn(size); } catch (_) {} });
              // Existing row nodes may have been rebuilt mid-probe; re-render so
              // the fresh nodes pick the cached size up.
              document.dispatchEvent(new Event('xmd-size-ready'));
            }
          };
          try {
            if (typeof GM_xmlhttpRequest === 'function') {
              GM_xmlhttpRequest({method: 'HEAD', url, anonymous: true,
                onload: response => {
                  const match = /content-length:\s*(\d+)/i.exec(response.responseHeaders || '');
                  done(match ? Number(match[1]) : 0);
                },
                onerror: () => done(0), ontimeout: () => done(0)});
            } else {
              fetch(url, {method: 'HEAD', mode: 'cors'})
                .then(r => done(Number(r.headers.get('content-length') || 0)))
                .catch(() => done(0));
            }
          } catch (_) { done(0); }
        },
        // Clears across EVERY day bucket, not just the ones currently loaded.
        // Runs bucket-by-bucket so an old day's untouched rows are never lost.
        clear: function (states) {
          this.load();
          ensureIndex();
          let changed = false;
          for (const day of index) {
            let rows;
            try { rows = GM_getValue(DAY_PREFIX + day, []); } catch (_) { continue; }
            if (!Array.isArray(rows) || !rows.length) continue;
            const kept = rows.filter(r => {
              const drop = states.includes(r.state);
              if (drop) changed = true;
              return !drop;
            });
            if (kept.length === rows.length) continue;
            try { GM_setValue(DAY_PREFIX + day, kept); } catch (_) { writeFails++; continue; }
            // Mirror the change into the cache too.
            rows.forEach(r => { if (states.includes(r.state)) cache.delete(keyOf(r)); });
            // Drop the day from the index once its bucket is empty, otherwise
            // "load older days" would keep counting phantom days.
            if (!kept.length) {
              const at = index.indexOf(day);
              if (at >= 0) index.splice(at, 1);
              try { GM_setValue(DAY_PREFIX + day, []); } catch (_) {}
            }
          }
          if (changed) { indexDirty = true; schedule(); }
          return changed;
        },
        // Another tab wrote to storage: drop the day caches so the next read
        // picks up its changes. Kept cheap — only invalidates, never re-renders.
        invalidate: function (changedKey) {
          ensureIndex();
          if (changedKey === INDEX_KEY) {
            index = null;
            ensureIndex();
            return;
          }
          if (typeof changedKey === 'string' && changedKey.startsWith(DAY_PREFIX)) {
            const day = changedKey.slice(DAY_PREFIX.length);
            if (!loadedDays.has(day)) return; // not cached here, nothing stale
            // Remove this day's rows from the cache, then reload them.
            for (const [k, r] of cache) {
              if (dayOf(r.createdAt) === day) cache.delete(k);
            }
            loadedDays.delete(day);
            ensureDay(day);
            if (index && !index.includes(day)) { index.push(day); index.sort().reverse(); }
          }
        },
        // Cross-tab claim: a short lease stored under one key so two tabs cannot
        // start the same file at the same time. Returns false when another tab
        // holds a live lease. Expired leases are treated as free.
        claim: function (key, leaseMs = 120000) {
          const CLAIMS = 'download_claims';
          const now = Date.now();
          let claims = {};
          try { claims = GM_getValue(CLAIMS, {}) || {}; } catch (_) {}
          // Drop expired entries so the map cannot grow forever.
          let pruned = false;
          for (const k of Object.keys(claims)) {
            if (!claims[k] || claims[k] < now) { delete claims[k]; pruned = true; }
          }
          if (claims[key] && claims[key] >= now) {
            if (pruned) { try { GM_setValue(CLAIMS, claims); } catch (_) {} }
            return false;
          }
          claims[key] = now + leaseMs;
          try { GM_setValue(CLAIMS, claims); } catch (_) {}
          return true;
        },
        release: function (key) {
          const CLAIMS = 'download_claims';
          let claims = {};
          try { claims = GM_getValue(CLAIMS, {}) || {}; } catch (_) {}
          if (claims[key] !== undefined) {
            delete claims[key];
            try { GM_setValue(CLAIMS, claims); } catch (_) {}
          }
        },
        // Scan every bucket for a post id (rare, user-triggered lookups only).
        findByPostId: function (postId) {
          this.load();
          ensureIndex();
          const target = String(postId);
          const out = [];
          for (const day of index) {
            let rows;
            try { rows = GM_getValue(DAY_PREFIX + day, []); } catch (_) { continue; }
            if (Array.isArray(rows)) rows.forEach(r => { if (String(r.postId) === target) out.push(r); });
          }
          return out;
        },
        all: function () {
          this.load();
          return Array.from(cache.values()).map(r => ({
            ...r, key: keyOf(r), id: 'p:' + keyOf(r),
            size: r.size || probeCache.get(r.url) || 0
          }));
        }
      };
    })(),
    downloader: (function () {
      const tasks = [];
      const records = new Map();
      const listeners = new Set();
      const speedSamples = []; // recent {at, bytes:1} completions for an estimated rate
      let lastProgressEmit = 0; // throttle live byte updates (~200ms)
      let uid = 0, notifierHidden = false, todayDone = 0, todayFailed = 0;
      let thread = 0, failed = 0, notifier, has_failed = false;
      const max_thread = 5, max_retry = 2;
      let launchChain = Promise.resolve(), lastLaunchAt = -Infinity;
      const errorText = error => String(error?.details?.current || error?.error || error?.message || 'DOWNLOAD_FAILED');
      // Record progress events into the in-memory ring so the settings page can
      // show which byte fields this manager actually sends.
      const diagEnv = () => ({
        mode: (typeof GM_info !== 'undefined' && GM_info && GM_info.downloadMode) || 'unknown',
        scriptHandler: (typeof GM_info !== 'undefined' && GM_info && GM_info.scriptHandler) || 'unknown',
        useBlobSave: !!useBlobSave
      });
      const diagProgress = (where, event) => {
        try {
          const loaded = event ? (event.loaded ?? event.totalSize) : undefined;
          const total = event ? (event.total ?? event.totalSize) : undefined;
          diagAdd(Object.assign({kind: 'progress', where}, diagEnv(), {
            shape: Object.prototype.toString.call(event),
            keys: event && typeof event === 'object' ? Object.keys(event) : [],
            loaded: typeof loaded === 'number' ? loaded : null,
            total: typeof total === 'number' ? total : null,
            lengthComputable: event ? event.lengthComputable : undefined
          }));
        } catch (_) {}
      };
      // Live byte progress: GM_download.onprogress really delivers loaded/total
      // (verified in native mode on Tampermonkey). Compute a smoothed rate and
      // notify listeners on a throttle — 118 events/s would otherwise repaint
      // the whole panel on every chunk.
      const applyBytes = (id, where, event) => {
        diagProgress(where, event);
        const record = records.get(id);
        if (!record || !event || typeof event !== 'object') return;
        const loaded = event.loaded ?? event.totalSize;
        const total = event.total ?? event.totalSize;
        const now = Date.now();
        if (typeof loaded === 'number') {
          if (typeof record._lastBytes === 'number' && now > record._lastAt) {
            const delta = Math.max(0, loaded - record._lastBytes);
            const instant = delta * 1000 / (now - record._lastAt);
            record.rate = record.rate ? record.rate * 0.7 + instant * 0.3 : instant;
          }
          record._lastBytes = loaded;
          record._lastAt = now;
          record.bytes = loaded;
        }
        if (typeof total === 'number' && total > 0) {
          record.bytesTotal = total;
          if (!record.size) record.size = total;
        }
        const t = diagTiming.find(x => x.id === id);
        if (t && !t.finishAt) {
          if (typeof record.bytes === 'number') t.bytes = record.bytes;
          if (record.bytesTotal) t.total = record.bytesTotal;
        }
        const pct = record.bytesTotal > 0 && typeof record.bytes === 'number'
          ? Math.min(100, Math.round(record.bytes / record.bytesTotal * 100)) : 0;
        record.percent = pct;
        if (now - lastProgressEmit >= 200) {
          lastProgressEmit = now;
          emitProgress(record);
        }
      };
      const emit = () => listeners.forEach(fn => { try { fn(); } catch (_) {} });
      // Byte updates must not rebuild the whole record panel (hundreds of rows)
      // several times a second — that starves the main thread and can throttle
      // native-mode downloads. Notify only views that patch in place.
      const progressListeners = new Set();
      const emitProgress = record => progressListeners.forEach(fn => { try { fn(record); } catch (_) {} });
      const stamp = (id, state, patch) => {
        const record = records.get(id);
        if (!record) return;
        const wasDone = record.state === 'done';
        record.state = state;
        if (patch) Object.assign(record, patch);
        record.updatedAt = Date.now();
        if (state === 'done' && !wasDone) speedSamples.push(Date.now());
        // Persist terminal states so the panel keeps its history across reloads.
        if (['done', 'failed', 'cancelled'].includes(state)) {
          try { mediaDownloader.records.remember({...record, source: record.source || 'gm'}); } catch (_) {}
        }
        emit();
      };
      const ua = navigator.userAgent;
      // Safari (macOS/iOS) only; Chromium, Firefox and Edge keep GM_download.
      const useBlobSave = /Safari\//.test(ua) && !/Chrome|Chromium|CriOS|FxiOS|EdgiOS|Edg\/|OPR\/|Android/.test(ua);
      return {
        add: function (task) {
          return new Promise(resolve => {
            const id = ++uid;
            const record = {
              id, name: task.name, url: task.url, postId: task.postId || '',
              author: task.author || '', index: task.index || 0, total: task.total || 0,
              type: task.type || (task.photo ? 'photo' : 'video'),
              tweetUrl: task.tweetUrl || '', photo: !!task.photo,
              state: 'queued', error: '', handle: null, cancelled: false,
              bytes: 0, bytesTotal: 0, percent: 0, rate: 0,
              createdAt: Date.now(), updatedAt: Date.now()
            };
            tasks.push({...task, id, resolve});
            records.set(id, record);
            emit();
            this.pump();
          });
        },
        pump: function () {
          while (thread < max_thread && tasks.length) {
            const task = tasks.shift();
            thread++;
            stamp(task.id, 'running');
            const record = records.get(task.id);
            if (record) record._task = task;
            this.run(task).then(task.resolve, error => task.resolve({ok: false, error: errorText(error)}))
              .finally(() => {
                thread--;
                if (record) {
                  record.handle = null;
                  record._task = null;
                  if (!['done', 'failed', 'cancelled'].includes(record.state)) stamp(task.id, 'done');
                }
                this.pump();
              });
          }
          this.update();
        },
        run: async function (task) {
          for (let attempt = 0; attempt <= max_retry; attempt++) {
            if (task.signal?.aborted || task.cancelled) {
              stamp(task.id, 'cancelled');
              return {ok: false, cancelled: true};
            }
            const result = await this.scheduleStart(task);
            if (task.cancelled) { stamp(task.id, 'cancelled'); return {ok: false, cancelled: true}; }
            if (result.cancelled) { stamp(task.id, 'cancelled'); return result; }
            if (result.ok) { stamp(task.id, 'done', {error: ''}); return result; }
            const permanent = /USER_CANCELED|USER_CANCELLED|not_enabled|not_whitelisted|not_permitted|not_supported/i.test(result.error);
            if (permanent || attempt === max_retry) {
              failed++;
              stamp(task.id, 'failed', {error: result.error});
              return result;
            }
            stamp(task.id, 'retrying', {error: result.error});
            await new Promise(resolve => setTimeout(resolve, 1000 * 2 ** attempt));
          }
        },
        scheduleStart: function(task) {
          const launch = launchChain.then(async () => {
            // One shared launch gate for manual, auto-like, batch and retry attempts.
            // Poll the live setting so changes affect waiting tasks, not active transfers.
            while (Date.now() - lastLaunchAt < download_interval * 1000) {
              if (task.signal?.aborted) return {completion: Promise.resolve({ok: false, cancelled: true})};
              await new Promise(resolve => setTimeout(resolve,
                Math.min(200, download_interval * 1000 - (Date.now() - lastLaunchAt))));
            }
            if (task.signal?.aborted) return {completion: Promise.resolve({ok: false, cancelled: true})};
            lastLaunchAt = Date.now();
            return {completion: this.start(task)};
          });
          // Release after starting, not after finishing: retain a maximum of five transfers.
          launchChain = launch.then(() => {}, () => {});
          return launch.then(({completion}) => completion);
        },
        start: function (task) {
          return new Promise(resolve => {
            let settled = false, handle, timer;
            const record = records.get(task.id);
            diagAdd(Object.assign({kind: 'start', name: task.name,
              url: String(task.url || '').slice(0, 120)}, diagEnv()));
            const timing = diagTimingStart(task.id, task.name, task.url, 0);
            const finish = result => {
              if (settled) return;
              settled = true;
              diagAdd(Object.assign({kind: 'finish', ok: !!(result && result.ok),
                error: result && result.error ? String(result.error) : ''}, diagEnv()));
              if (result && result.ok && record && record.bytesTotal > 0) {
                record.bytes = record.bytesTotal;
                record.percent = 100;
              }
              timing.finishAt = Date.now();
              timing.bytes = (record && record.bytes) || timing.bytes;
              timing.total = (record && record.bytesTotal) || timing.total;
              timing.ok = !!(result && result.ok);
              clearTimeout(timer);
              if (record) record.handle = null;
              resolve(result);
            };
            // Inactivity watchdog: progressing large files may take longer than two minutes.
            const arm = () => {
              clearTimeout(timer);
              timer = setTimeout(() => {
                finish({ok: false, error: 'DOWNLOAD_TIMEOUT'});
                try { handle?.abort(); } catch (_) {}
              }, 120000);
            };
            arm();
            if (useBlobSave) {
              // Safari extensions have no downloads API, so GM_download bypasses Safari's
              // download list. Fetch the file and save it through <a download> instead.
              handle = this.saveViaBlob(task, () => { if (!settled) arm(); }, finish);
              if (record) record.handle = handle;
              return;
            }
            try {
              handle = GM_download({url: task.url, name: task.name, saveAs: false,
                onprogress: event => { if (!settled) arm(); applyBytes(task.id, 'GM_download', event); },
                onload: () => finish({ok: true}),
                onerror: error => finish({ok: false, error: errorText(error)}),
                ontimeout: () => finish({ok: false, error: 'DOWNLOAD_TIMEOUT'})});
              if (record) record.handle = handle;
            } catch (error) { finish({ok: false, error: errorText(error)}); }
          });
        },
        saveViaBlob: function(task, progress, finish) {
          let aborted = false, request = null;
          const controller = typeof AbortController === 'function' ? new AbortController() : null;
          const save = blob => {
            if (aborted) return;
            if (!blob || !blob.size) { finish({ok: false, error: 'EMPTY_RESPONSE'}); return; }
            try {
              const rec = records.get(task.id);
              if (rec) rec.size = blob.size;
            } catch (_) {}
            const href = URL.createObjectURL(blob);
            const link = document.createElement('a');
            link.href = href;
            link.download = task.name;
            link.rel = 'noopener';
            link.style.display = 'none';
            (document.body || document.documentElement).appendChild(link);
            link.click();
            link.remove();
            // Safari reads the blob asynchronously after the click; revoke late.
            setTimeout(() => URL.revokeObjectURL(href), 60000);
            finish({ok: true});
          };
          const viaFetch = async () => {
            const response = await fetch(task.url, {credentials: 'omit', mode: 'cors', signal: controller?.signal});
            if (!response.ok) throw new Error('HTTP_' + response.status);
            if (!response.body?.getReader) return response.blob();
            const reader = response.body.getReader(), chunks = [];
            for (;;) {
              const {done, value} = await reader.read();
              if (done) break;
              chunks.push(value); progress();
            }
            return new Blob(chunks, {type: response.headers.get('content-type') || ''});
          };
          const fail = error => { if (!aborted) finish({ok: false, error: errorText(error)}); };
          if (typeof GM_xmlhttpRequest === 'function') {
            // Extension-side request: not subject to the page's CORS rules.
            try {
              request = GM_xmlhttpRequest({method: 'GET', url: task.url, responseType: 'blob', anonymous: true,
                onprogress: event => { progress(); applyBytes(task.id, 'GM_xmlhttpRequest', event); },
                onload: response => {
                  if (response.status >= 200 && response.status < 300) save(response.response);
                  else viaFetch().then(save, () => fail({message: 'HTTP_' + response.status}));
                },
                onerror: () => viaFetch().then(save, fail),
                ontimeout: () => fail({message: 'DOWNLOAD_TIMEOUT'})});
            } catch (error) { viaFetch().then(save, fail); }
          } else viaFetch().then(save, fail);
          return {abort() {
            aborted = true;
            try { request?.abort(); } catch (_) {}
            try { controller?.abort(); } catch (_) {}
          }};
        },
        update: function() {
          if (!notifier) {
            const D = mediaDownloader.strings().dock;
            notifier = document.createElement('div');
            notifier.title = 'X 媒体下载套件';
            notifier.classList.add('tmd-notifier');
            // Stable class hooks keep the indicator order reliable across rebuilds.
            notifier.innerHTML =
              '<label class="xmd-ni-fail" title="' + D.fail + '">' + icon('circle-alert', 14) + '<b>0</b></label>' +
              '<label class="xmd-ni-queue" title="' + D.queue + '">' + icon('gauge', 14) + '<b>0</b></label>' +
              '<label class="xmd-ni-active" title="' + D.active + '">' + icon('download', 14) + '<b>0</b></label>' +
              '<label class="xmd-ni-today-done" title="' + D.todayDone + '"><i class="dot dot-done"></i><b>0</b></label>' +
              '<label class="xmd-ni-today-fail" title="' + D.todayFail + '"><i class="dot dot-fail"></i><b>0</b></label>';
            document.body.appendChild(notifier);
            notifier.querySelector('.xmd-ni-fail').addEventListener('click', event => {
              event.stopPropagation();
              failed = 0;
              has_failed = false;
              this.update();
            });
          }
          const failNode = notifier.querySelector('.xmd-ni-fail');
          failNode.querySelector('b').textContent = String(failed);
          failNode.hidden = failed === 0;
          notifier.querySelector('.xmd-ni-queue b').textContent = String(tasks.length);
          notifier.querySelector('.xmd-ni-active b').textContent = String(thread);
          // Today's totals are pushed in by the panel (see setTodayStats).
          notifier.querySelector('.xmd-ni-today-done b').textContent = String(todayDone);
          notifier.querySelector('.xmd-ni-today-fail b').textContent = String(todayFailed);
          if (thread > 0 || tasks.length > 0 || failed > 0) notifier.classList.add('running');
          else notifier.classList.remove('running');
          notifier.classList.toggle('xmd-dock-hidden', notifierHidden);
        },
        // --- Panel-facing controlled API ---
        subscribe: function (fn) {
          listeners.add(fn);
          return () => listeners.delete(fn);
        },
        subscribeProgress: function (fn) {
          progressListeners.add(fn);
          return () => progressListeners.delete(fn);
        },
        snapshot: function () {
          return Array.from(records.values()).map(r => ({
            id: r.id, name: r.name, postId: r.postId, author: r.author,
            index: r.index, total: r.total, type: r.type, tweetUrl: r.tweetUrl,
            state: r.state, error: r.error, size: r.size || 0, url: r.url || '',
            bytes: r.bytes || 0, bytesTotal: r.bytesTotal || 0,
            percent: r.percent || 0, rate: r.rate || 0,
            createdAt: r.createdAt, updatedAt: r.updatedAt
          }));
        },
        counts: function () {
          const result = {active: 0, queued: 0, failed: 0, done: 0, cancelled: 0};
          for (const r of records.values()) {
            if (r.state === 'running' || r.state === 'retrying') result.active++;
            else if (r.state === 'queued') result.queued++;
            else if (r.state === 'failed') result.failed++;
            else if (r.state === 'done') result.done++;
            else if (r.state === 'cancelled') result.cancelled++;
          }
          return result;
        },
        setNotifierHidden: function (hidden) {
          notifierHidden = !!hidden;
          if (notifier) notifier.classList.toggle('xmd-dock-hidden', notifierHidden);
        },
        // Today's done/failed counts, pushed in by the panel so the dock dot
        // totals always match what the panel's own groups show.
        setTodayStats: function (stats) {
          todayDone = Math.max(0, Number(stats && stats.done) || 0);
          todayFailed = Math.max(0, Number(stats && stats.failed) || 0);
          if (notifier) {
            const d = notifier.querySelector('.xmd-ni-today-done b');
            const f = notifier.querySelector('.xmd-ni-today-fail b');
            if (d) d.textContent = String(todayDone);
            if (f) f.textContent = String(todayFailed);
          }
        },
        speed: function () {
          const now = Date.now();
          while (speedSamples.length && now - speedSamples[0] > 10000) speedSamples.shift();
          return speedSamples.length / 10;
        },
        // --- Diagnostics API, read by the settings page ---
        diagEvents: function () { return diagLog.slice(); },
        diagTiming: function () { return diagTiming.slice().reverse(); },
        diagLike: function () { return likeDiag.slice(); },
        diagClear: function () { diagLog.length = 0; diagTiming.length = 0; likeDiag.length = 0; },
        dismissFile: function (id) {
          if (!records.delete(id)) return false;
          emit();
          return true;
        },
        cancelFile: function (id) {
          const record = records.get(id);
          if (!record || ['done', 'failed', 'cancelled'].includes(record.state)) return false;
          record.cancelled = true;
          if (record._task) {
            record._task.cancelled = true;
            try { record._task.resolve({ok: false, cancelled: true}); } catch (_) {}
          }
          try { record.handle?.abort(); } catch (_) {}
          const index = tasks.findIndex(t => t.id === id);
          if (index !== -1) {
            const [removed] = tasks.splice(index, 1);
            try { removed.resolve({ok: false, cancelled: true}); } catch (_) {}
          }
          stamp(id, 'cancelled');
          this.update();
          return true;
        },
        retryFile: function (id) {
          const record = records.get(id);
          if (!record || !['failed', 'cancelled'].includes(record.state)) return false;
          const fresh = {
            url: record.url, name: record.name, key: record.key,
            photo: record.photo, postId: record.postId, author: record.author,
            index: record.index, total: record.total, type: record.type,
            tweetUrl: record.tweetUrl
          };
          records.delete(id);
          this.add(fresh);
          return true;
        },
        retryFailed: function () {
          const ids = Array.from(records.values())
            .filter(r => r.state === 'failed' || r.state === 'cancelled')
            .map(r => r.id);
          ids.forEach(id => this.retryFile(id));
          return ids.length;
        },
        retryPost: function (postId) {
          const ids = Array.from(records.values())
            .filter(r => r.postId === postId && ['failed', 'cancelled'].includes(r.state))
            .map(r => r.id);
          ids.forEach(id => this.retryFile(id));
          return ids.length;
        },
        clearCompleted: function () {
          let count = 0;
          for (const [id, r] of records) {
            if (['done', 'cancelled'].includes(r.state)) { records.delete(id); count++; }
          }
          if (count) emit();
          return count;
        }
      };
    })(),
    language: {
      en: {
        download: 'Download', completed: 'Download Completed', already_downloaded: 'Already downloaded', settings: 'Settings',
        batch_download: 'Batch download', batch_stop: 'Stop batch download', batch_stopping: 'Stopping…', batch_progress: 'Completed {count}',
        batch_done: 'Completed {queued} · Skipped {skipped} · Failed {failed}', batch_stopped_date: 'Stopped before {date}', batch_stopped_skipped: 'Stopped after {count} consecutive skips',
        dialog: {title: 'Download Settings', save: 'Save', save_history: 'Remember download history', clear_history: '(Clear)', clear_confirm: 'Clear download history?', skip_downloaded: 'Skip already downloaded items', export_history: 'Export records', import_history: 'Import records', history_exported: 'Exported {count} records', history_imported: 'Imported {count} new records and enabled skipping', history_import_failed: 'Could not import this history file', auto_download_on_like: 'Auto-download on like', download_interval: 'Download interval (seconds)', bulk_stop_conditions: 'Batch download stop conditions', stop_before_date: 'Only download posts on or after', consecutive_skip_limit: 'Stop after consecutive skipped items', show_sensitive: 'Always show sensitive content', pattern: 'File Name Pattern'}
      },
      ja: {
        download: 'ダウンロード', completed: 'ダウンロード完了', already_downloaded: 'ダウンロード済み', settings: '設定',
        batch_download: '一括ダウンロード', batch_stop: '一括ダウンロードを停止', batch_stopping: '停止中…', batch_progress: '{count}件完了',
        batch_done: '完了 {queued} · スキップ {skipped} · 失敗 {failed}', batch_stopped_date: '{date}より前の投稿で停止', batch_stopped_skipped: '{count}件連続スキップで停止',
        dialog: {title: 'ダウンロード設定', save: '保存', save_history: 'ダウンロード履歴を保存する', clear_history: '(クリア)', clear_confirm: 'ダウンロード履歴を削除する？', skip_downloaded: 'ダウンロード済みをスキップ', export_history: '履歴をエクスポート', import_history: '履歴をインポート', history_exported: '{count}件の履歴をエクスポートしました', history_imported: '{count}件の新しい履歴をインポートし、スキップを有効にしました', history_import_failed: 'この履歴ファイルをインポートできません', auto_download_on_like: 'いいね時に自動ダウンロード', download_interval: 'ダウンロード間隔（秒）', bulk_stop_conditions: '一括ダウンロードの停止条件', stop_before_date: 'この投稿日以降のみダウンロード', consecutive_skip_limit: '連続スキップで停止する件数', show_sensitive: 'センシティブな内容を常に表示する', pattern: 'ファイル名パターン'}
      },
      zh: {
        download: '下载', completed: '下载完成', already_downloaded: '已下载', settings: '设置',
        batch_download: '批量下载', batch_stop: '停止批量下载', batch_stopping: '正在停止…', batch_progress: '已完成 {count} 帖',
        batch_done: '已完成 {queued} · 已跳过 {skipped} · 失败 {failed}', batch_stopped_date: '已在早于 {date} 的帖子处停止', batch_stopped_skipped: '连续跳过 {count} 项后停止',
        dialog: {title: '下载设置', save: '保存', save_history: '保存下载记录', clear_history: '(清除)', clear_confirm: '确认要清除下载记录？', skip_downloaded: '跳过已下载项', export_history: '导出记录', import_history: '导入记录', history_exported: '已导出 {count} 条记录', history_imported: '已导入 {count} 条新记录，并启用跳过', history_import_failed: '无法导入此记录文件', auto_download_on_like: '点赞时自动下载', download_interval: '下载间隔（秒）', bulk_stop_conditions: '批量下载停止条件', stop_before_date: '仅下载此日期及以后的帖子', consecutive_skip_limit: '连续已下载跳过达到（帖）', show_sensitive: '自动显示敏感的内容', pattern: '文件名格式'}
      },
      'zh-Hant': {
        download: '下載', completed: '下載完成', already_downloaded: '已下載', settings: '設置',
        batch_download: '批量下載', batch_stop: '停止批量下載', batch_stopping: '正在停止…', batch_progress: '已完成 {count} 則',
        batch_done: '已完成 {queued} · 已跳過 {skipped} · 失敗 {failed}', batch_stopped_date: '已在早於 {date} 的帖子處停止', batch_stopped_skipped: '連續跳過 {count} 項後停止',
        dialog: {title: '下載設置', save: '保存', save_history: '保存下載記錄', clear_history: '(清除)', clear_confirm: '確認要清除下載記錄？', skip_downloaded: '跳過已下載項', export_history: '匯出記錄', import_history: '匯入記錄', history_exported: '已匯出 {count} 條記錄', history_imported: '已匯入 {count} 條新記錄，並啟用跳過', history_import_failed: '無法匯入此記錄檔案', auto_download_on_like: '點讚時自動下載', download_interval: '下載間隔（秒）', bulk_stop_conditions: '批量下載停止條件', stop_before_date: '僅下載此日期及以後的貼文', consecutive_skip_limit: '連續已下載跳過達到（則）', show_sensitive: '自動顯示敏感的内容', pattern: '文件名規則'}
      }
    },
    // Panel, progress-stack and settings copy. Kept out of `language` above so
    // the toast/menu strings and the interface copy can be edited separately;
    // resolveLanguage() merges both at lookup time.
    ui: {
      en: {
        dock: {fail: 'Total failures (click to reset)', queue: 'Queued', active: 'Downloading', todayDone: 'Downloaded today', todayFail: 'Failed today'},
        panel: {
          title: 'Download panel', open: 'Open download panel',
          retryFailed: 'Retry failed items', clearDone: 'Clear completed', openSettings: 'Open settings',
          clearConfirm: 'Clear completed and cancelled records? If a post loses all of its records it also leaves the download history, so a later batch can fetch it again. Batch resume progress is not affected.',
          filters: {all: 'All', active: 'Active', failed: 'Failed', done: 'Done'},
          sort: {recent: 'Newest', oldest: 'Oldest', state: 'Status'}, sortTitle: 'Sort order',
          retryDay: 'Retry this day', today: 'Today', yesterday: 'Yesterday',
          dateLabel: '{y}-{m}-{d}', itemCount: '{count} items', itemCountOne: '1 item',
          groupTitle: '{done} / {total} completed; the bar judges the newest {recent} records ({meterDone}/{recent})',
          loadMore: 'Load more ({count} left)', loadOlderDays: 'Load older days ({count} more)',
          state: {queued: 'Queued', running: 'Downloading', retrying: 'Retrying', done: 'Completed', failed: 'Failed', cancelled: 'Cancelled'},
          empty: {
            all: 'No downloads yet',
            allNote: 'Files show up here once you click a download button on a timeline or a photo page.',
            filtered: 'No {scope} items',
            otherNote: 'This tab is empty for now; other tabs still hold records.',
            noneNote: 'Nothing to show right now.', viewAll: 'View all'
          },
          failReason: 'Reason: ', openPost: 'Open original post',
          inHistory: 'This post is in your download history (batches will skip it)',
          fileSize: 'File size', retryFile: 'Retry this file',
          noUrl: 'No download URL left, cannot retry', resume: 'Resume download',
          cancel: 'Cancel', cancelTitle: 'Cancel this download', remove: 'Remove this record'
        },
        settings: {
          title: 'Download settings', restore: 'Restore defaults',
          restoreConfirm: 'Restore every setting to its default? They take effect after you click Done.',
          restoreDone: 'Defaults restored. Click Done to apply.',
          cancel: 'Cancel', done: 'Done', saveFailed: 'Could not save: ',
          sections: {speed: 'Download & speed', naming: 'File naming', filters: 'Batch images', records: 'History', diagnostics: 'Diagnostics', about: 'About'},
          diagnostics: {note: 'Download a large file first, then reopen this page. It shows what the download callbacks actually received — no DevTools needed.',
            eventCount: 'Events captured', progressCount: 'Progress events', byteFields: 'Events with byte fields',
            wallSpeed: 'True speed (wall clock)', wallBytes: 'Transferred / elapsed',
            logOverall: 'Log speed (unreliable)', logRecent: 'Log speed 1.5s (unreliable)', logWindow: 'Log window (bytes / time)',
            refresh: 'Refresh', refreshed: 'Diagnostics refreshed', copy: 'Copy report', copyLabel: 'Diagnostic report',
            copied: 'Report copied to clipboard', copyFailed: 'Copy failed — select the text and copy manually',
            clear: 'Clear log', cleared: 'Diagnostic log cleared',
            verdictNone: 'No download recorded yet. Download a file, then reopen this page.',
            verdictNoProgress: 'Download recorded, but no progress callback fired. A byte-based progress bar is not available through this path.',
            verdictNoBytes: 'Progress fired, but no byte fields (loaded/total). A byte-based progress bar needs a different download path.',
            verdictBytes: 'Byte fields are available (loaded/total). Real progress and speed can be added to the native downloader.'},
          interval: 'Start interval [s]',
          photoConcurrency: 'Concurrency',
          preferPng: 'Prefer PNG for images [auto fallback if unsupported]',
          sampleUser: 'sample-user', sampleText: 'sample post', preview: 'Preview: ',
          presets: {default: 'Default', simple: 'Simple', authorTime: 'Author + time', dateOnly: 'Date only'},
          likePages: {on: 'Active: triggers a download', off: 'Off: does not trigger', masterOff: 'Feature is off — enable it with the switch above', home: 'Home', profile: 'Profile', status: 'Post detail', media: 'Media tab', photo: 'Photo viewer', likes: 'Likes history', other: 'Other pages'},
          stopAtPrevious: 'Stop once a batch reaches the last downloaded position',
          confirmRedownload: 'Re-fetch items that were already downloaded',
          clearHistory: 'Clear download history',
          historyCleared: 'Download history cleared; batch resume progress kept',
          clearFailed: 'Could not clear: ',
          about: {author: 'Author', version: 'Version', license: 'License', sites: 'Supported sites', openGithub: 'Open the author GitHub profile'}
        },
        progress: {
          state: {queued: 'Queued', running: 'Downloading', retrying: 'Retrying', done: 'Completed', failed: 'Failed', cancelled: 'Paused'},
          pause: 'Pause', resume: 'Resume', close: 'Close', failed: 'Failed', failPrefix: 'Failed: '
        }
      },
      ja: {
        dock: {fail: '累計の失敗（クリックでリセット）', queue: '待機中', active: 'ダウンロード中', todayDone: '今日の成功', todayFail: '今日の失敗'},
        panel: {
          title: 'ダウンロードパネル', open: 'ダウンロードパネルを開く',
          retryFailed: '失敗した項目を再試行', clearDone: '完了分を消去', openSettings: '設定を開く',
          clearConfirm: '完了・キャンセルした記録を消去しますか？投稿の記録がすべて消えるとダウンロード履歴からも外れ、次回の一括ダウンロードで再取得できます。一括の再開位置は変わりません。',
          filters: {all: 'すべて', active: '進行中', failed: '失敗', done: '完了'},
          sort: {recent: '新しい順', oldest: '古い順', state: '状態順'}, sortTitle: '並び順',
          retryDay: 'この日を再試行', today: '今日', yesterday: '昨日',
          dateLabel: '{y}年{m}月{d}日', itemCount: '{count} 件', itemCountOne: '1 件',
          groupTitle: '{done} / {total} 完了；バーは最新 {recent} 件で計算（{meterDone}/{recent}）',
          loadMore: 'さらに表示（残り {count}）', loadOlderDays: '過去の日を読み込む（あと {count} 日）',
          state: {queued: '待機中', running: 'ダウンロード中', retrying: '再試行中', done: '完了', failed: '失敗', cancelled: 'キャンセル'},
          empty: {
            all: 'ダウンロード記録はまだありません',
            allNote: 'タイムラインや写真ページでダウンロードボタンを押すと、ここに表示されます。',
            filtered: '{scope}の項目はありません',
            otherNote: 'このタブは今は空ですが、他のタブには記録があります。',
            noneNote: '表示できる記録がありません。', viewAll: 'すべて表示'
          },
          failReason: '理由：', openPost: '元の投稿を開く',
          inHistory: 'この投稿はダウンロード履歴にあります（一括ではスキップされます）',
          fileSize: 'ファイルサイズ', retryFile: 'このファイルを再試行',
          noUrl: 'ダウンロード URL がないため再試行できません', resume: 'ダウンロードを再開',
          cancel: 'キャンセル', cancelTitle: 'このダウンロードをキャンセル', remove: 'この記録を削除'
        },
        settings: {
          title: 'ダウンロード設定', restore: '初期値に戻す',
          restoreConfirm: 'すべての設定を初期値に戻しますか？「完了」を押すと反映されます。',
          restoreDone: '初期値に戻しました。「完了」で反映されます。',
          cancel: 'キャンセル', done: '完了', saveFailed: '保存できませんでした：',
          sections: {speed: 'ダウンロードと速度', naming: 'ファイル名', filters: '一括画像', records: 'ダウンロード履歴', diagnostics: '診断ログ', about: 'このアプリについて'},
          diagnostics: {note: 'まず大きなファイルをダウンロードし、このページを開き直してください。ダウンロードのコールバックが実際に受け取った内容を表示します。開発者ツールは不要です。',
            eventCount: '記録したイベント', progressCount: '進捗イベント', byteFields: 'バイト情報のあるイベント',
            wallSpeed: '実測速度（実時間）', wallBytes: '転送量／経過時間',
            logOverall: 'ログ速度（参考外）', logRecent: 'ログ速度1.5秒（参考外）', logWindow: 'ログ区間（バイト／時間）',
            refresh: '更新', refreshed: '診断情報を更新しました', copy: 'レポートをコピー', copyLabel: '診断レポート',
            copied: 'レポートをコピーしました', copyFailed: 'コピーできませんでした。テキストを選択して手動でコピーしてください',
            clear: 'ログを消去', cleared: '診断ログを消去しました',
            verdictNone: 'まだダウンロード記録がありません。ファイルをダウンロードしてからこのページを開き直してください。',
            verdictNoProgress: 'ダウンロードは記録されましたが、進捗コールバックが呼ばれませんでした。この経路ではバイト単位の進捗は利用できません。',
            verdictNoBytes: '進捗は呼ばれましたが、バイト情報（loaded/total）がありません。別のダウンロード経路が必要です。',
            verdictBytes: 'バイト情報（loaded/total）が利用できます。ネイティブダウンローダーに実の進捗と速度を追加できます。'},
          interval: '開始間隔 [s]',
          photoConcurrency: '並列数',
          preferPng: '画像を優先的に PNG で保存 [非対応時は自動で切り替え]',
          sampleUser: 'サンプルユーザー', sampleText: 'サンプル投稿', preview: '例：',
          presets: {default: '既定', simple: 'シンプル', authorTime: '投稿者＋時刻', dateOnly: '日付のみ'},
          likePages: {on: '有効：ダウンロードを実行', off: '無効：実行しない', masterOff: '機能はオフです — 上のスイッチで有効にしてください', home: 'ホーム', profile: 'プロフィール', status: '投稿詳細', media: 'メディア', photo: '写真ビューア', likes: 'いいね履歴', other: 'その他のページ'},
          stopAtPrevious: '前回のダウンロード位置に達したら停止',
          confirmRedownload: 'ダウンロード済みの項目を再取得する',
          clearHistory: 'ダウンロード履歴を消去',
          historyCleared: 'ダウンロード履歴を消去しました。一括の再開位置は保持されます',
          clearFailed: '消去できませんでした：',
          about: {author: '作者', version: 'バージョン', license: 'ライセンス', sites: '対応サイト', openGithub: '作者の GitHub を開く'}
        },
        progress: {
          state: {queued: '待機中', running: 'ダウンロード中', retrying: '再試行中', done: '完了', failed: '失敗', cancelled: '一時停止'},
          pause: '一時停止', resume: '再開', close: '閉じる', failed: '失敗', failPrefix: '失敗：'
        }
      },
      zh: {
        dock: {fail: '累计失败（点击清零）', queue: '排队中', active: '正在下载', todayDone: '今日下载成功', todayFail: '今日下载失败'},
        panel: {
          title: '管理面板', open: '打开管理面板',
          retryFailed: '重试失败项', clearDone: '清空已完成', openSettings: '打开设置',
          clearConfirm: '清除面板中已完成和已取消的记录？若某帖的所有记录都被清除，它也会从下载历史中移除（下次批量可重新下载）；批量续抓进度不受影响。',
          filters: {all: '全部', active: '进行中', failed: '失败', done: '已完成'},
          sort: {recent: '最新优先', oldest: '最早优先', state: '按状态'}, sortTitle: '排序方式',
          retryDay: '重试本日', today: '今天', yesterday: '昨天',
          dateLabel: '{y}年{m}月{d}日', itemCount: '{count} 项', itemCountOne: '1 项',
          groupTitle: '{done} / {total} 已完成；彩色条按最近 {recent} 条计算（{meterDone}/{recent}）',
          loadMore: '加载更多（剩余 {count} 条）', loadOlderDays: '加载更早的日期（还有 {count} 天）',
          state: {queued: '排队中', running: '下载中', retrying: '重试中', done: '已完成', failed: '失败', cancelled: '已取消'},
          empty: {
            all: '还没有下载记录',
            allNote: '在时间线或照片页点击下载按钮后，文件会出现在这里。',
            filtered: '没有{scope}的项目',
            otherNote: '这一项暂时是空的，其他分类里还有记录。',
            noneNote: '暂时没有可显示的记录。', viewAll: '查看全部'
          },
          failReason: '失败原因：', openPost: '打开原帖',
          inHistory: '此帖在下载历史中（批量下载会跳过）',
          fileSize: '文件大小', retryFile: '重试此文件',
          noUrl: '缺少下载地址，无法重试', resume: '继续下载',
          cancel: '取消', cancelTitle: '取消此下载', remove: '删除此下载记录'
        },
        settings: {
          title: '下载设置', restore: '恢复默认',
          restoreConfirm: '恢复所有设置为默认值？点击「完成」后才会生效。',
          restoreDone: '已恢复默认，点击「完成」后生效',
          cancel: '取消', done: '完成', saveFailed: '保存失败：',
          sections: {speed: '下载与速度', naming: '文件命名', filters: '批量图片', records: '下载记录', diagnostics: '日志诊断', about: '关于'},
          diagnostics: {note: '请先下载一个大文件，再重新打开本页。这里会显示下载回调实际收到的内容，无需打开开发者工具。',
            eventCount: '已记录事件', progressCount: '进度事件', byteFields: '含字节信息的事件',
            wallSpeed: '真实速度（墙钟时间）', wallBytes: '已传字节 / 耗时',
            logOverall: '日志测速（不可靠）', logRecent: '日志测速·近1.5秒（不可靠）', logWindow: '日志区间（字节 / 时间）',
            refresh: '刷新', refreshed: '诊断信息已刷新', copy: '复制报告', copyLabel: '诊断报告',
            copied: '报告已复制到剪贴板', copyFailed: '复制失败，请手动选中文本复制',
            clear: '清空日志', cleared: '诊断日志已清空',
            verdictNone: '还没有下载记录。请先下载一个文件，再重新打开本页。',
            verdictNoProgress: '已有下载记录，但没有触发进度回调。这条路径无法提供字节级进度。',
            verdictNoBytes: '进度回调触发了，但没有字节信息（loaded/total）。需要换一条下载路径。',
            verdictBytes: '字节信息（loaded/total）可用，可以给原生下载器加上真实进度和速率。'},
          interval: '启动间隔[S]',
          photoConcurrency: '并发数量',
          preferPng: '图片优先保存为PNG[不支持时自动回退]',
          sampleUser: '示例用户', sampleText: '示例推文', preview: '示例：',
          presets: {default: '默认', simple: '简洁', authorTime: '作者+时间', dateOnly: '仅日期'},
          likePages: {on: '已启用：点赞会触发下载', off: '已关闭：不触发', masterOff: '功能已关闭 —— 请用上方总开关启用', home: '主页', profile: '个人页', status: '帖子详情', media: '媒体页', photo: '照片详情', likes: '喜欢列表', other: '其他页面'},
          stopAtPrevious: '下载到上次下载位置即停止',
          confirmRedownload: '已下载项是否重新拉取',
          clearHistory: '清除下载记录',
          historyCleared: '下载记录已清除；批量续抓进度保留',
          clearFailed: '清除失败：',
          about: {author: '作者', version: '版本', license: '许可', sites: '适配站点', openGithub: '打开作者的 GitHub 主页'}
        },
        progress: {
          state: {queued: '排队中', running: '下载中', retrying: '重试中', done: '已完成', failed: '失败', cancelled: '已暂停'},
          pause: '暂停', resume: '继续', close: '关闭', failed: '失败', failPrefix: '失败：'
        }
      },
      'zh-Hant': {
        dock: {fail: '累計失敗（點擊清零）', queue: '排隊中', active: '正在下載', todayDone: '今日下載成功', todayFail: '今日下載失敗'},
        panel: {
          title: '管理面板', open: '開啟管理面板',
          retryFailed: '重試失敗項目', clearDone: '清空已完成', openSettings: '開啟設定',
          clearConfirm: '清除面板中已完成與已取消的記錄？若某篇的所有記錄都被清除，它也會從下載歷史中移除（下次批次可重新下載）；批次續抓進度不受影響。',
          filters: {all: '全部', active: '進行中', failed: '失敗', done: '已完成'},
          sort: {recent: '最新優先', oldest: '最早優先', state: '依狀態'}, sortTitle: '排序方式',
          retryDay: '重試本日', today: '今天', yesterday: '昨天',
          dateLabel: '{y}年{m}月{d}日', itemCount: '{count} 項', itemCountOne: '1 項',
          groupTitle: '{done} / {total} 已完成；彩色條依最近 {recent} 筆計算（{meterDone}/{recent}）',
          loadMore: '載入更多（剩餘 {count} 筆）', loadOlderDays: '載入更早的日期（還有 {count} 天）',
          state: {queued: '排隊中', running: '下載中', retrying: '重試中', done: '已完成', failed: '失敗', cancelled: '已取消'},
          empty: {
            all: '還沒有下載記錄',
            allNote: '在時間軸或相片頁點擊下載按鈕後，檔案會出現在這裡。',
            filtered: '沒有{scope}的項目',
            otherNote: '這一項暫時是空的，其他分類裡還有記錄。',
            noneNote: '暫時沒有可顯示的記錄。', viewAll: '查看全部'
          },
          failReason: '失敗原因：', openPost: '開啟原貼文',
          inHistory: '此篇在下載歷史中（批次下載會略過）',
          fileSize: '檔案大小', retryFile: '重試此檔案',
          noUrl: '缺少下載位址，無法重試', resume: '繼續下載',
          cancel: '取消', cancelTitle: '取消此下載', remove: '刪除此下載記錄'
        },
        settings: {
          title: '下載設定', restore: '恢復預設',
          restoreConfirm: '將所有設定恢復為預設值？點擊「完成」後才會生效。',
          restoreDone: '已恢復預設，點擊「完成」後生效',
          cancel: '取消', done: '完成', saveFailed: '儲存失敗：',
          sections: {speed: '下載與速度', naming: '檔案命名', filters: '批次圖片', records: '下載記錄', diagnostics: '日誌診斷', about: '關於'},
          diagnostics: {note: '請先下載一个大檔案，再重新開啟本頁。這裡會顯示下載回呼實際收到的內容，無需開啟開發者工具。',
            eventCount: '已記錄事件', progressCount: '進度事件', byteFields: '含位元組資訊的事件',
            wallSpeed: '真實速度（牆鐘時間）', wallBytes: '已傳位元組／耗時',
            logOverall: '日誌測速（不可靠）', logRecent: '日誌測速·近1.5秒（不可靠）', logWindow: '日誌區間（位元組／時間）',
            refresh: '重新整理', refreshed: '診斷資訊已重新整理', copy: '複製報告', copyLabel: '診斷報告',
            copied: '報告已複製到剪貼簿', copyFailed: '複製失敗，請手動選取文字複製',
            clear: '清空日誌', cleared: '診斷日誌已清空',
            verdictNone: '還沒有下載記錄。請先下載一個檔案，再重新開啟本頁。',
            verdictNoProgress: '已有下載記錄，但沒有觸發進度回呼。這條路徑無法提供位元組級進度。',
            verdictNoBytes: '進度回呼觸發了，但沒有位元組資訊（loaded/total）。需要換一條下載路徑。',
            verdictBytes: '位元組資訊（loaded/total）可用，可以給原生下載器加上真實進度和速率。'},
          interval: '啟動間隔[S]',
          photoConcurrency: '並行數量',
          preferPng: '圖片優先儲存為PNG[不支援時自動退回]',
          sampleUser: '範例使用者', sampleText: '範例貼文', preview: '範例：',
          presets: {default: '預設', simple: '簡潔', authorTime: '作者＋時間', dateOnly: '僅日期'},
          likePages: {on: '已啟用：點讚會觸發下載', off: '已關閉：不觸發', masterOff: '功能已關閉 —— 請用上方總開關啟用', home: '主頁', profile: '個人頁', status: '貼文詳情', media: '媒體頁', photo: '照片詳情', likes: '喜歡列表', other: '其他頁面'},
          stopAtPrevious: '下載到上次下載位置即停止',
          confirmRedownload: '已下載項目是否重新拉取',
          clearHistory: '清除下載記錄',
          historyCleared: '下載記錄已清除；批次續抓進度保留',
          clearFailed: '清除失敗：',
          about: {author: '作者', version: '版本', license: '授權', sites: '支援站點', openGithub: '開啟作者的 GitHub 頁面'}
        },
        progress: {
          state: {queued: '排隊中', running: '下載中', retrying: '重試中', done: '已完成', failed: '失敗', cancelled: '已暫停'},
          pause: '暫停', resume: '繼續', close: '關閉', failed: '失敗', failPrefix: '失敗：'
        }
      }
    },
    // Merged view of `language` and `ui` for the current page language. Unknown
    // locales fall back to English rather than to a half-filled object.
    resolveLanguage: function () {
      const menuLocale = navigator.language || 'en';
      const pageLocale = String(document.documentElement.lang || menuLocale).replace(/_/g, '-');
      const candidates = [pageLocale];
      // X tags Traditional Chinese as zh-TW/zh-HK/zh-Hant depending on build.
      if (/^zh-(TW|HK|MO|Hant)/i.test(pageLocale)) candidates.push('zh-Hant');
      candidates.push(pageLocale.split('-')[0], 'en');
      const key = candidates.find(code => this.language[code] && this.ui[code]) || 'en';
      return Object.assign({}, this.language[key], this.ui[key]);
    },
    css: `/* ============================================================
   X 媒体下载套件 · Visual system B
   Tokens first, then components. All colors are theme-aware.
   ============================================================ */
:root {
  --xmd-font: system-ui, -apple-system, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif;
  --xmd-mono: ui-monospace, SFMono-Regular, Menlo, Consolas, monospace;

  /* --- Neutral ramp (8 shades). White carries the page, grey supports it. --- */
  --xmd-g-50: #fcfdfe;
  --xmd-g-100: #f6f7f8;
  --xmd-g-200: #e9ebee;
  --xmd-g-300: #d8dcde;
  --xmd-g-400: #9a9ea3;
  --xmd-g-500: #7a7e85;
  --xmd-g-600: #6b6e75;
  --xmd-g-700: #54565c;
  --xmd-g-800: #3d3e44;
  --xmd-g-900: #28292e;
  --xmd-g-950: #18191c;

  /* --- Semantic surfaces: white primary, grey secondary --- */
  --xmd-surface: #ffffff;
  --xmd-surface-2: var(--xmd-g-100);
  --xmd-surface-3: var(--xmd-g-200);
  /* Text: three tiers, no more (contrast-checked against white + grey-100) */
  --xmd-ink: var(--xmd-g-950);
  --xmd-ink-2: var(--xmd-g-700);
  --xmd-ink-3: var(--xmd-g-600);
  /* Borders: soft 1px is the intended look, never darkened to "show up" */
  --xmd-line: var(--xmd-g-300);
  --xmd-line-soft: var(--xmd-g-200);

  /* --- Actions are monochrome: black button, white text --- */
  --xmd-action: var(--xmd-g-950);
  --xmd-action-hover: var(--xmd-g-800);
  --xmd-action-ink: #ffffff;
  --xmd-action-soft: rgba(24, 25, 28, .06);

  /* --- Blue means "active" or "feedback", never decoration --- */
  --xmd-accent: #0a66c2;
  --xmd-accent-hover: #085797;
  --xmd-accent-soft: rgba(10, 102, 194, .10);
  --xmd-accent-ring: rgba(29, 155, 240, .45);
  --xmd-accent-bright: #1d9bf0;

  /* --- Red / green carry semantics only --- */
  --xmd-success: #0b7a52;
  --xmd-success-soft: rgba(11, 122, 82, .10);
  --xmd-danger: #c2312f;
  --xmd-danger-soft: rgba(194, 49, 47, .10);
  --xmd-warning: #b45309;
  --xmd-warning-soft: rgba(180, 83, 9, .12);

  /* --- Elevation: five levels, light from above --- */
  --xmd-e1: 0 1px 3px hsla(0, 0%, 0%, .10);
  --xmd-e2: 0 4px 6px hsla(0, 0%, 0%, .10);
  --xmd-e3: 0 5px 15px hsla(0, 0%, 0%, .12);
  --xmd-e4: 0 10px 24px hsla(0, 0%, 0%, .14);
  --xmd-e5: 0 15px 35px hsla(0, 0%, 0%, .18);
  /* Legacy aliases so existing components keep working. */
  --xmd-shadow: var(--xmd-e4);
  --xmd-shadow-sm: var(--xmd-e2);

  --xmd-r-sm: 8px;
  --xmd-r-md: 12px;
  --xmd-r-lg: 16px;
  --xmd-r-pill: 999px;
  --xmd-dur: 200ms;
  --xmd-ease: cubic-bezier(.2, .8, .2, 1);
}
html.xmd-root-dark {
  --xmd-g-50: #1b1d22;
  --xmd-g-100: #24262c;
  --xmd-g-200: #2f323a;
  --xmd-g-300: #43464f;
  --xmd-g-400: #6b6f7a;
  --xmd-g-500: #868a95;
  --xmd-g-600: #9aa0aa;
  --xmd-g-700: #b3b8c1;
  --xmd-g-800: #cfd3da;
  --xmd-g-900: #e4e7ec;
  --xmd-g-950: #f2f4f6;
  --xmd-surface: #15171b;
  --xmd-surface-2: #1e2027;
  --xmd-surface-3: #272a32;
  --xmd-ink: #f2f4f6;
  --xmd-ink-2: #b3b8c1;
  --xmd-ink-3: #9aa0aa;
  --xmd-line: #3a3e47;
  --xmd-line-soft: #2b2e36;
  /* Inverted: on dark the primary action is white with dark text. */
  --xmd-action: #f2f4f6;
  --xmd-action-hover: #ffffff;
  --xmd-action-ink: #15171b;
  --xmd-action-soft: rgba(255, 255, 255, .10);
  --xmd-accent: #4dabf7;
  --xmd-accent-hover: #74c0fc;
  --xmd-accent-soft: rgba(77, 171, 247, .14);
  --xmd-accent-ring: rgba(77, 171, 247, .55);
  --xmd-success: #38d39f;
  --xmd-success-soft: rgba(56, 211, 159, .14);
  --xmd-danger: #ff6b6b;
  --xmd-danger-soft: rgba(255, 107, 107, .14);
  --xmd-warning: #f0a63a;
  --xmd-warning-soft: rgba(240, 166, 58, .14);
  --xmd-e1: 0 1px 3px hsla(0, 0%, 0%, .3);
  --xmd-e2: 0 4px 6px hsla(0, 0%, 0%, .3);
  --xmd-e3: 0 5px 15px hsla(0, 0%, 0%, .35);
  --xmd-e4: 0 10px 24px hsla(0, 0%, 0%, .4);
  --xmd-e5: 0 15px 35px hsla(0, 0%, 0%, .45);
  --xmd-shadow: var(--xmd-e4);
  --xmd-shadow-sm: var(--xmd-e2);
}

html.xmd-visual-simple { --xmd-dur: 100ms; }
* { box-sizing: border-box; }
.tmd-surface, .tmd-bulk-widget, .tmd-toast-item, .xmd-float, .xmd-grid-badge, .tmd-notifier {
  font-family: var(--xmd-font);
  color: var(--xmd-ink);
  font-size: 13px;
  line-height: 1.5;
}
button, input, textarea, select { font-family: inherit; }
button { cursor: pointer; }
button:disabled { cursor: not-allowed; opacity: .5; }
:focus-visible { outline: 2px solid var(--xmd-accent-ring); outline-offset: 2px; }
svg { flex: none; }

/* --- Buttons --- */
.tmd-control {font:inherit;min-height:36px;border-radius:var(--xmd-r-pill);padding:6px 14px;border:1px solid var(--xmd-line);background:var(--xmd-surface);color:var(--xmd-ink-2);display:inline-flex;align-items:center;gap:7px;justify-content:center;transition:background var(--xmd-dur) var(--xmd-ease),color var(--xmd-dur) var(--xmd-ease),transform var(--xmd-dur) var(--xmd-ease),border-color var(--xmd-dur) var(--xmd-ease);}
.tmd-control:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);border-color:var(--xmd-ink-3);}
.tmd-control:active {transform:scale(.97);}
.tmd-control.tmd-primary {background:var(--xmd-action);color:var(--xmd-action-ink);border-color:var(--xmd-action);font-weight:600;}
.tmd-control.tmd-primary:hover {background:var(--xmd-action-hover);color:var(--xmd-action-ink);}
.tmd-control svg {width:15px;height:15px;}

/* --- Settings dialog --- */
.tmd-settings {width:min(880px,calc(100vw - 24px));max-height:min(440px,calc(100dvh - 40px));height:auto;min-height:380px;padding:0;margin:auto;overflow:hidden;border:1px solid var(--xmd-line);border-radius:var(--xmd-r-lg);background:var(--xmd-surface);color:var(--xmd-ink);box-shadow:var(--xmd-shadow);display:flex;flex-direction:column;position:relative;animation:xmd-pop var(--xmd-dur) var(--xmd-ease);}
.tmd-settings::backdrop {background:rgba(0,0,0,.55);}
.tmd-settings-header {display:flex;align-items:center;justify-content:space-between;gap:12px;padding:18px 20px 14px;border-bottom:1px solid var(--xmd-line-soft);position:relative;}
.xmd-brand {display:flex;align-items:center;gap:12px;min-width:0;}
.xmd-brand-text {min-width:0;}
/* With the actions in the header, a narrow window must squeeze the title, not
   the buttons — so the brand text ellipsizes instead of pushing them out. */
.xmd-brand-text h2 {overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
/* Same black/white treatment as the dock badge: the mark is always an inverted
   pair, so it reads identically in both themes. */
.xmd-brand-mark {width:38px;height:38px;border-radius:11px;display:inline-flex;align-items:center;justify-content:center;background:var(--xmd-ink);color:var(--xmd-surface);flex:none;overflow:hidden;}
.xmd-brand-mark svg {width:18px;height:18px;display:block;shape-rendering:crispEdges;}
.xmd-brand-text h2 {font-size:16px;font-weight:600;margin:0;letter-spacing:-.01em;}
.xmd-settings-shell {display:grid;grid-template-columns:196px minmax(0,1fr);flex:1;min-height:0;}
.xmd-sidenav {display:flex;flex-direction:column;gap:4px;padding:16px 12px;border-right:1px solid var(--xmd-line-soft);background:var(--xmd-surface-2);overflow:auto;}
.xmd-nav-item {display:flex;align-items:center;gap:10px;width:100%;text-align:left;border:0;border-radius:10px;background:transparent;color:var(--xmd-ink-2);padding:10px 12px;font-size:13px;transition:background var(--xmd-dur) var(--xmd-ease),color var(--xmd-dur) var(--xmd-ease);}
.xmd-nav-item:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xmd-nav-item.active {background:var(--xmd-surface-3);color:var(--xmd-ink);font-weight:600;}
.xmd-nav-item svg {width:16px;height:16px;}
/* The About entry is pinned to the foot of the rail and carries the illustrated
   app mark instead of a line glyph, so it reads as "the product" not "a tab". */
.xmd-nav-item.pin-bottom {margin-top:auto;}
.xmd-nav-art {width:20px;height:20px;border-radius:6px;overflow:hidden;flex:none;display:inline-flex;align-items:center;justify-content:center;background:var(--xmd-surface-3);}
.xmd-nav-art img {width:100%;height:100%;object-fit:cover;display:block;}
/* Settings canvas matches the panel: grey ground, white cards on top. */
.tmd-settings-body {padding:16px;overflow-y:auto;background:var(--xmd-surface-2);}
/* Stop wheel scrolling from chaining out of the dialog into the page behind it. */
.tmd-settings, .tmd-settings-body, .xmd-sidenav {overscroll-behavior:contain;}

/* Unified overlay scrollbar: transparent gutter plus a square black thumb
   that appears on hover like a little floating block. Shared by every scroll
   area in the suite so the panels do not mix pill, grey and hidden variants. */
.xmd-dock-list,.tmd-settings-body,.xmd-sidenav,.xrd-list,.tmd-bulk-progress {scrollbar-width:thin;scrollbar-color:transparent transparent;scrollbar-gutter:stable;}
.xmd-dock-list:hover,.tmd-settings-body:hover,.xmd-sidenav:hover,.xrd-list:hover,.tmd-bulk-progress:hover {scrollbar-color:var(--xmd-ink) transparent;}
.xmd-dock-list::-webkit-scrollbar,
.tmd-settings-body::-webkit-scrollbar,
.xmd-sidenav::-webkit-scrollbar,
.xrd-list::-webkit-scrollbar,
.tmd-bulk-progress::-webkit-scrollbar {width:12px;height:12px;}
.xmd-dock-list::-webkit-scrollbar-track,
.tmd-settings-body::-webkit-scrollbar-track,
.xmd-sidenav::-webkit-scrollbar-track,
.xrd-list::-webkit-scrollbar-track,
.tmd-bulk-progress::-webkit-scrollbar-track {background:transparent;}
.xmd-dock-list::-webkit-scrollbar-thumb,
.tmd-settings-body::-webkit-scrollbar-thumb,
.xmd-sidenav::-webkit-scrollbar-thumb,
.xrd-list::-webkit-scrollbar-thumb,
.tmd-bulk-progress::-webkit-scrollbar-thumb {background:transparent;border:0;border-radius:0;min-height:28px;}
.xmd-dock-list:hover::-webkit-scrollbar-thumb,
.tmd-settings-body:hover::-webkit-scrollbar-thumb,
.xmd-sidenav:hover::-webkit-scrollbar-thumb,
.xrd-list:hover::-webkit-scrollbar-thumb,
.tmd-bulk-progress:hover::-webkit-scrollbar-thumb {background:var(--xmd-ink);}
.xmd-dock-list::-webkit-scrollbar-thumb:hover,
.tmd-settings-body::-webkit-scrollbar-thumb:hover,
.xmd-sidenav::-webkit-scrollbar-thumb:hover,
.xrd-list::-webkit-scrollbar-thumb:hover,
.tmd-bulk-progress::-webkit-scrollbar-thumb:hover {background:var(--xmd-ink);}
.xmd-dock-list::-webkit-scrollbar-corner,
.tmd-settings-body::-webkit-scrollbar-corner,
.xmd-sidenav::-webkit-scrollbar-corner,
.xrd-list::-webkit-scrollbar-corner,
.tmd-bulk-progress::-webkit-scrollbar-corner {background:transparent;}
.tmd-settings-section {display:none;background:var(--xmd-surface);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);box-shadow:var(--xmd-e1);padding:16px 18px;margin-bottom:10px;animation:xmd-fade var(--xmd-dur) var(--xmd-ease);}
.tmd-settings-section.active {display:block;}
.xmd-card-head {display:flex;align-items:center;gap:9px;margin-bottom:6px;}
.xmd-card-head svg {width:17px;height:17px;color:var(--xmd-ink-2);}
.tmd-settings h3 {font-size:14px;font-weight:600;margin:0;}
.tmd-settings-row {display:flex;align-items:center;justify-content:space-between;gap:16px;margin:12px 0;padding:8px 0;border-bottom:1px solid var(--xmd-line-soft);}
.tmd-settings-row:last-child {border-bottom:0;}
.tmd-settings-row > span {min-width:0;flex:1;}
/* About: one hero block for identity, then a quiet key/value list. */
.xmd-about-hero {display:flex;align-items:center;gap:14px;padding:2px 0 14px;margin-bottom:2px;border-bottom:1px solid var(--xmd-line-soft);}
.xmd-about-art {position:relative;width:56px;height:56px;border-radius:16px;overflow:hidden;flex:none;display:inline-flex;align-items:center;justify-content:center;background:var(--xmd-accent-soft);color:var(--xmd-accent);box-shadow:var(--xmd-e1);text-decoration:none;}
.xmd-about-art img {width:100%;height:100%;object-fit:cover;display:block;}
.xmd-about-art svg {width:24px;height:24px;}
/* Hover/focus scrim for the avatar link. Fixed scrim + white glyph on purpose:
   the art underneath is the same in both themes, so the overlay must not flip. */
.xmd-about-art-hint {position:absolute;inset:0;display:flex;align-items:center;justify-content:center;background:rgba(15,20,25,.52);color:#fff;opacity:0;transition:opacity var(--xmd-dur) var(--xmd-ease);}
a.xmd-about-art {cursor:pointer;}
.xmd-about-art-hint svg {width:22px;height:22px;}
.xmd-about-art:hover .xmd-about-art-hint,
.xmd-about-art:focus-visible .xmd-about-art-hint {opacity:1;}
.xmd-about-art:focus-visible {outline:2px solid var(--xmd-accent);outline-offset:2px;}
.xmd-about-text {min-width:0;}
.xmd-about-text h4 {margin:0;font-size:15px;font-weight:600;letter-spacing:-.01em;}
.xmd-about-row {display:flex;align-items:baseline;justify-content:space-between;gap:16px;padding:10px 0;border-bottom:1px solid var(--xmd-line-soft);font-size:12.5px;}
.xmd-about-row:last-of-type {border-bottom:0;}
.xmd-about-key {color:var(--xmd-ink-2);flex:none;}
.xmd-about-val {color:var(--xmd-ink);text-align:right;min-width:0;}
.tmd-settings input {font:inherit;box-sizing:border-box;accent-color:var(--xmd-accent);}
.tmd-settings input[type=checkbox] {appearance:none;flex:none;width:36px;height:20px;border-radius:var(--xmd-r-pill);background:var(--xmd-line);border:1px solid var(--xmd-line);position:relative;cursor:pointer;transition:background var(--xmd-dur) var(--xmd-ease),border-color var(--xmd-dur) var(--xmd-ease);}
.tmd-settings input[type=checkbox]::after {content:"";position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;box-shadow:0 1px 3px #0003;transition:transform var(--xmd-dur) var(--xmd-ease);}
.tmd-settings input[type=checkbox]:checked {background:var(--xmd-accent);border-color:var(--xmd-accent);}
.tmd-settings input[type=checkbox]:checked::after {transform:translateX(16px);}
.tmd-settings input[type=number],.tmd-settings input[type=date] {width:75px;max-width:24%;flex:none;background:var(--xmd-surface-2);color:var(--xmd-ink);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);padding:8px 10px;transition:border-color var(--xmd-dur) var(--xmd-ease);}
.tmd-settings input[type=number]:focus,.tmd-settings input[type=date]:focus {border-color:var(--xmd-accent);outline:none;}
.tmd-settings input:disabled {opacity:.45;}
.tmd-settings textarea {display:block;box-sizing:border-box;width:100%;min-height:88px;resize:vertical;background:var(--xmd-surface-2);color:var(--xmd-ink);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);padding:11px 12px;font:12px/1.6 var(--xmd-mono);transition:border-color var(--xmd-dur) var(--xmd-ease);}
.tmd-settings textarea:focus {border-color:var(--xmd-accent);outline:none;}
.xmd-preview {display:flex;align-items:flex-start;gap:8px;margin:10px 0;padding:10px 12px;border-radius:var(--xmd-r-sm);background:var(--xmd-ink);color:var(--xmd-surface);font:12px/1.5 var(--xmd-mono);word-break:break-all;}
.xmd-preview svg {width:15px;height:15px;margin-top:1px;}
.tmd-settings-actions {display:flex;flex-wrap:wrap;gap:8px;margin-top:12px;}
.tmd-settings-actions .tmd-control {min-height:30px;padding:4px 10px;font-size:12px;}
/* Dialog tools sit in the header, so the status line has to behave like a
   flexible gutter: it eats the leftover width and truncates instead of
   pushing the buttons around. */
.xmd-head-tools {display:flex;align-items:center;gap:8px;flex:1;justify-content:flex-end;}
.xmd-head-actions {display:flex;align-items:center;gap:8px;flex:none;}
.tmd-settings-feedback {flex:1;min-width:0;color:var(--xmd-ink-2);font-size:12px;display:flex;align-items:center;justify-content:flex-end;gap:7px;overflow:hidden;}
.tmd-settings-feedback > span {min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.tmd-settings-feedback svg {width:14px;height:14px;flex:none;}
.tmd-settings [hidden] {display:none !important;}
/* --- Auto-download-on-like page chips (two states, always visible) --- */
.xmd-like-chips {display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 4px;padding:7px 8px;border-radius:var(--xmd-r-sm);background:var(--xmd-surface-2);box-shadow:inset 0 1px 2px rgba(0,0,0,.07),inset 0 0 0 1px var(--xmd-line-soft);}
.xmd-like-chip {border:1px solid var(--xmd-line);border-radius:var(--xmd-r-pill);background:var(--xmd-surface-2);color:var(--xmd-ink-2);font:inherit;font-size:11.5px;line-height:1;padding:6px 12px;cursor:pointer;white-space:nowrap;transition:background var(--xmd-dur) var(--xmd-ease),color var(--xmd-dur) var(--xmd-ease),border-color var(--xmd-dur) var(--xmd-ease);}
.xmd-like-chip:hover {border-color:var(--xmd-ink-3);color:var(--xmd-ink);}
.xmd-like-chip.is-on {background:var(--xmd-accent-soft);border-color:var(--xmd-accent);color:var(--xmd-accent);font-weight:600;}
.xmd-like-chip.is-on:hover {background:var(--xmd-accent);color:#fff;}
.xmd-like-chip.is-off {background:var(--xmd-surface-2);border-color:var(--xmd-line);color:var(--xmd-ink-3);}
.xmd-like-chip:focus-visible {outline:2px solid var(--xmd-accent-ring);outline-offset:2px;}
/* Master off: the row reads as inactive (grey) but stays clickable. */
.xmd-like-chips.is-muted .xmd-like-chip {opacity:.55;filter:grayscale(1);}
.xmd-like-chips.is-muted .xmd-like-chip.is-on {background:var(--xmd-surface-3);border-color:var(--xmd-line);color:var(--xmd-ink-2);font-weight:400;}
.xmd-like-chips.is-muted .xmd-like-chip.is-on:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xmd-like-chips.is-muted .xmd-like-chip.is-off {background:var(--xmd-surface-2);border-color:var(--xmd-line-soft);color:var(--xmd-ink-3);}
/* --- Download diagnostics (temporary) --- */
.xmd-diag-table {border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);overflow:hidden;margin-bottom:10px;}
.xmd-diag-table .xmd-about-row {margin:0;padding:8px 12px;}
.xmd-diag-table .xmd-about-row + .xmd-about-row {border-top:1px solid var(--xmd-line-soft);}
.xmd-diag-verdict {font-size:12px;line-height:1.6;padding:10px 12px;margin-bottom:12px;border-radius:var(--xmd-r-sm);background:var(--xmd-surface-2);color:var(--xmd-ink-2);border-left:3px solid var(--xmd-ink-3);}
.xmd-diag-verdict[data-verdict="ok"] {background:var(--xmd-success-soft);color:var(--xmd-success);border-left-color:var(--xmd-success);}
.tmd-settings-section textarea[readonly] {min-height:150px;background:var(--xmd-surface-2);}

/* --- Redownload confirmation dialog --- */
dialog.tmd-redownload {width:min(420px,calc(100vw - 24px));max-height:min(560px,calc(100vh - 40px));
  padding:0;border:1px solid var(--xmd-line);border-radius:var(--xmd-r-lg);background:var(--xmd-surface);
  color:var(--xmd-ink);box-shadow:var(--xmd-e5);font-family:var(--xmd-font);overflow:hidden;}
dialog.tmd-redownload::backdrop {background:rgba(15,20,25,.45);}
.xrd-head {display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--xmd-line-soft);}
.xrd-title {display:flex;align-items:center;gap:8px;margin-right:auto;}
.xrd-title svg {color:var(--xmd-ink-2);}
.xrd-title h3 {margin:0;font-size:14px;font-weight:600;letter-spacing:-.01em;}
.xrd-close {width:24px;height:24px;display:inline-flex;align-items:center;justify-content:center;padding:0;
  border:0;border-radius:var(--xmd-r-sm);background:transparent;color:var(--xmd-ink-3);cursor:pointer;}
.xrd-close:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xrd-note {margin:0;padding:12px 16px 6px;font-size:12px;line-height:1.6;color:var(--xmd-ink-3);}
.xrd-tools {display:flex;align-items:center;gap:6px;padding:6px 16px 10px;}
.xrd-tools button {border:1px solid var(--xmd-line);background:var(--xmd-surface);color:var(--xmd-ink-2);
  font:inherit;font-size:11.5px;padding:3px 10px;border-radius:var(--xmd-r-pill);cursor:pointer;}
.xrd-tools button:hover {background:var(--xmd-surface-2);color:var(--xmd-ink);}
.xrd-count {margin-left:auto;font-size:11.5px;color:var(--xmd-ink-3);font-variant-numeric:tabular-nums;}
.xrd-list {max-height:280px;overflow:auto;padding:0 10px 10px;background:var(--xmd-surface-2);}
.xrd-row {display:grid;grid-template-columns:16px 18px minmax(0,1fr);align-items:center;gap:9px;
  padding:9px 10px;background:var(--xmd-surface);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);
  margin-bottom:6px;cursor:pointer;}
.xrd-row:hover {border-color:var(--xmd-ink-3);}
.xrd-row input {accent-color:var(--xmd-accent);margin:0;width:14px;height:14px;cursor:pointer;}
.xrd-ico {display:inline-flex;color:var(--xmd-ink-3);}
.xrd-main {display:flex;flex-direction:column;gap:2px;min-width:0;}
.xrd-name {font-size:12px;color:var(--xmd-ink);overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.xrd-meta {font-size:10.5px;color:var(--xmd-ink-3);}
.xrd-foot {display:flex;justify-content:flex-end;gap:8px;padding:12px 16px;border-top:1px solid var(--xmd-line-soft);}
.xrd-foot button {font:inherit;font-size:12px;padding:6px 14px;border-radius:var(--xmd-r-sm);cursor:pointer;
  display:inline-flex;align-items:center;gap:6px;}
.xrd-cancel {border:1px solid var(--xmd-line);background:var(--xmd-surface);color:var(--xmd-ink-2);}
.xrd-cancel:hover {background:var(--xmd-surface-2);color:var(--xmd-ink);}
.xrd-go {border:1px solid var(--xmd-action);background:var(--xmd-action);color:var(--xmd-action-ink);font-weight:600;}
.xrd-go:hover {background:var(--xmd-action-hover);}
.xrd-go svg {color:var(--xmd-action-ink);}

/* --- Tweet action button --- */
.tmd-down {display:inline-flex;align-items:center;justify-content:center;flex:none;width:34px;height:34px;margin-left:4px;padding:0;border:0;border-radius:var(--xmd-r-pill);background:transparent;color:inherit;cursor:pointer;order:99;transition:background var(--xmd-dur) var(--xmd-ease),color var(--xmd-dur) var(--xmd-ease),transform var(--xmd-dur) var(--xmd-ease);}
.tmd-down:hover {color:var(--xmd-accent);background-color:var(--xmd-accent-soft);}
.tmd-down:active {transform:scale(.9);}
.tmd-down svg {width:18px;height:18px;display:block;}
.tmd-down g {display:none;}
.tmd-down.download g.download,.tmd-down.completed g.completed,.tmd-down.loading g.loading,.tmd-down.failed g.failed {display:inline;}
.tmd-down.completed {color:var(--xmd-success);}
.tmd-down.loading {color:var(--xmd-ink-3);}
.tmd-down.loading svg {animation:xmd-spin 1s linear infinite;}
.tmd-down.failed {color:var(--xmd-danger);}
.tmd-down.failed svg {animation:xmd-shake 340ms var(--xmd-ease);}
.tmd-down.tmd-img {position:absolute;right:6px;bottom:6px;width:32px;height:32px;background:rgba(15,20,25,.68);color:#fff;display:none !important;}
.tmd-down.tmd-img:hover {background:rgba(29,155,240,.92);}
@keyframes xmd-spin {to {transform:rotate(360deg);}}
@keyframes xmd-shake {0%,100%{transform:translateX(0)}25%{transform:translateX(-3px)}75%{transform:translateX(3px)}}
@keyframes xmd-pop {from{opacity:0;transform:translateY(10px) scale(.98)}to{opacity:1;transform:none}}
@keyframes xmd-fade {from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}
@keyframes xmd-bounce {0%{transform:scale(1)}45%{transform:scale(1.18)}100%{transform:scale(1)}}
.tmd-btn {display:inline-block;background-color:var(--xmd-action);color:var(--xmd-action-ink);padding:0 20px;border-radius:var(--xmd-r-pill);}
.tmd-btn:hover {background-color:var(--xmd-accent-hover);}
.tmd-tag {display:inline-block;background-color:var(--xmd-surface-2);color:var(--xmd-ink-2);padding:0 10px;border-radius:var(--xmd-r-sm);border:1px solid var(--xmd-line);font-weight:600;margin:5px;}

/* --- Bulk status widget --- */
.tmd-bulk-widget {position:fixed;z-index:10000;left:50%;bottom:calc(20px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);width:60px;min-height:60px;box-sizing:border-box;border:1px solid var(--xmd-line);border-radius:var(--xmd-r-pill);background:var(--xmd-surface);color:var(--xmd-ink);box-shadow:var(--xmd-shadow);font-family:var(--xmd-font);font-size:13px;transition:width .28s var(--xmd-ease),border-radius .28s var(--xmd-ease),box-shadow var(--xmd-dur) var(--xmd-ease);overflow:hidden;}
.tmd-bulk-widget.expanded {width:min(720px,calc(100vw - 24px));border-radius:var(--xmd-r-lg);}
.tmd-bulk-widget[hidden],.tmd-bulk-widget [hidden] {display:none !important;}
.tmd-bulk-widget button {font:inherit;cursor:pointer;box-sizing:border-box;}
.tmd-bulk-widget button:focus-visible {outline:2px solid var(--xmd-accent-ring);outline-offset:2px;}
.tmd-bulk-launch {display:flex;align-items:center;justify-content:center;width:58px;height:58px;padding:0;border:0;border-radius:50%;background:transparent;color:var(--xmd-ink);transition:background var(--xmd-dur) var(--xmd-ease),transform var(--xmd-dur) var(--xmd-ease);}
.tmd-bulk-launch svg {width:24px;height:24px;}
.tmd-bulk-launch:hover {background:var(--xmd-accent-soft);transform:scale(1.06);}
.tmd-bulk-status {display:flex;align-items:center;gap:12px;padding:13px 15px;box-sizing:border-box;position:relative;}
.tmd-bulk-status::before {content:"";position:absolute;top:0;left:0;right:0;height:2px;background:var(--xmd-accent);opacity:.75;}
.tmd-bulk-icon {flex:none;width:36px;height:36px;border-radius:var(--xmd-r-sm);display:inline-flex;align-items:center;justify-content:center;background:var(--xmd-accent-soft);color:var(--xmd-accent);}
.tmd-bulk-icon svg {width:19px;height:19px;}
.tmd-bulk-content {flex:1;min-width:0;}
.tmd-bulk-content strong {display:block;font-size:14px;font-weight:600;}
.tmd-bulk-progress {margin-top:3px;color:var(--xmd-ink-2);overflow-wrap:anywhere;white-space:pre-wrap;max-height:26vh;overflow-y:auto;font-size:12px;}
.tmd-bulk-controls {display:flex;align-items:center;gap:6px;flex:none;}
.tmd-bulk-action,.tmd-bulk-collapse {min-height:34px;border-radius:var(--xmd-r-pill);padding:6px 12px;}
.tmd-bulk-action {background:var(--xmd-action);color:var(--xmd-action-ink);border:1px solid var(--xmd-action);font-weight:600;}
.tmd-bulk-action:disabled {cursor:wait;opacity:.55;}
.tmd-bulk-collapse {background:var(--xmd-surface);color:var(--xmd-ink-2);border:1px solid var(--xmd-line);}
.tmd-bulk-controls .tmd-control {min-height:34px;padding:6px 11px;font-size:12px;}
@media(max-width:540px){.tmd-bulk-status {flex-wrap:wrap;gap:8px;}.tmd-bulk-controls {width:100%;justify-content:flex-end;}.tmd-bulk-content {flex-basis:calc(100% - 48px);}}
@media(prefers-reduced-motion:reduce){.tmd-bulk-widget,.tmd-control,.tmd-settings,.tmd-settings-section,.xmd-float,.xmd-grid-badge {transition:none !important;animation:none !important;}}

/* --- Notifier --- */
/* Dock: the same pill language as the batch bar — white, hairline, no colour. */
.tmd-notifier {display:flex;align-items:center;gap:9px;position:fixed;left:16px;bottom:16px;color:var(--xmd-ink-2);background:var(--xmd-surface);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-pill);padding:6px 11px;box-shadow:var(--xmd-e1);z-index:9999;transition:border-color var(--xmd-dur) var(--xmd-ease),box-shadow var(--xmd-dur) var(--xmd-ease);}
/* Only a live run earns emphasis, and only via the neutral elevation. */
.tmd-notifier.running {box-shadow:var(--xmd-e2);border-color:var(--xmd-ink-3);}
.tmd-notifier label {display:inline-flex;align-items:center;gap:5px;margin:0;font-size:12px;color:var(--xmd-ink-2);}
.tmd-notifier svg {width:14px;height:14px;color:var(--xmd-ink-3);}
.tmd-notifier .xmd-ni-fail {color:var(--xmd-danger);}
.tmd-notifier .xmd-ni-fail[hidden] {display:none;}
/* Today's totals: a colour dot plus the number, mirroring the panel's groups. */
.tmd-notifier .xmd-ni-today-done,
.tmd-notifier .xmd-ni-today-fail {font-variant-numeric:tabular-nums;}
.tmd-notifier .dot {width:8px;height:8px;border-radius:0;flex:none;display:inline-block;}
.tmd-notifier .dot-done {background:#00ba7c;}
.tmd-notifier .dot-fail {background:var(--xmd-danger);}
.tweet-detail-action-item {width:20% !important;}

/* --- Download progress stack (above the dock) --- */
.xmd-progress-stack {position:fixed;left:16px;bottom:56px;z-index:9998;display:flex;flex-direction:column-reverse;gap:6px;width:min(320px,calc(100vw - 32px));pointer-events:none;}
.xmd-progress-item {pointer-events:auto;position:relative;background:var(--xmd-surface);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);box-shadow:var(--xmd-shadow-sm);padding:8px 10px 10px;overflow:hidden;transform-origin:bottom left;animation:xmd-progress-in var(--xmd-dur) var(--xmd-ease) both;}
.xmd-progress-item .xp-head {display:flex;align-items:center;gap:7px;}
.xmd-progress-item .xp-icon {width:15px;height:15px;flex:none;color:var(--xmd-accent);}
.xmd-progress-item .xp-name {flex:1;min-width:0;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.xmd-progress-item .xp-pct {font-size:11px;color:var(--xmd-ink-2);font-variant-numeric:tabular-nums;white-space:nowrap;}
.xmd-progress-item .xp-foot {display:flex;align-items:center;gap:8px;margin-top:7px;}
.xmd-progress-item .xp-bar {position:relative;flex:1;min-width:0;height:4px;border-radius:999px;background:var(--xmd-surface-3);overflow:hidden;}
.xmd-progress-item .xp-fill {position:absolute;inset:0;width:35%;border-radius:999px;background:var(--xmd-accent);transform-origin:left;animation:xmd-progress-slide 1.1s ease-in-out infinite;}
/* Real byte progress: a steady width driven by loaded/total instead of the slide. */
.xmd-progress-item.xmd-has-bytes .xp-fill {animation:none;transition:width var(--xmd-dur) linear;}
.xmd-progress-item.xmd-has-bytes .xp-pct {color:var(--xmd-accent);font-weight:600;}
.xmd-progress-item .xp-actions {display:flex;gap:4px;flex:none;}
.xmd-progress-item .xp-actions button {width:24px;height:22px;display:inline-flex;align-items:center;justify-content:center;border:1px solid var(--xmd-line);background:var(--xmd-surface);color:var(--xmd-ink-2);border-radius:var(--xmd-r-sm);font:inherit;font-size:11px;padding:0;cursor:pointer;line-height:1;}
.xmd-progress-item .xp-actions button svg {width:13px;height:13px;}
.xmd-progress-item .xp-actions button:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xmd-progress-item .xp-actions button:disabled {opacity:.4;cursor:default;}
.xmd-progress-item[data-state="done"] {border-color:var(--xmd-success);}
.xmd-progress-item[data-state="done"] .xp-fill {width:100%;background:var(--xmd-success);animation:none;}
.xmd-progress-item[data-state="done"] .xp-pct {color:var(--xmd-success);}
.xmd-progress-item.fading {animation:xmd-progress-fade 600ms var(--xmd-ease) forwards;}
.xmd-progress-item[data-state="failed"] {border-color:var(--xmd-danger);animation:xmd-progress-shake 360ms var(--xmd-ease);}
.xmd-progress-item[data-state="failed"] .xp-fill {width:100%;background:var(--xmd-danger);animation:none;}
.xmd-progress-item[data-state="failed"] .xp-icon,
.xmd-progress-item[data-state="failed"] .xp-pct {color:var(--xmd-danger);}
.xmd-progress-item[data-state="cancelled"] .xp-fill {width:100%;background:var(--xmd-ink-2);opacity:.4;animation:none;}
@keyframes xmd-progress-in {from{opacity:0;transform:scale(.85) translateY(6px)}to{opacity:1;transform:none}}
@keyframes xmd-progress-slide {0%{transform:translateX(-110%)}100%{transform:translateX(390%)}}
@keyframes xmd-progress-fade {to{opacity:0;transform:translateY(-4px)}}
@keyframes xmd-progress-shake {0%,100%{transform:translateX(0)}25%{transform:translateX(-4px)}75%{transform:translateX(4px)}}
html.xmd-visual-simple .xmd-progress-item {animation:none;}
html.xmd-visual-simple .xmd-progress-item .xp-fill {animation:none;width:100%;}
@media(prefers-reduced-motion:reduce){.xmd-progress-item,.xmd-progress-item .xp-fill {animation:none !important;}}

/* --- Toast --- */
.tmd-toast {position:fixed;z-index:100001;left:50%;bottom:88px;transform:translateX(-50%);display:flex;flex-direction:column;gap:8px;align-items:center;pointer-events:none;max-width:min(560px,calc(100vw - 32px));}
.tmd-toast-item {display:flex;align-items:center;gap:9px;background:var(--xmd-surface);color:var(--xmd-ink);border:1px solid var(--xmd-line);border-left:3px solid var(--xmd-ink-3);border-radius:var(--xmd-r-sm);padding:11px 14px;box-shadow:var(--xmd-e4);font-size:13px;opacity:0;transform:translateY(10px);transition:opacity var(--xmd-dur) var(--xmd-ease),transform var(--xmd-dur) var(--xmd-ease);overflow-wrap:anywhere;}
.tmd-toast-item.show {opacity:1;transform:none;}
.tmd-toast-item svg {width:16px;height:16px;color:var(--xmd-ink-2);}
.tmd-toast-error {border-left-color:var(--xmd-danger);}
.tmd-toast-error svg {color:var(--xmd-danger);}
.tmd-toast-success {border-left-color:var(--xmd-success);}
.tmd-toast-success svg {color:var(--xmd-success);}

/* --- Page-level original image controls --- */
.xmd-float {position:fixed;z-index:100000;display:inline-flex;align-items:center;gap:8px;height:40px;padding:0 16px;border:1px solid var(--xmd-line);border-radius:var(--xmd-r-pill);background:var(--xmd-surface);color:var(--xmd-ink);box-shadow:var(--xmd-shadow);font:600 12px/1 var(--xmd-font);cursor:pointer;transition:transform var(--xmd-dur) var(--xmd-ease),background var(--xmd-dur) var(--xmd-ease),border-color var(--xmd-dur) var(--xmd-ease);}
.xmd-float svg {width:16px;height:16px;color:var(--xmd-ink);}
.xmd-float:hover {transform:translateY(-2px);border-color:var(--xmd-ink-3);}
.xmd-float:active {transform:scale(.96);}
.xmd-float:disabled {opacity:.6;cursor:progress;transform:none;}
.xmd-float[hidden] {display:none !important;}
#xmd-lightbox-btn {top:14px;left:64px;}
.xmd-grid-badge {position:absolute;right:6px;bottom:6px;z-index:20;display:inline-flex;align-items:center;justify-content:center;width:30px;height:30px;padding:0;border:1px solid rgba(255,255,255,.28);border-radius:var(--xmd-r-pill);background:rgba(15,20,25,.74);color:#fff;cursor:pointer;opacity:.85;box-shadow:0 2px 8px #0005;transition:opacity var(--xmd-dur) var(--xmd-ease),transform var(--xmd-dur) var(--xmd-ease),background var(--xmd-dur) var(--xmd-ease);}
.xmd-grid-badge svg {width:16px;height:16px;}
.xmd-grid-badge:hover {opacity:1;transform:scale(1.1);background:var(--xmd-accent);}
.xmd-grid-badge:active {transform:scale(.94);}
.xmd-grid-badge[data-state=done] {background:var(--xmd-success);opacity:1;}
.xmd-grid-badge[data-state=failed] {background:var(--xmd-danger);opacity:1;}
.xmd-grid-badge span {font:600 14px/1 var(--xmd-font);}
@media(max-width:540px){#xmd-lightbox-btn {top:10px;left:56px;height:36px;padding:0 12px;}#xmd-grid-pill {right:72px;bottom:16px;}}

/* --- Photo batch selection --- */
/* Light chip: no dark scrim on the thumbnail. White stays legible on both
   light and dark artwork, and the hairline keeps it visible on white images. */
.xmd-pick-label {position:absolute;top:6px;right:6px;z-index:22;width:24px;height:24px;display:flex;align-items:center;justify-content:center;
  background:rgba(255,255,255,.92);border:1px solid rgba(15,20,25,.14);border-radius:var(--xmd-r-sm);cursor:pointer;
  box-shadow:var(--xmd-e1);}
.xmd-pick-label:hover {background:var(--xmd-surface);border-color:var(--xmd-ink-3);}
.xmd-pick-label .xmd-pick {width:15px;height:15px;margin:0;cursor:pointer;accent-color:var(--xmd-accent);}
.xmd-picked {outline:2px solid var(--xmd-accent);outline-offset:-2px;}
.xmd-marquee {position:fixed;z-index:100010;border:1px solid var(--xmd-accent);background:var(--xmd-accent-soft);pointer-events:none;}
/* One container, two states: collapsed = button only, expanded = actions + button.
   Being a single element there is no seam to align. */
.xmd-grid-pill {position:fixed;z-index:100000;right:88px;bottom:24px;display:flex;align-items:center;height:40px;max-width:calc(100vw - 24px);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-pill);background:var(--xmd-surface);box-shadow:var(--xmd-shadow);font-family:var(--xmd-font);overflow:hidden;isolation:isolate;transition:border-color var(--xmd-dur) var(--xmd-ease);}
.xmd-grid-pill.expanded {border-color:var(--xmd-accent);}
.xmd-grid-pill[hidden] {display:none !important;}
.xmd-batch-bar {display:flex;align-items:center;gap:6px;height:100%;padding:0 6px 0 14px;flex-wrap:nowrap;}
/* Collapsed: the action strip folds away and only the toggle button remains. */
.xmd-grid-pill.collapsed .xmd-batch-bar {display:none;}
.xmd-grid-pill.collapsed .xmd-grid-main {padding:0 16px;}
/* Collecting: a light sweeps around the pill's border. */
.xmd-grid-pill.collecting::after {content:'';position:absolute;inset:0;border-radius:inherit;padding:2px;pointer-events:none;
  background:linear-gradient(90deg,transparent 0%,var(--xmd-accent) 45%,transparent 90%);background-size:42% 100%;background-repeat:no-repeat;
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude;
  animation:xmd-marquee 1.15s linear infinite;}
@keyframes xmd-marquee {from{background-position:-50% 0;}to{background-position:150% 0;}}
/* Main toggle lives inside the pill; it owns no border of its own. */
.xmd-grid-pill .xmd-grid-main {display:inline-flex;align-items:center;justify-content:center;gap:8px;height:100%;border:0;background:transparent;color:var(--xmd-ink);font:600 12px/1 var(--xmd-font);padding:0 16px;cursor:pointer;white-space:nowrap;transition:background var(--xmd-dur) var(--xmd-ease);}
.xmd-grid-pill .xmd-grid-main svg {width:16px;height:16px;flex:none;color:var(--xmd-ink);}
.xmd-grid-pill.expanded .xmd-grid-main svg {color:var(--xmd-accent);}
.xmd-grid-pill .xmd-grid-main:hover {background:var(--xmd-surface-3);}
.xmd-grid-pill.expanded .xmd-grid-main {color:var(--xmd-accent);padding:0 14px 0 10px;}
.xmd-batch-bar .xmd-batch-count {font-size:12px;color:var(--xmd-ink-2);font-weight:600;padding:0 6px;white-space:nowrap;flex:none;}
.xmd-batch-bar button {height:28px;border:1px solid var(--xmd-line);background:var(--xmd-surface);color:var(--xmd-ink-2);border-radius:var(--xmd-r-sm);font:inherit;font-size:12px;padding:0 11px;cursor:pointer;white-space:nowrap;flex:none;display:inline-flex;align-items:center;justify-content:center;}
.xmd-batch-bar button:hover {background:var(--xmd-surface-3);}
.xmd-batch-bar .xmd-batch-download {width:28px;height:28px;padding:0;border-radius:50%;background:var(--xmd-action);border-color:var(--xmd-action);color:var(--xmd-action-ink);margin-left:2px;}
.xmd-batch-bar .xmd-batch-download svg {width:15px;height:15px;display:block;color:var(--xmd-action-ink);}
.xmd-batch-bar .xmd-batch-download:hover {background:var(--xmd-action-hover);}
/* Auto-all split control: [暂停 | 取消] divided by a bold bar, not two boxes. */
.xmd-batch-bar .xmd-batch-allphotos.split {border-color:var(--xmd-line);padding:0;gap:0;overflow:hidden;}
.xmd-batch-bar .xmd-batch-allphotos.split .seg {height:100%;display:inline-flex;align-items:center;justify-content:center;padding:0 10px;border:0;background:transparent;color:var(--xmd-ink-2);font:inherit;font-size:12px;cursor:pointer;}
.xmd-batch-bar .xmd-batch-allphotos.split .seg:hover {background:var(--xmd-surface-3);}
.xmd-batch-bar .xmd-batch-allphotos.split .seg.stop:hover {color:var(--xmd-danger);}
.xmd-batch-bar .xmd-batch-allphotos.split .divider {width:2px;align-self:stretch;background:var(--xmd-line);flex:none;}
.xmd-batch-bar .xmd-batch-allphotos.split .seg.paused {color:var(--xmd-accent);font-weight:600;}
.xmd-batch-bar .xmd-batch-download {margin-left:auto;width:34px;height:34px;padding:0;display:inline-flex;align-items:center;justify-content:center;background:var(--xmd-accent);color:#fff;border-color:var(--xmd-accent);}
.xmd-batch-bar .xmd-batch-download svg {width:15px;height:15px;display:block;}
.xmd-batch-bar .xmd-batch-download:hover {background:var(--xmd-action-hover);}
html.xmd-visual-simple .xmd-batch-bar {box-shadow:none;}

/* --- Success confetti --- */
.xmd-confetti {position:fixed;inset:0;z-index:100002;pointer-events:none;overflow:hidden;}
.xmd-confetti i {position:absolute;left:50%;top:60%;width:7px;height:11px;border-radius:2px;background:var(--xmd-accent);opacity:.9;transform:translate(var(--x),0) rotate(0);animation:xmd-confetti var(--d,3000ms) cubic-bezier(.15,.7,.3,1) forwards;}
.xmd-confetti i:nth-child(3n) {background:var(--xmd-success);}
.xmd-confetti i:nth-child(4n) {background:var(--xmd-warning);}
.xmd-confetti i:nth-child(5n) {background:var(--xmd-danger);}
@keyframes xmd-confetti {0%{opacity:1;transform:translate(var(--x),0) rotate(0)}100%{opacity:0;transform:translate(var(--x),-70vh) rotate(720deg)}}
html.xmd-visual-simple .xmd-confetti {display:none;}

/* --- Download dock + panel (v3.6) --- */
.tmd-notifier {cursor:pointer;user-select:none;}
.tmd-notifier:hover {background:var(--xmd-surface-2);box-shadow:var(--xmd-shadow);transform:translateY(-1px);opacity:1;}
.tmd-notifier:not(.running) {opacity:.72;}
.tmd-notifier.xmd-dock-hidden {display:none !important;}
/* Neutralise the UA popover defaults (margin:auto centring, border, padding)
   so the panel keeps its own coordinates and look. */
/* The UA sheet centres popovers with margin:auto and pins all four insets.
   Clear the top/right insets only -- left + bottom must survive (they are the
   variables the panel is actually positioned by). */
.xmd-dock-panel[popover] {margin:0;padding:0;border:1px solid var(--xmd-line);
  top:auto;right:auto;left:var(--xmd-panel-x,16px);bottom:var(--xmd-panel-y,56px);}
.xmd-dock-panel {position:fixed;left:var(--xmd-panel-x,16px);bottom:var(--xmd-panel-y,56px);width:min(var(--xmd-panel-w,390px),calc(100vw - 24px));height:min(var(--xmd-panel-h,560px),calc(100vh - 24px));display:flex;flex-direction:column;background:var(--xmd-surface);color:var(--xmd-ink);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-lg);box-shadow:var(--xmd-shadow);z-index:10001;font-family:var(--xmd-font);transform-origin:bottom left;transform:scale(.6) translateY(8px);opacity:0;visibility:hidden;pointer-events:none;transition:transform var(--xmd-dur) var(--xmd-ease),opacity var(--xmd-dur) var(--xmd-ease),visibility 0s linear var(--xmd-dur);overflow:hidden;}
/* Four corner grips: each resizes width and height freely from that corner. */
/* Invisible hit areas: they only provide the resize cursor, no visible mark. */
.xmd-dock-panel .xmd-grip {position:absolute;width:14px;height:14px;z-index:3;touch-action:none;background:transparent;}
.xmd-dock-panel .xmd-grip-nw {left:0;top:0;cursor:nwse-resize;}
.xmd-dock-panel .xmd-grip-ne {right:0;top:0;cursor:nesw-resize;}
.xmd-dock-panel .xmd-grip-sw {left:0;bottom:0;cursor:nesw-resize;}
.xmd-dock-panel .xmd-grip-se {right:0;bottom:0;cursor:nwse-resize;}
.xmd-dock-panel.dragging,.xmd-dock-panel.resizing {transition:none;user-select:none;}
/* During a drag the panel changes width/height every frame. Promote it to its
   own layer and contain its layout so the browser does not reflow the page or
   repaint unrelated overlays. */
.xmd-dock-panel.dragging,.xmd-dock-panel.resizing {contain:layout paint;will-change:width,height;}
.xmd-dock-panel.dragging .xmd-dock-list,.xmd-dock-panel.resizing .xmd-dock-list {contain:layout paint;}
.xmd-dock-panel.open {transform:scale(1) translateY(0);opacity:1;visibility:visible;pointer-events:auto;transition:transform var(--xmd-dur) var(--xmd-ease),opacity var(--xmd-dur) var(--xmd-ease),visibility 0s;}
html.xmd-visual-simple .xmd-dock-panel {transition-duration:100ms;}
/* cursor:move = drag handle; extra right padding leaves room for the close ✕. */
.xmd-dock-head {display:flex;align-items:center;gap:10px;padding:14px 16px;border-bottom:1px solid var(--xmd-line-soft);flex:none;cursor:move;}
.xmd-dock-head h3 {margin:0 auto 0 0;font-size:14px;font-weight:600;display:flex;align-items:center;gap:8px;letter-spacing:-.01em;}
/* Brand slot is a placeholder for user-supplied art: same footprint either way. */
.xmd-dock-title {gap:8px;}
/* Pixel-art X: a square slot, a 2-step radius, and crispEdges so the pixel
   grid stays sharp at 22px (rounded corners would soften the silhouette).
   The 18x18 grid renders 1:1 at 18px, so every block lands on a whole pixel.
   Keep the colour inherited: the mark must stay inverted against the slot. */
.xmd-brand-slot {width:22px;height:22px;border-radius:4px;display:inline-flex;align-items:center;justify-content:center;
  background:var(--xmd-ink);color:var(--xmd-surface);flex:none;overflow:hidden;}
.xmd-brand-slot svg {width:18px;height:18px;display:block;shape-rendering:crispEdges;color:inherit;}
.xmd-brand-name {font-size:13.5px;font-weight:600;letter-spacing:-.01em;white-space:nowrap;}
/* Today's totals in the filter row. */
.xmd-head-btn {width:30px;height:30px;padding:0;justify-content:center;border-radius:var(--xmd-r-sm);color:var(--xmd-ink-3);}
.xmd-head-btn:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xmd-head-btn[data-action="clear"]:hover {color:var(--xmd-danger);}
.xmd-dock-tools {display:flex;align-items:center;gap:8px;padding:10px 16px;border-bottom:1px solid var(--xmd-line-soft);flex:none;}
.xmd-dock-filters {display:flex;flex-wrap:wrap;gap:4px;flex:1;min-width:0;}
.xmd-dock-filters button {border:0;border-radius:var(--xmd-r-pill);background:transparent;color:var(--xmd-ink-2);font:inherit;font-size:12px;padding:5px 10px;cursor:pointer;white-space:nowrap;display:inline-flex;align-items:center;gap:4px;}
.xmd-dock-filters button:hover {background:var(--xmd-surface-3);}
.xmd-dock-filters button .n {font-size:11px;font-variant-numeric:tabular-nums;color:var(--xmd-ink-3);}
/* Active colours per tab: all=neutral grey, active=twitter blue, failed=deep red, done=emerald. */
.xmd-dock-filters button.active {font-weight:600;}
.xmd-dock-filters button.f-all.active {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xmd-dock-filters button.f-active.active {background:var(--xmd-accent-soft);color:var(--xmd-accent);}
.xmd-dock-filters button.f-failed.active {background:var(--xmd-danger-soft);color:var(--xmd-danger);}
.xmd-dock-filters button.f-done.active {background:var(--xmd-success-soft);color:var(--xmd-success);}
.xmd-dock-sort {flex:none;border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);background:var(--xmd-surface);color:var(--xmd-ink-2);font:inherit;font-size:12px;padding:4px 6px;}
.xmd-dock-list {flex:1;min-height:80px;overflow:auto;padding:10px;background:var(--xmd-surface-2);contain:layout paint;}
/* Empty state as a white card on the grey canvas, matching the group cards. */
/* Paged list footers: one inside a day group, one at the end of the list. */
.xmd-group-more,.xmd-dock-moredays {display:block;width:100%;margin:6px 0 2px;padding:9px 12px;border:1px dashed var(--xmd-line);border-radius:var(--xmd-r-sm);background:transparent;color:var(--xmd-ink-2);font:inherit;font-size:11.5px;cursor:pointer;text-align:center;transition:border-color var(--xmd-dur) var(--xmd-ease),color var(--xmd-dur) var(--xmd-ease);}
.xmd-group-more:hover,.xmd-dock-moredays:hover {border-color:var(--xmd-accent);color:var(--xmd-accent);}
.xmd-dock-moredays {margin-top:10px;}
.xmd-dock-empty {background:var(--xmd-surface);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);
  box-shadow:var(--xmd-e1);padding:34px 20px;text-align:center;}
.xmd-dock-empty .e-ico {display:inline-flex;color:var(--xmd-g-400);margin-bottom:10px;}
.xmd-dock-empty .e-ico svg {width:22px;height:22px;}
.xmd-dock-empty .e-title {font-size:13px;font-weight:600;color:var(--xmd-ink);margin-bottom:5px;}
.xmd-dock-empty .e-note {font-size:12px;color:var(--xmd-ink-3);line-height:1.7;max-width:24em;margin:0 auto;}
.xmd-dock-empty .e-action {margin-top:13px;border:1px solid var(--xmd-line);background:var(--xmd-surface);
  color:var(--xmd-ink-2);font:inherit;font-size:12px;padding:5px 14px;border-radius:var(--xmd-r-pill);cursor:pointer;}
.xmd-dock-empty .e-action:hover {background:var(--xmd-surface-2);color:var(--xmd-ink);border-color:var(--xmd-ink-3);}
.xmd-dock-group {background:var(--xmd-surface);border:1px solid var(--xmd-line);border-radius:var(--xmd-r-sm);box-shadow:var(--xmd-e1);margin-bottom:10px;overflow:hidden;}
.xmd-dock-group-head {display:flex;align-items:center;gap:8px;padding:10px 12px;background:var(--xmd-surface-2);border-bottom:1px solid var(--xmd-line-soft);cursor:pointer;}
.xmd-dock-group-head:hover {background:var(--xmd-surface-3);}
.xmd-dock-group.collapsed .xmd-dock-group-head {border-bottom-color:transparent;}
.xmd-dock-group-head svg.chev {width:14px;height:14px;color:var(--xmd-ink-2);transition:transform var(--xmd-dur) var(--xmd-ease);}
.xmd-dock-group:not(.collapsed) .xmd-dock-group-head svg.chev {transform:rotate(90deg);}
.xmd-dock-group-head .who {font-size:12px;font-weight:600;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;}
.xmd-dock-group-head .xmd-group-right {margin-left:auto;display:inline-flex;align-items:center;gap:8px;flex:none;}
.xmd-dock-group-head .frac {display:inline-flex;align-items:center;gap:7px;font-size:11px;color:var(--xmd-ink-3);white-space:nowrap;font-variant-numeric:tabular-nums;}
/* A thick coloured band reads as progress at a glance, unlike a hairline. */
.xmd-dock-group-head .frac .meter {position:relative;width:60px;height:8px;border-radius:999px;background:var(--xmd-surface-3);overflow:hidden;flex:none;}
.xmd-dock-group-head .frac .meter i {position:absolute;inset:0 auto 0 0;display:block;background:var(--xmd-success);border-radius:999px;transition:width var(--xmd-dur) var(--xmd-ease);}
.xmd-dock-group-head .frac.all-done .meter i {background:var(--xmd-success);}
.xmd-dock-group-head .gaction {border:1px solid var(--xmd-line);background:var(--xmd-surface);color:var(--xmd-ink-2);font:inherit;font-size:11px;cursor:pointer;padding:1px 7px;border-radius:var(--xmd-r-pill);white-space:nowrap;}
.xmd-dock-group-head .gaction:hover {background:var(--xmd-surface-3);color:var(--xmd-ink);}
.xmd-dock-group.collapsed .xmd-dock-rows {display:none;}
/* Row grid: icon | name(flex) | badge stack | delete. State and size share one
   right-aligned column so the badges line up vertically across rows. */
.xmd-dock-row {display:grid;grid-template-columns:16px minmax(0,1fr) auto 22px;align-items:center;gap:9px;padding:0 12px;height:44px;
  /* Native virtualization: rows outside the scroll viewport skip layout and
     paint entirely, which is what makes resizing the panel with hundreds of
     rows cheap. 44px matches the fixed row height so scroll position stays
     stable while a row is skipped. */
  content-visibility:auto;contain-intrinsic-size:auto 44px;}
.xmd-dock-row + .xmd-dock-row {border-top:1px solid var(--xmd-line-soft);}
.xmd-dock-row:hover {background:var(--xmd-surface-2);}
.xmd-dock-row .ficon {width:16px;height:16px;flex:none;color:var(--xmd-ink-3);}
.xmd-dock-row .fname-wrap {position:relative;min-width:0;overflow:hidden;}
.xmd-dock-row .fname {display:block;font-size:12px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;padding-right:13px;}
.xmd-dock-row .fname-wrap.in-history .fname {color:var(--xmd-success);}
/* Corner tab: a small semi-transparent triangle holding the jump glyph. */
.xmd-dock-row .fname-jump {position:absolute;right:0;bottom:-1px;width:14px;height:14px;padding:0;border:0;display:flex;align-items:flex-end;justify-content:flex-end;background:transparent;cursor:pointer;}
.xmd-dock-row .fname-jump::before {content:'';position:absolute;inset:0;background:rgba(140,150,160,.24);clip-path:polygon(100% 0,100% 100%,0 100%);}
.xmd-dock-row .fname-jump svg {position:relative;width:8px;height:8px;margin:0 0 1px 0;color:var(--xmd-ink-2);}
.xmd-dock-row .fname-jump:hover::before {background:rgba(29,155,240,.8);}
.xmd-dock-row .fname-jump:hover svg {color:#fff;}
/* Status reads as a tinted pill; size sits beneath it in the same column. */
.xmd-dock-row .xstack {display:flex;flex-direction:column;align-items:flex-end;gap:2px;min-width:0;}
.xmd-dock-row .xstate-line {display:flex;align-items:center;justify-content:flex-end;gap:4px;min-width:0;}
.xmd-dock-row .fstate {font-size:10.5px;font-weight:600;line-height:1.4;white-space:nowrap;text-align:right;
  padding:2px 7px;border-radius:var(--xmd-r-pill);background:var(--xmd-surface-3);color:var(--xmd-ink-2);}
.xmd-dock-row .fstate.st-running,.xmd-dock-row .fstate.st-retrying {background:var(--xmd-accent-soft);color:var(--xmd-accent);}
.xmd-dock-row .fstate.st-failed {background:var(--xmd-danger-soft);color:var(--xmd-danger);}
.xmd-dock-row .fstate.st-done {background:var(--xmd-success-soft);color:var(--xmd-success);}
.xmd-dock-row .fstate.st-cancelled {background:var(--xmd-surface-3);color:var(--xmd-ink-2);}
.xmd-dock-row .xslot {display:flex;align-items:center;justify-content:flex-end;min-width:0;}
.xmd-dock-row .xmd-row-size {font-size:10.5px;color:var(--xmd-ink-3);font-variant-numeric:tabular-nums;white-space:nowrap;line-height:1.4;}
.xmd-dock-row .xmd-row-size:empty {display:none;}
.xmd-dock-row button.xact {border:0;background:transparent;color:var(--xmd-accent);font:inherit;font-size:11px;cursor:pointer;padding:2px 0;white-space:nowrap;}
.xmd-dock-row button.xact:hover {text-decoration:underline;}
.xmd-dock-row button.xact:disabled {color:var(--xmd-ink-2);opacity:.5;cursor:default;text-decoration:none;}
.xmd-dock-row button.xact-retry {display:inline-flex;align-items:center;justify-content:center;width:20px;height:19px;padding:0;border-radius:var(--xmd-r-pill);background:var(--xmd-danger-soft);color:var(--xmd-danger);transition:background var(--xmd-dur) var(--xmd-ease),color var(--xmd-dur) var(--xmd-ease);}
.xmd-dock-row button.xact-retry svg {width:12px;height:12px;}
.xmd-dock-row button.xact-retry:hover {background:var(--xmd-danger);color:var(--xmd-surface);}
.xmd-dock-row button.xact-resume {display:inline-flex;align-items:center;justify-content:center;padding:2px;color:var(--xmd-success);}
.xmd-dock-row button.xact-resume svg {width:12px;height:12px;}
.xmd-dock-row button.xact-cancel {color:var(--xmd-ink-2);}
/* Delete stays out of the way until the row is hovered or focused. */
.xmd-dock-row button.xmd-row-remove {display:inline-flex;align-items:center;justify-content:center;color:var(--xmd-ink-3);
  background:transparent;border:0;cursor:pointer;padding:3px;border-radius:6px;opacity:0;transition:opacity var(--xmd-dur) var(--xmd-ease);}
.xmd-dock-row button.xmd-row-remove svg {width:13px;height:13px;}
.xmd-dock-row:hover button.xmd-row-remove,
.xmd-dock-row button.xmd-row-remove:focus-visible {opacity:1;}
.xmd-dock-row button.xmd-row-remove:hover {color:var(--xmd-danger);background:var(--xmd-danger-soft);}
.xmd-dock-actions {display:flex;align-items:center;gap:4px;flex:none;}
.xmd-head-btn {display:inline-flex;align-items:center;justify-content:center;gap:4px;white-space:nowrap;border:1px solid transparent;border-radius:var(--xmd-r-pill);background:transparent;color:var(--xmd-ink-2);font:inherit;font-size:11px;padding:4px 7px;cursor:pointer;}
.xmd-head-btn svg {width:17px;height:17px;flex:none;color:var(--xmd-ink);}
.xmd-head-btn:hover {background:var(--xmd-surface-3);}
.xmd-head-btn:disabled {opacity:.4;cursor:default;background:transparent;}
.xmd-head-btn:disabled svg {color:var(--xmd-ink-2);}
html.xmd-visual-rich .xmd-dock-panel {box-shadow:var(--xmd-e5);}

/* --- Sensitive media --- */
`,
    css_ss: `
/* show sensitive in media tab */
li[role="listitem"]>div>div>div>div:not(:last-child) {filter: none;}
li[role="listitem"]>div>div>div>div+div:last-child {display: none;}
`,
    svg: '<g class="download">' + ICONS.download + '</g>' +
      '<g class="completed">' + ICONS['circle-check'] + '</g>' +
      '<g class="loading">' + ICONS['loader-circle'] + '</g>' +
      '<g class="failed">' + ICONS['circle-alert'] + '</g>'
  };
})();

        return TMD;
    })();

    // --- Progress stack: transient per-file bars above the dock (v3.7) ---
    const progressStack = (function () {
      const downloader = mediaDownloader.downloader;
      // Progress copy for the current page language, resolved lazily.
      const P = () => mediaDownloader.strings().progress;
      let host = null;
      const items = new Map(); // id -> {node, state, timer}
      // Notification visibility is separate from record lifetime: closing or
      // fading a bar must never bring it back when a later download re-renders.
      const closed = new Set();

      function ensure() {
        if (host) return;
        host = document.createElement('div');
        host.className = 'xmd-progress-stack';
        document.body.appendChild(host);
      }

      function stateLabel(state) {
        return mediaDownloader.strings().progress.state[state] || state;
      }

      // A finished notification must always be removed, even if the very first
      // render already sees the terminal state (common with parallel batches,
      // where running→done can happen between two coalesced renders).
      function scheduleDismiss(item, id) {
        if (item.timer) return;
        item.timer = setTimeout(() => {
          item.node.classList.add('fading');
          setTimeout(() => {
            item.node.remove();
            items.delete(id);
            closed.add(id); // finished notifications stay closed
          }, 600);
        }, 900);
      }

      const formatRate = bytesPerSec => {
        const n = Number(bytesPerSec);
        if (!n || n <= 0) return '';
        return formatBytes(n) + '/s';
      };

      function makeBar(row) {
        const node = document.createElement('div');
        node.className = 'xmd-progress-item';
        node.dataset.state = row.state;
        const typeIcon = row.type === 'video' ? 'video' : 'image';
        node.innerHTML =
          '<div class="xp-head">' +
            '<span class="xp-icon">' + icon(typeIcon, 15) + '</span>' +
            '<span class="xp-name"></span>' +
            '<span class="xp-pct"></span>' +
          '</div>' +
          '<div class="xp-foot">' +
            '<div class="xp-bar"><div class="xp-fill"></div></div>' +
            '<div class="xp-actions">' +
              '<button type="button" class="xp-toggle" aria-label="' + P().pause + '" title="' + P().pause + '"></button>' +
              '<button type="button" class="xp-close" aria-label="' + P().close + '" title="' + P().close + '">' + icon('x', 13) + '</button>' +
            '</div>' +
          '</div>';
        node.querySelector('.xp-name').textContent = (row.total > 1 ? '#' + row.index + ' ' : '') + row.name;
        const toggle = node.querySelector('.xp-toggle');
        const updateActions = state => {
          const canPause = ['queued', 'running', 'retrying'].includes(state);
          toggle.innerHTML = icon(canPause ? 'pause' : 'play', 13);
          toggle.setAttribute('aria-label', canPause ? P().pause : P().resume);
          toggle.title = canPause ? P().pause : P().resume;
          toggle.disabled = state === 'done';
        };
        const isPhoto = String(row.id).startsWith('photo-');
        toggle.addEventListener('click', () => {
          const current = items.get(row.id);
          if (!current) return;
          if (current.state === 'done') return;
          const canPause = ['queued', 'running', 'retrying'].includes(current.state);
          if (isPhoto) {
            if (canPause) photoTasks.pause(row.id);
            else photoTasks.resume(row.id);
          } else {
            if (canPause) downloader.cancelFile(row.id);
            else downloader.retryFile(row.id);
          }
          render();
        });
        node.querySelector('.xp-close').addEventListener('click', () => {
          // Closing a notification only hides the bar; the download record stays
          // in the panel and can still be managed there.
          const current = items.get(row.id);
          if (current && current.timer) clearTimeout(current.timer);
          closed.add(row.id);
          items.delete(row.id);
          node.remove();
        });
        updateActions(row.state);
        return {node, updateActions};
      }

      function render() {
        if (!host) return;
        const allRows = downloader.snapshot().concat(photoTasks.snapshot());
        const liveIds = new Set(allRows.map(r => r.id));
        // Drop closed markers whose records no longer exist, so a re-used id or
        // a future record cannot be suppressed forever.
        for (const id of closed) if (!liveIds.has(id)) closed.delete(id);
        // A record that becomes active again (e.g. photo resume) must show its bar.
        allRows.forEach(r => {
          if (['queued', 'running', 'retrying'].includes(r.state)) closed.delete(r.id);
        });
        const rows = allRows.filter(r => !closed.has(r.id));
        const live = new Set(rows.map(r => r.id));
        // Remove bars whose records were dismissed elsewhere.
        for (const [id, item] of items) {
          if (!live.has(id)) {
            if (item.timer) clearTimeout(item.timer);
            item.node.remove();
            items.delete(id);
          }
        }
        rows.forEach(row => {
          let item = items.get(row.id);
          if (!item) {
            const built = makeBar(row);
            // No initial state: force the transition block below to run on the
            // first render, so a bar first seen as done still gets dismissed.
            item = {node: built.node, updateActions: built.updateActions, state: null, timer: null};
            items.set(row.id, item);
            host.appendChild(item.node);
          }
          const pctNode = item.node.querySelector('.xp-pct');
          if (item.state !== row.state) {
            item.state = row.state;
            item.node.dataset.state = row.state;
            item.updateActions(row.state);
            pctNode.textContent = stateLabel(row.state);
            if (row.state !== 'done' && item.timer) {
              clearTimeout(item.timer); // a revived bar must not keep a stale dismissal
              item.timer = null;
            }
            if (row.state === 'done') {
              // Green first, then fade out after a short beat.
              scheduleDismiss(item, row.id);
            } else if (row.state === 'failed') {
              pctNode.textContent = row.error ? P().failPrefix + row.error : P().failed;
            }
          }
          // Byte-level progress when the download path reports it. Otherwise
          // fall back to the item counter (photo batches) or the state text.
          const fillNode = item.node.querySelector('.xp-fill');
          const active = ['running', 'retrying'].includes(row.state);
          if (active && row.bytesTotal > 0 && row.bytes > 0) {
            const pct = Math.min(100, Math.round(row.bytes / row.bytesTotal * 100));
            const rate = formatRate(row.rate);
            pctNode.textContent = pct + '%' + (rate ? ' · ' + rate : '');
            pctNode.title = formatBytes(row.bytes) + ' / ' + formatBytes(row.bytesTotal);
            fillNode.style.width = pct + '%';
            fillNode.style.animation = 'none';
            item.node.classList.add('xmd-has-bytes');
          } else {
            fillNode.style.width = '';
            fillNode.style.animation = '';
            item.node.classList.remove('xmd-has-bytes');
            if (row.total > 0 && ['running', 'queued', 'retrying'].includes(row.state)) {
              pctNode.textContent = `${row.index}/${row.total}`;
            }
          }
        });
      }

      // In-place byte update for a single bar — no full render.
      function patch(record) {
        if (!host) return;
        const item = items.get(record.id);
        if (!item || closed.has(record.id)) return;
        if (!record.bytesTotal || !record.bytes) return;
        const pct = Math.min(100, Math.round(record.bytes / record.bytesTotal * 100));
        const rate = formatRate(record.rate);
        const pctNode = item.node.querySelector('.xp-pct');
        const fillNode = item.node.querySelector('.xp-fill');
        pctNode.textContent = pct + '%' + (rate ? ' · ' + rate : '');
        pctNode.title = formatBytes(record.bytes) + ' / ' + formatBytes(record.bytesTotal);
        fillNode.style.width = pct + '%';
        fillNode.style.animation = 'none';
        item.node.classList.add('xmd-has-bytes');
      }

      return {
        init: function () {
          ensure();
          downloader.subscribe(render);
          downloader.subscribeProgress(patch);
          photoTasks.subscribe(render);
          render();
        }
      };
    })();

    // Human-readable file size; empty when unknown so rows stay clean.
    const formatBytes = bytes => {
      const n = Number(bytes);
      if (!n || n <= 0) return '';
      if (n < 1024) return n + ' B';
      const units = ['KB', 'MB', 'GB'];
      let value = n / 1024, i = 0;
      while (value >= 1024 && i < units.length - 1) { value /= 1024; i++; }
      return (value >= 100 ? value.toFixed(0) : value.toFixed(1)).replace(/\.0$/, '') + ' ' + units[i];
    };

    // --- Download dock: anchored flyout panel for per-file management (v3.6) ---
    const downloadPanel = (function () {
      const downloader = mediaDownloader.downloader;
      let dock, panel, listNode, filterButtons = [], filter = 'all', sortKey = 'recent', open = false;
      const collapsed = new Set();
      const collapsedTouched = new Set(); // days the user toggled themselves
      let clickAway, suppressClickAway = false;
      // Overlays that belong to the suite itself. Interacting with any of them
      // must not count as "clicked outside the panel", otherwise opening the
      // panel and then pausing a batch would close it.
      const OWN_UI = [
        '.tmd-settings', 'dialog', '.tmd-bulk-widget', '.tmd-bulk-progress',
        '.tmd-toast-item', '.xmd-progress-stack', '.xmd-float', '.xmd-grid-pill',
        '.xmd-batch-bar', '.xmd-grid-badge', '.xmd-pick-label', '.xmd-pick',
        '.xmd-marquee', '.xmd-confetti'
      ].join(', ');
      // Panel geometry is user-adjustable (drag to move, corner grips to resize)
      // and remembered; the CSS clamps everything to the viewport.
      const LAYOUT_KEY = 'panel_layout';
      const DEFAULT_W = 390, DEFAULT_H = 560, MIN_W = 300, MIN_H = 220;
      let layout = null; // {x, y, w, h} in px, x/y measured from left/bottom

      // Panel copy for the current page language. Resolved lazily because build()
      // can run before mediaDownloader.init() has picked a language.
      const S = () => mediaDownloader.strings().panel;
      const make = (tag, cls, html) => {
        const node = document.createElement(tag);
        if (cls) node.className = cls;
        if (html != null) node.innerHTML = html;
        return node;
      };
      const label = (name, size = 14) => icon(name, size);

      // Clamp a layout to the viewport so a saved position never lands offscreen.
      function clampLayout(next) {
        const vw = window.innerWidth, vh = window.innerHeight;
        const w = Math.max(MIN_W, Math.min(Math.round(next.w), vw - 24));
        const h = Math.max(MIN_H, Math.min(Math.round(next.h), vh - 24));
        const x = Math.max(8, Math.min(Math.round(next.x), vw - w - 8));
        const y = Math.max(8, Math.min(Math.round(next.y), vh - h - 8));
        return {x, y, w, h};
      }

      function applyLayout(next, persist) {
        layout = clampLayout(next);
        if (panel) {
          panel.style.setProperty('--xmd-panel-w', layout.w + 'px');
          panel.style.setProperty('--xmd-panel-h', layout.h + 'px');
          panel.style.setProperty('--xmd-panel-x', layout.x + 'px');
          panel.style.setProperty('--xmd-panel-y', layout.y + 'px');
        }
        if (persist) {
          try { GM_setValue(LAYOUT_KEY, layout); } catch (_) {}
        }
      }

      function restoreLayout() {
        const saved = GM_getValue(LAYOUT_KEY, null);
        if (saved && Number.isFinite(saved.w) && saved.w > 0) {
          applyLayout(saved, false);
        } else {
          // No saved layout: start bottom-left of the dock, like before.
          const vw = window.innerWidth, vh = window.innerHeight;
          applyLayout({x: 16, y: 56, w: DEFAULT_W, h: DEFAULT_H}, false);
        }
      }

      // One pointer-drag implementation for moving and for the four grips.
      function bindDrag(target, mode) {
        if (!target || !panel) return;
        let startX = 0, startY = 0, startRect = null, active = false;
        let pending = null, rafId = 0;
        // Coalesce pointermove bursts into one layout write per animation frame.
        // Without this the width/height rewrite (and its reflow) runs many times
        // per frame, which is what makes dragging a long list stutter.
        const flush = () => {
          rafId = 0;
          if (!pending) return;
          const next = pending;
          pending = null;
          applyLayout(next, false);
        };
        const queueLayout = next => {
          pending = next;
          if (!rafId) rafId = requestAnimationFrame(flush);
        };
        const onMove = event => {
          if (!active) return;
          const dx = event.clientX - startX;
          const dy = event.clientY - startY;
          let {x, y, w, h} = startRect;
          // Panel is anchored to bottom: dragging up (negative dy) grows height
          // upward while y (bottom offset) stays put.
          if (mode === 'move') {
            x = startRect.x + dx;
            y = startRect.y - dy;
          } else {
            if (mode.includes('e')) w = startRect.w + dx;
            if (mode.includes('w')) { w = startRect.w - dx; x = startRect.x + dx; }
            if (mode.includes('s')) { h = startRect.h + dy; y = startRect.y - dy; }
            if (mode.includes('n')) h = startRect.h - dy;
            // Keep the opposite corner pinned when clamping.
            if (w < MIN_W) { if (mode.includes('w')) x = startRect.x + (startRect.w - MIN_W); w = MIN_W; }
            if (h < MIN_H) { if (mode.includes('s')) y = startRect.y - (startRect.h - MIN_H); h = MIN_H; }
          }
          queueLayout({x, y, w, h});
        };
        const onUp = () => {
          if (!active) return;
          active = false;
          if (rafId) { cancelAnimationFrame(rafId); rafId = 0; }
          if (pending) { const next = pending; pending = null; applyLayout(next, false); }
          panel.classList.remove('dragging', 'resizing');
          document.removeEventListener('pointermove', onMove);
          document.removeEventListener('pointerup', onUp);
          if (layout) applyLayout(layout, true);
          // Swallow the click that follows a drag so the panel is not closed.
          setTimeout(() => { suppressClickAway = false; }, 0);
        };
        target.addEventListener('pointerdown', event => {
          if (event.button !== 0) return;
          event.preventDefault();
          event.stopPropagation();
          suppressClickAway = true;
          active = true;
          startX = event.clientX;
          startY = event.clientY;
          startRect = layout ? {...layout} : {x: 16, y: 56, w: DEFAULT_W, h: DEFAULT_H};
          panel.classList.add(mode === 'move' ? 'dragging' : 'resizing');
          document.addEventListener('pointermove', onMove);
          document.addEventListener('pointerup', onUp);
        });
      }

      function bindInteractions() {
        if (!panel) return;
        bindDrag(panel.querySelector('.xmd-dock-head'), 'move');
        ['nw', 'ne', 'sw', 'se'].forEach(corner => bindDrag(panel.querySelector('.xmd-grip-' + corner), corner));
      }

      function build() {
        if (panel && panel.isConnected) return true; // idempotent: never bind twice
        dock = document.querySelector('.tmd-notifier');
        if (!dock) {
          downloader.update();
          dock = document.querySelector('.tmd-notifier');
        }
        if (!dock) return false;
        dock.title = S().open;
        dock.style.cursor = 'pointer';
        dock.setAttribute('role', 'button');
        dock.setAttribute('aria-label', S().open);
        dock.tabIndex = 0;

        panel = make('div', 'xmd-dock-panel');
        panel.setAttribute('role', 'dialog');
        panel.setAttribute('aria-label', S().title);
        // Top layer: without this, any transform/filter on an ancestor of <body>
        // (X applies both) turns position:fixed into "fixed to that ancestor",
        // so the panel drifts along with page scroll. A popover escapes every
        // ancestor containing block. Manual = we handle dismissal ourselves.
        panel.setAttribute('popover', 'manual');
        head();
        tools();
        listNode = make('div', 'xmd-dock-list');
        panel.appendChild(listNode);
        ['nw', 'ne', 'sw', 'se'].forEach(corner => {
          const grip = make('div', 'xmd-grip xmd-grip-' + corner);
          grip.setAttribute('aria-hidden', 'true');
          panel.appendChild(grip);
        });
        document.body.appendChild(panel);
        restoreLayout();
        bindInteractions();

        dock.addEventListener('click', toggle);
        dock.addEventListener('keydown', event => {
          if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); toggle(); }
        });
        clickAway = event => {
          if (!open || suppressClickAway) return;
          // Only a real user click may dismiss the panel. Saving a file creates
          // an <a download> and calls click() on it; that synthetic click bubbles
          // to document and used to close the panel every time a file finished.
          if (event.isTrusted === false) return;
          const target = event.target;
          if (!target || !target.closest) return;
          if (panel.contains(target) || dock.contains(target)) return;
          // The suite's own overlays are used alongside the panel, not instead of it.
          if (target.closest(OWN_UI)) return;
          closePanel();
        };
        document.addEventListener('click', clickAway, true);
        document.addEventListener('keydown', event => {
          if (!open || event.key !== 'Escape') return;
          // A modal dialog owns Escape while it is open, so dismissing the
          // settings must not take the panel down with it.
          if (document.querySelector('dialog[open]')) return;
          closePanel();
        });
        window.addEventListener('resize', () => { if (open) position(); });
        downloader.subscribe(render);
        downloader.subscribeProgress(record => {
          if (!open || !record.bytesTotal || !record.bytes) return;
          const key = mediaDownloader.records.keyOf(record);
          const row = listNode.querySelector('[data-key="' + CSS.escape(key) + '"]');
          const state = row && row.querySelector('.fstate');
          if (!state) return;
          const pct = Math.min(100, Math.round(record.bytes / record.bytesTotal * 100));
          state.textContent = pct + '%' + (record.rate > 0 ? ' · ' + formatBytes(record.rate) + '/s' : '');
        });
        photoTasks.subscribe(render);
        document.addEventListener('xmd-history-changed', render);
        // Another tab's download finished and wrote to storage.
        document.addEventListener('xmd-records-external', render);
        document.addEventListener('xmd-size-ready', render);
        render();
        return true;
      }

      function head() {
        const header = make('header', 'xmd-dock-head');
        // Left cluster: pixel-art X mark + title, then the light/dark switch.
        // Today's totals moved to the filter row.
        const title = make('h3', 'xmd-dock-title');
        title.innerHTML =
          '<span class="xmd-brand-slot" aria-hidden="true">' + BRAND_X + '</span>' +
          '<span class="xmd-brand-name">' + S().title + '</span>';

        // Action buttons live in the title bar now (the old footer is gone).
        const actions = make('div', 'xmd-dock-actions');
        const retry = make('button', 'xmd-head-btn', label('rotate-ccw', 17));
        retry.type = 'button';
        retry.dataset.action = 'retry';
        retry.title = S().retryFailed;
        retry.addEventListener('click', () => {
          downloader.retryFailed();
          photoTasks.retryFailed();
          render();
        });
        const clear = make('button', 'xmd-head-btn', label('trash-2', 17));
        clear.type = 'button';
        clear.dataset.action = 'clear';
        clear.title = S().clearDone;
        clear.addEventListener('click', () => {
          if (!confirm(S().clearConfirm)) return;
          // Capture affected post ids before clearing, then drop history markers
          // for posts that no longer have any panel record.
          const affected = new Set(downloader.snapshot()
            .filter(r => ['done', 'cancelled'].includes(r.state))
            .map(r => r.postId).filter(Boolean));
          mediaDownloader.records.all()
            .filter(r => ['done', 'cancelled'].includes(r.state))
            .forEach(r => { if (r.postId) affected.add(r.postId); });
          downloader.clearCompleted();
          photoTasks.clearCompleted();
          mediaDownloader.records.clear(['done', 'cancelled']);
          affected.forEach(syncHistoryAfterRemoval);
          render();
        });
        const settings = make('button', 'xmd-head-btn', label('settings', 17));
        settings.type = 'button';
        settings.dataset.action = 'settings';
        settings.title = S().openSettings;
        // Keep the download panel open behind the settings dialog.
        settings.addEventListener('click', () => mediaDownloader.settings());
        actions.append(retry, clear, settings);
        // No close badge: the dock entry, click-away and Esc already close the
        // panel, and the header now has room for the three enlarged actions.
        header.append(title, actions);
        panel.appendChild(header);
      }

      function tools() {
        const bar = make('div', 'xmd-dock-tools');
        const filters = make('div', 'xmd-dock-filters');
        filterButtons = [];
        [['all', S().filters.all], ['active', S().filters.active],
          ['failed', S().filters.failed], ['done', S().filters.done]].forEach(([key, text]) => {
          const button = make('button', filter === key ? 'active' : '', text + '<span class="n">0</span>');
          button.type = 'button';
          button.dataset.filter = key;
          button.classList.add('f-' + key);
          button.addEventListener('click', () => {
            filter = key;
            filters.querySelectorAll('button').forEach(b => b.classList.toggle('active', b.dataset.filter === key));
            render();
          });
          filters.appendChild(button);
          filterButtons.push(button);
        });
        const select = make('select', 'xmd-dock-sort',
          '<option value="recent">' + S().sort.recent + '</option>' +
          '<option value="oldest">' + S().sort.oldest + '</option>' +
          '<option value="state">' + S().sort.state + '</option>');
        select.value = sortKey;
        select.title = S().sortTitle;
        select.addEventListener('change', () => { sortKey = select.value; render(); });
        bar.append(filters, select);
        panel.appendChild(bar);
      }

      // How many day buckets the panel keeps in memory, and how many rows of a
      // single day are rendered before "load more". Both bound the work a single
      // render does, so history can grow without slowing today's view.
      const DAYS_PER_PAGE = 7;
      const ROWS_PER_PAGE = 300;
      let loadedDays = DAYS_PER_PAGE;
      const groupLimits = new Map(); // day -> rendered row limit

      function visibleRecords() {
        // Live in-memory tasks (fresh state) merged with persisted file records
        // (survive reloads). In-memory wins on the same key.
        mediaDownloader.records.ensureRecent(loadedDays);
        const live = downloader.snapshot().concat(photoTasks.snapshot());
        const seen = new Set(live.map(r => mediaDownloader.records.keyOf(r)));
        const saved = mediaDownloader.records.all().filter(r => !seen.has(r.key));
        let rows = live.concat(saved);
        if (filter === 'active') rows = rows.filter(r => ['queued', 'running', 'retrying'].includes(r.state));
        else if (filter === 'failed') rows = rows.filter(r => r.state === 'failed' || r.state === 'cancelled');
        else if (filter === 'done') rows = rows.filter(r => r.state === 'done');
        const order = {running: 0, retrying: 1, queued: 2, failed: 3, cancelled: 4, done: 5};
        if (sortKey === 'state') rows.sort((a, b) => (order[a.state] - order[b.state]) || (b.createdAt - a.createdAt));
        else if (sortKey === 'oldest') rows.sort((a, b) => a.createdAt - b.createdAt);
        else rows.sort((a, b) => b.createdAt - a.createdAt);
        return rows;
      }

      function render() {
        if (!panel) return;
        const counts = downloader.counts();
        // Fold photo tasks into the same counters so the panel reflects all downloads.
        const photoRows = photoTasks.snapshot();
        photoRows.forEach(r => {
          if (['running', 'retrying', 'queued'].includes(r.state)) counts.active++;
          else if (r.state === 'failed') counts.failed++;
          else if (r.state === 'done') counts.done++;
          else if (r.state === 'cancelled') counts.cancelled++;
        });
        // Count persisted-only records too (posts from previous sessions).
        const liveKeys = new Set(downloader.snapshot().concat(photoRows).map(r => mediaDownloader.records.keyOf(r)));
        mediaDownloader.records.all().forEach(r => {
          if (liveKeys.has(r.key)) return;
          if (r.state === 'failed') counts.failed++;
          else if (r.state === 'done') counts.done++;
          else if (r.state === 'cancelled') counts.cancelled++;
        });
        // Counts now live on the filter buttons themselves.
        const filterCounts = {
          all: counts.active + counts.queued + counts.failed + counts.cancelled + counts.done,
          active: counts.active + counts.queued,
          failed: counts.failed + counts.cancelled,
          done: counts.done
        };
        filterButtons.forEach(button => {
          const badge = button.querySelector('.n');
          if (badge) badge.textContent = filterCounts[button.dataset.filter] ?? 0;
        });
        const retryBtn = panel.querySelector('.xmd-head-btn[data-action="retry"]');
        if (retryBtn) retryBtn.disabled = !counts.failed && !counts.cancelled;
        const clearBtn = panel.querySelector('.xmd-head-btn[data-action="clear"]');
        if (clearBtn) clearBtn.disabled = !counts.done && !counts.cancelled;

        const rows = visibleRecords();
        // Feed the dock its today-only totals (same day bucket as the groups).
        const todayKeyOf = ts => {
          const date = new Date(Number(ts) || Date.now());
          return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
        };
        const todayKey = todayKeyOf(Date.now());
        let todayDone = 0, todayFailed = 0;
        rows.forEach(row => {
          if (todayKeyOf(row.createdAt) !== todayKey) return;
          if (row.state === 'done') todayDone++;
          else if (row.state === 'failed' || row.state === 'cancelled') todayFailed++;
        });
        downloader.setTodayStats({done: todayDone, failed: todayFailed});
        listNode.textContent = '';
        if (!rows.length) {
          // Empty state is the one screen every user is guaranteed to meet, so it
          // gets a real card, a reason, and the next step — not one grey line.
          const scope = {active: S().filters.active, failed: S().filters.failed, done: S().filters.done}[filter] || '';
          // Is there anything at all under "all"? Used to offer a way back.
          const savedFilter = filter;
          filter = 'all';
          const other = savedFilter !== 'all' && visibleRecords().length > 0;
          filter = savedFilter;
          const empty = make('div', 'xmd-dock-empty');
          empty.innerHTML =
            '<span class="e-ico">' + label(filter === 'failed' ? 'circle-check' : 'clipboard-list', 22) + '</span>' +
            '<div class="e-title">' + (filter === 'all'
              ? S().empty.all
              : S().empty.filtered.replace('{scope}', scope)) + '</div>' +
            '<div class="e-note">' + (filter === 'all'
              ? S().empty.allNote
              : other ? S().empty.otherNote : S().empty.noneNote) + '</div>';
          if (other) {
            const back = make('button', 'e-action', S().empty.viewAll);
            back.type = 'button';
            back.addEventListener('click', () => {
              filter = 'all';
              filterButtons.forEach(b => b.classList.toggle('active', b.dataset.filter === 'all'));
              render();
            });
            empty.appendChild(back);
          }
          listNode.appendChild(empty);
          return;
        }
        // Group by calendar day (local time): one collapsible section per day.
        const dayOf = ts => {
          const date = new Date(Number(ts) || Date.now());
          return date.getFullYear() + '-' + String(date.getMonth() + 1).padStart(2, '0') + '-' + String(date.getDate()).padStart(2, '0');
        };
        const dayLabel = key => {
          const today = dayOf(Date.now());
          const yesterday = dayOf(Date.now() - 86400000);
          if (key === today) return S().today;
          if (key === yesterday) return S().yesterday;
          const [y, m, d] = key.split('-');
          return S().dateLabel.replace('{y}', y).replace('{m}', Number(m)).replace('{d}', Number(d));
        };
        const groups = new Map();
        rows.forEach(row => {
          const key = dayOf(row.createdAt);
          if (!groups.has(key)) groups.set(key, []);
          groups.get(key).push(row);
        });
        const todayKeyForGroups = dayOf(Date.now());
        groups.forEach((items, key) => {
          // Past days start collapsed: only today is expanded by default, so a
          // long history costs nothing until the user opens a specific day.
          if (!collapsedTouched.has(key) && !collapsed.has(key) && key !== todayKeyForGroups) {
            collapsed.add(key);
            collapsedTouched.add(key);
          }
          const doneCount = items.filter(r => r.state === 'done').length;
          const hasProblem = items.some(r => r.state === 'failed' || r.state === 'cancelled');
          const group = make('div', 'xmd-dock-group' + (collapsed.has(key) ? ' collapsed' : ''));
          const headRow = make('div', 'xmd-dock-group-head');
          const chevron = make('span', null, label('chevron-right', 14));
          chevron.firstChild.classList.add('chev');
          const who = make('span', 'who', dayLabel(key) + ' · ' + (items.length === 1 ? S().itemCountOne : S().itemCount.replace('{count}', items.length)));
          const frac = make('span', 'frac');
          // The number reports the whole group; the coloured band only judges
          // the 20 newest records so a long day's old failures cannot dominate it.
          const recent = items.slice()
            .sort((a, b) => (Number(b.createdAt) || 0) - (Number(a.createdAt) || 0))
            .slice(0, 20);
          const meterDone = recent.filter(r => r.state === 'done').length;
          const pct = recent.length ? Math.round(meterDone / recent.length * 100) : 0;
          frac.innerHTML = '<span class="num">' + doneCount + '/' + items.length + '</span>' +
            '<span class="meter"><i style="width:' + pct + '%"></i></span>';
          frac.title = S().groupTitle
            .replace('{done}', doneCount).replace('{total}', items.length)
            .replace('{recent}', recent.length).replace('{meterDone}', meterDone);
          if (doneCount === items.length) frac.classList.add('all-done');
          // Right cluster keeps the retry action and the count/meter together,
          // with the retry sitting immediately to the left of the count.
          const right = make('span', 'xmd-group-right');
          headRow.append(chevron, who, right);
          if (hasProblem) {
            const retryGroup = make('button', 'gaction', S().retryDay);
            retryGroup.type = 'button';
            retryGroup.addEventListener('click', event => {
              event.stopPropagation();
              items.forEach(item => {
                if (!['failed', 'cancelled'].includes(item.state)) return;
                const id = String(item.id);
                if (id.startsWith('p:')) {
                  if (!item.url) return;
                  const pkey = id.slice(2);
                  if (!mediaDownloader.records.claim('retry:' + pkey)) return;
                  if (isPhotoRecord(item)) {
                    mediaDownloader.records.forget(pkey);
                    pngDownloader.retryPhoto(item)
                      .catch(error => console.warn('[X 媒体下载套件] 原图重试失败', item.url, error))
                      .finally(() => mediaDownloader.records.release('retry:' + pkey));
                  } else {
                    mediaDownloader.records.forget(pkey);
                    downloader.add({
                      url: item.url, name: item.name, key: item.name, photo: item.type !== 'video',
                      postId: item.postId, author: item.author, index: item.index, total: item.total,
                      type: item.type, tweetUrl: item.tweetUrl
                    });
                    mediaDownloader.records.release('retry:' + pkey);
                  }
                } else if (/^photo-/.test(id)) photoTasks.resume(id);
                else downloader.retryFile(id);
              });
              render();
            });
            right.appendChild(retryGroup);
          }
          right.appendChild(frac);
          headRow.addEventListener('click', () => {
            if (collapsed.has(key)) collapsed.delete(key); else collapsed.add(key);
            collapsedTouched.add(key); // the user's choice wins over the default
            group.classList.toggle('collapsed');
          });
          group.appendChild(headRow);
          const rowsNode = make('div', 'xmd-dock-rows');
          // Render only the first N rows of a day; a "load more" row appends the
          // rest in chunks so one huge day cannot build thousands of nodes.
          const limit = groupLimits.get(key) || ROWS_PER_PAGE;
          const shown = items.slice(0, limit);
          shown.forEach(item => rowsNode.appendChild(renderRow(item)));
          if (items.length > shown.length) {
            const more = make('button', 'xmd-group-more',
              S().loadMore.replace('{count}', items.length - shown.length));
            more.type = 'button';
            more.addEventListener('click', event => {
              event.stopPropagation();
              groupLimits.set(key, limit + ROWS_PER_PAGE);
              render();
            });
            rowsNode.appendChild(more);
          }
          group.appendChild(rowsNode);
          listNode.appendChild(group);
        });
        // Offer more history only when the index actually holds older days.
        const totalDays = mediaDownloader.records.dayCount();
        if (totalDays > loadedDays) {
          const moreDays = make('button', 'xmd-dock-moredays',
            S().loadOlderDays.replace('{count}', totalDays - loadedDays));
          moreDays.type = 'button';
          moreDays.addEventListener('click', () => {
            loadedDays += DAYS_PER_PAGE;
            render();
          });
          listNode.appendChild(moreDays);
        }
      }

      // Two-way history sync: download_history marks posts whose media is fully
      // downloaded so batch skips them. Removing a post's last panel record must
      // also drop that marker, otherwise the post can never be downloaded again.
      function syncHistoryAfterRemoval(postId) {
        if (!postId) return;
        // A post still counts as present if any live record OR any persisted
        // record for it remains; only then does its history marker survive.
        const live = downloader.snapshot().some(r => r.postId === postId);
        const saved = mediaDownloader.records.findByPostId(postId).length > 0;
        if (!live && !saved && mediaDownloader.history.has(postId)) mediaDownloader.history.remove(postId);
      }

      // Re-submit a failed/paused record through the right pipeline.
      // How the record was produced. Newer records carry `source`; older ones
      // predate the field, so infer: the photo path stored a bare
      // pbs.twimg.com/media/... base with no query, the video path keeps params.
      function isPhotoRecord(item) {
        if (item.source) return item.source === 'photo';
        const url = String(item.url || '');
        return item.type !== 'video' && /^https:\/\/pbs\.twimg\.com\/media\//.test(url) && !url.includes('?');
      }

      function retryRecord(item) {
        const id = String(item.id);
        if (id.startsWith('p:')) {
          // Persisted-only record (survived a reload). Route it back through the
          // pipeline that created it.
          if (!item.url) return;
          const key = id.slice(2);
          // Another tab may already be re-fetching this exact file.
          if (!mediaDownloader.records.claim('retry:' + key)) return;
          if (isPhotoRecord(item)) {
            mediaDownloader.records.forget(key);
            pngDownloader.retryPhoto(item)
              .catch(error => console.warn('[X 媒体下载套件] 原图重试失败', item.url, error))
              .finally(() => mediaDownloader.records.release('retry:' + key));
          } else {
            mediaDownloader.records.forget(key);
            downloader.add({
              url: item.url, name: item.name, key: item.name, photo: item.type !== 'video',
              postId: item.postId, author: item.author, index: item.index, total: item.total,
              type: item.type, tweetUrl: item.tweetUrl
            });
          }
        } else if (id.startsWith('photo-')) {
          photoTasks.resume(id);
        } else {
          downloader.retryFile(id);
        }
        render();
      }

      function renderRow(item) {
        const row = make('div', 'xmd-dock-row');
        row.dataset.key = mediaDownloader.records.keyOf(item);
        const isPhoto = String(item.id).startsWith('photo-');

        // 1) Type icon
        const typeIcon = item.type === 'video' ? 'video' : 'image';
        const iconNode = make('span', 'ficon', label(typeIcon, 16));
        iconNode.firstChild.classList.add('ficon');

        // 2) File name, with a corner tab in its bottom-right that opens the post.
        const nameWrap = make('span', 'fname-wrap');
        const nameText = (item.total > 1 ? '#' + item.index + ' ' : '') + item.name;
        const name = make('span', 'fname', nameText.replace(/&/g, '&amp;').replace(/</g, '&lt;'));
        name.title = item.name + (item.error ? '\n' + S().failReason + item.error : '');
        nameWrap.appendChild(name);
        if (item.tweetUrl) {
          const jump = make('button', 'fname-jump', label('arrow-up-right', 9));
          jump.type = 'button';
          jump.title = S().openPost;
          jump.setAttribute('aria-label', S().openPost);
          jump.addEventListener('click', event => {
            event.stopPropagation();
            window.open(item.tweetUrl, '_blank', 'noopener');
          });
          nameWrap.appendChild(jump);
        }
        if (!isPhoto && item.postId && mediaDownloader.history.has(item.postId)) {
          nameWrap.classList.add('in-history');
          nameWrap.title = (nameWrap.title ? nameWrap.title + '\n' : '') + S().inHistory;
        }

        // 3) State — only shown when it carries news. A completed file needs no
        // badge: its size already proves it, and 97 green pills would drown the
        // two rows that actually failed. Quiet state = the default.
        const showBadge = item.state !== 'done';
        let stateText = S().state[item.state] || item.state;
        if (['running', 'retrying'].includes(item.state) && item.bytesTotal > 0 && item.bytes > 0) {
          stateText = Math.min(100, Math.round(item.bytes / item.bytesTotal * 100)) + '%';
          if (item.rate > 0) stateText += ' · ' + formatBytes(item.rate) + '/s';
        }
        const state = make('span', 'fstate st-' + item.state, stateText);
        if (!showBadge) state.hidden = true;

        // 4) Size or the state-appropriate action (resume / cancel).
        const tail = make('span', 'xslot');
        let retryIcon = null;
        if (item.state === 'done') {
          const sizeNode = make('span', 'xmd-row-size', formatBytes(item.size));
          sizeNode.title = S().fileSize;
          tail.appendChild(sizeNode);
          if (!item.size && item.url) {
            mediaDownloader.records.probeSize(item.url, bytes => {
              if (!sizeNode.isConnected) return;
              sizeNode.textContent = formatBytes(bytes);
              mediaDownloader.records.setSize(mediaDownloader.records.keyOf(item), bytes);
            });
          }
        } else if (item.state === 'failed') {
          // Retry lives beside the state badge, not as a second line of text.
          retryIcon = make('button', 'xact xact-retry', label('rotate-ccw', 11));
          retryIcon.type = 'button';
          retryIcon.title = S().retryFile;
          retryIcon.setAttribute('aria-label', S().retryFile);
          if (String(item.id).startsWith('p:') && !item.url) {
            retryIcon.disabled = true;
            retryIcon.title = S().noUrl;
          }
          retryIcon.addEventListener('click', () => retryRecord(item));
        } else if (item.state === 'cancelled') {
          // Manually paused: a play triangle resumes it.
          const resume = make('button', 'xact xact-resume', label('play', 12));
          resume.type = 'button';
          resume.title = S().resume;
          resume.setAttribute('aria-label', S().resume);
          resume.addEventListener('click', () => retryRecord(item));
          tail.appendChild(resume);
        } else {
          const cancel = make('button', 'xact xact-cancel', S().cancel);
          cancel.type = 'button';
          cancel.title = S().cancelTitle;
          cancel.addEventListener('click', () => {
            if (isPhoto) photoTasks.pause(item.id);
            else downloader.cancelFile(item.id);
            render();
          });
          tail.appendChild(cancel);
        }

        // 5) Delete the record for real (the notification's ✕ only hides a bar).
        const remove = make('button', 'xmd-row-remove', label('trash-2', 13));
        remove.type = 'button';
        remove.title = S().remove;
        remove.setAttribute('aria-label', S().remove);
        remove.addEventListener('click', () => {
          const id = String(item.id);
          if (id.startsWith('p:')) {
            mediaDownloader.records.forget(id.slice(2));
            syncHistoryAfterRemoval(item.postId);
          } else if (isPhoto) {
            photoTasks.dismiss(item.id);
            mediaDownloader.records.forget(mediaDownloader.records.keyOf(item));
          } else {
            downloader.dismissFile(item.id);
            mediaDownloader.records.forget(mediaDownloader.records.keyOf(item));
            syncHistoryAfterRemoval(item.postId);
          }
          render();
        });

        // State + size/action share one right-aligned column (a badge above a
        // small size/action line), so rows line up without a separate slot.
        const stack = make('span', 'xstack');
        const stateLine = make('span', 'xstate-line');
        stateLine.appendChild(state);
        if (retryIcon) stateLine.appendChild(retryIcon);
        stack.append(stateLine, tail);
        row.append(iconNode, nameWrap, stack, remove);
        return row;
      }

      // The panel is freely draggable, so opening it just re-clamps the saved
      // layout to the current viewport instead of snapping under the dock.
      function position() {
        if (!panel) return;
        if (!layout) restoreLayout();
        else applyLayout(layout, false);
      }

      function showInTopLayer() {
        if (!panel || !panel.showPopover) return;
        try { panel.showPopover(); } catch (error) {} // already shown
      }
      function hideFromTopLayer() {
        if (!panel || !panel.hidePopover) return;
        try { panel.hidePopover(); } catch (error) {} // already hidden
      }

      function openPanel() {
        if (!panel) return;
        position();
        // Enter the top layer first, then force a reflow so the browser has a
        // "hidden" starting frame to animate the open transition from.
        showInTopLayer();
        void panel.offsetHeight;
        panel.classList.add('open');
        // Hide the dock through the downloader, not by touching its class: every
        // progress update re-applies the module's own flag, which would pop the
        // dock back into view underneath the open panel.
        downloader.setNotifierHidden(true);
        open = true;
        render();
      }
      function closePanel() {
        if (!panel || !open) return;
        panel.classList.remove('open');
        open = false;
        // Leave the top layer only after the collapse finishes, otherwise the
        // panel vanishes instantly instead of animating out.
        setTimeout(() => {
          if (open) return;
          hideFromTopLayer();
          downloader.setNotifierHidden(false);
        }, 200);
      }
      function toggle() { if (open) closePanel(); else openPanel(); }

      return {
        init: function () {
          // The dock is created lazily on the first download; retry a few times
          // instead of giving up after one tick on slower X page loads.
          let attempts = 0;
          const ensure = () => { if (!build() && ++attempts < 5) setTimeout(ensure, 200); };
          ensure();
          GM_registerMenuCommand(mediaDownloader.strings().panel.open, () => { if (!panel) build(); openPanel(); });
        },
        open: openPanel, close: closePanel, toggle: toggle
      };
    })();

    const start = () => {
      adFilter.init();
      bookmarkRemover.init();
      pngDownloader.init();
      progressStack.init();
      downloadPanel.init();
      mediaDownloader.init().catch(error => console.error('[X 媒体下载套件]', error));
    };
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start, {once: true});
    else start();
})();
