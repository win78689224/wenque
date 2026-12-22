# 文雀导演台 · 官网

纯静态官网（HTML + CSS + JS），无构建步骤、无外部依赖，可直接上传到 `wenque.721000.top` 的站点根目录。

## 目录

```
website/
├── index.html                 页面结构与全部文案
├── assets/
│   ├── css/style.css          全站样式
│   ├── js/config.js           可编辑配置（B 站视频、链接）
│   ├── js/main.js             交互（导航、滚动揭示、B 站视频课播放）
│   ├── fonts/                 本地字体（Barlow Condensed / DM Sans / JetBrains Mono）
│   ├── img/                   插画、软件截图、二维码
│   └── favicon.png
├── robots.txt
└── sitemap.xml
```

## 本地预览

直接双击 `index.html` 用浏览器打开即可；或在 `website/` 目录启动一个静态服务器：

```bash
cd website
python -m http.server 8080
# 打开 http://localhost:8080
```

## 需要按实际情况修改的地方

### 1. B 站视频课（全部跳转 B 站）

编辑 `assets/js/config.js`：

- `bilibiliUrl`：已填写为 `https://space.bilibili.com/1114337430/upload/video`。官网上的「B 站视频主页」「去 B 站看视频」以及每一节课程卡片都会在新标签页打开这个链接。
- `videos`：官网展示的课程目录（标题、简介、时长、主题、封面）；封面图片放在 `assets/img/videos/`。

> 当前官网不内嵌 B 站播放器，所有视频课入口统一跳转 B 站；如果之后要改链接，只改 `bilibiliUrl` 一处即可。

### 2. 价格与联系方式

- 价格 `398`（元/月）写在 `index.html` 的以下位置：顶部右侧价格、首屏「立即开通」按钮、价格区、FAQ 第 2 条、页脚说明；改价时全文搜索 `398` 一并替换。
- 客服邮箱 `64260434@qq.com` 与官网 `wenque.721000.top` 也在 `index.html` 中，按需替换。
- 客服二维码图片：`assets/img/wechat-qr.jpg`。
- 页脚已按用户要求去掉 ICP 备案号占位；如后续需要展示，可在 `index.html` 页脚 `footer-note` 自行补上真实备案号。
- 隐私政策与用户协议已新增在 `privacy.html` / `terms.html`（为基础模板，上线前请结合实际主体、退款/续费/发票与授权规则核对修改）。

### 3. 教材内容

教材章节目前是 8 章概览（见 `index.html` 的 `#curriculum`）；若后续有教材文件，可在该区增加下载/试读入口，或继续沿用当前结构。

### 4. 图片与画面

- `assets/img/app-home.webp`：软件首页截图
- `assets/img/refer.webp` / `replica.webp` / `keyframes.webp` / `replace.webp`：四幕工作流插画
- `assets/img/shots.webp`：教材封面插画
- 所有插画来自软件自带插画资源，已压缩为 WebP；替换时保持同名或同步修改 `index.html` 中的路径即可。

## 部署

把整个 `website/` 目录内容上传到服务器的站点根目录，确保：

- `index.html` 位于站点根（访问 `https://wenque.721000.top/` 直接打开）
- 开启 HTTPS（B 站外链播放器依赖 HTTPS）
- 静态资源路径保持 `assets/...` 相对路径不变

## 交互说明（main.js）

- 顶部导航：滚动吸顶、当前章节高亮、移动端折叠菜单
- 滚动揭示：IntersectionObserver（尊重 `prefers-reduced-motion`）
- 首屏右下「SCROLL TO EXPLORE」旁时间码随滚动进度变化
- FAQ：一次展开一项
- 复制邮箱按钮：复制成功有底部轻提示
- B 站视频课：懒加载播放器，不自动在页面加载时请求 B 站 iframe
