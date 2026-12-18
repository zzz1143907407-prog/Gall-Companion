# Gall Companion · Community P0 · Figma-ready Export

基于已确认的社区 P0 低保真 Demo（`community-p0-demo/index.html`）拆分生成的 **7 个独立静态 HTML 页面**，用于逐页导入 Figma。

- 唯一视觉基准：`community-p0-demo/index.html`（原始 Demo 未做任何修改）
- 每个页面均通过真实浏览器渲染原始 Demo 后提取最终 DOM 生成
- 每个页面内嵌完整 CSS，**不包含任何 `<script>` 标签**，不依赖 JavaScript 即可完整显示
- 默认视觉状态与原始 Demo 对应页面一致

---

## 1. 导出页面清单（共 7 页）

| # | 文件 | 页面名称 | 对应路由 / 状态 | 说明 |
|---|---|---|---|---|
| 1 | `pages/04-community-home.html` | 社区首页 · 推荐 | `community`，分类 `推荐` | 顶部 AppBar「社区」+「发布」、三分类分段控件、发布提示卡、推荐混合流（动态 + 文章）、底部五项导航 |
| 2 | `pages/04-01-community-patient-feed.html` | 社区首页 · 患者交流 | `community`，分类 `患者交流` | 社区首页的「患者交流」Tab 状态：仅患者动态卡（5 条），含底部导航 |
| 3 | `pages/04-02-community-professional-feed.html` | 社区首页 · 专业科普 | `community`，分类 `专业科普` | 社区首页的「专业科普」Tab 状态：4 篇专业科普文章卡与收藏按钮，含底部导航 |
| 4 | `pages/04-03-community-post-detail.html` | 动态详情 | `post-detail`（`postId: p1`） | 发布者信息、正文、图片占位、话题、点赞/评论数、2 条评论、评论输入框与「发表评论」按钮 |
| 5 | `pages/04-04-community-publish.html` | 发布动态 | `create-post`（空白表单默认态） | 正文输入区与字数计数、本地/模拟图片入口、内容类型单选、话题多选、取消/发布按钮 |
| 6 | `pages/04-05-community-user-profile.html` | 用户个人主页 | `user-profile`（`userId: u_lin` 林阿姨） | 头像、昵称、身份标签、简介、发布动态数/获赞数、该用户 2 条动态列表 |
| 7 | `pages/04-06-community-article-detail.html` | 专业文章详情 | `content-detail`（`articleId: a1`） | 保留的现有社区文章阅读页：标题、类型/身份标签、作者、正文、来源与免责声明、收藏图标 |

### 页面归属与拆分说明

- **患者交流 / 专业科普**：在 Demo 中属于社区首页的 Tab 状态，不是独立路由。由于两者具有独立且差异明显的展示内容，按页面状态分别导出，便于 Figma 逐页标注；它们共用社区首页的 AppBar、分类控件与底部导航。
- **专业文章详情**：沿用 Demo 中已有的 `content-detail` 页面（社区专业科普文章入口），为保证社区主线完整一并导出。
- **未单独导出的状态**：弹窗/Dialog、Toast 提示、评论空状态、已点赞/已评论/发布成功后的状态、当前用户（陈晓）的个人主页（与 `04-05` 同一页面模板、不同数据）。这些属于交互状态，不单独拆页；如需可在原始 Demo 中复现后追加导出。

---

## 2. 独立预览方式

每个页面都是独立完整 HTML，可直接双击打开，不需要启动服务器：

```text
figma-export/community-p0-figma-ready/pages/04-community-home.html
figma-export/community-p0-figma-ready/pages/04-01-community-patient-feed.html
...
```

也可以在 `figma-export/community-p0-figma-ready/` 目录下启动静态服务器预览：

```bash
cd ~/Projects/Gall-Companion/figma-export/community-p0-figma-ready
python3 -m http.server 8000
# 浏览器访问 http://127.0.0.1:8000/pages/04-community-home.html
```

> 这些是 **Figma 导入静态版**，只保留视觉与真实 DOM，不包含交互脚本。页面上的按钮/输入框外观完整，但点击不会触发原 Demo 交互；交互体验请使用 `community-p0-demo/index.html`。

---

## 3. 推荐导入视口

- **推荐视口：390 × 844（iPhone 14 尺寸），DPR 2**
- 页面 CSS 为移动端优先：`#phone` 最大宽度 400px，390px 视口下占满宽度；桌面浏览器下居中显示设备壳。
- 截图对照使用相同视口（390 × 844，DPR 2，输出 780 × 1688 PNG）。
- 长页面（社区首页、患者交流、动态详情、发布动态、个人主页）采用**文档纵向滚动**，不在应用壳内固定定高；若 Figma 导入工具只截取首屏，建议使用更高的视口高度或按区块分段导入，以覆盖页面底部内容（如动态详情评论区和输入框、发布页底部按钮、个人主页第二条动态）。

---

## 4. CSS 内嵌处理说明

- 每个 HTML 页面在 `<head>` 中内嵌了原始 Demo 的完整 `<style>` 内容（约 20.9 KB，未删减、未重写选择器、未调整加载顺序）。
- 原始 Demo 只有 1 个内联 `<style>` 块，**没有外部 CSS 文件、没有 `@import`、没有 `url(...)` 资源引用**，因此不存在额外 CSS 依赖需要解析。
- 保留全部 CSS 变量、Flex/Grid、定位、伪元素、媒体查询、动画关键帧与页面专属样式（`post-*`、`comment-*`、`avatar*`、`profile-*` 等 Community P0 新增样式）。
- 没有外链字体或图标字体；字体使用系统字体栈（`-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, ..., "PingFang SC", "Microsoft YaHei", sans-serif`）。

---

## 5. 图片与其他资源

- 无外部图片、无本地图片文件、无字体文件；因此本目录未创建 `assets/`，也不需要相对资源路径。
- 所有图标均为原始 Demo 的内联 SVG（原样保留，未替换为 Emoji 或外部图标）。
- 动态中的「模拟图片」（南瓜小米粥、清蒸鲈鱼等）在原 Demo 中即为 CSS 虚线占位块 + 内联 SVG 图标，已原样保留。
- 页面仅有一个 `<link rel="icon" href="data:,">`（内联 data URI，避免本地打开时 favicon 请求报错），不依赖外部文件。

---

## 6. Figma 导入注意事项

1. **无 JavaScript 依赖**：所有页面主体 DOM 已提前写入 HTML；文件中没有 `<script>` 标签，禁用 JavaScript 后仍完整显示。
2. **保留的惰性属性**：DOM 中仍保留原始 `onclick`、`oninput`、`onchange`、`onkeydown` 等事件属性（为了最大程度保留原始 DOM）；由于未包含脚本，这些属性不会执行任何逻辑，也不会影响渲染。
3. **选择导入方式**：可直接使用支持本地 HTML 的 Figma 导入工具（如 HTML to Figma 的 Local File / Code Mode）；CSS 已内嵌，不应出现 `STYLESHEET_MISSING`。
4. **长页面滚动**：页面高度随内容自然增长；若插件仅按视口截取，请调高导入视口高度或分段截取。
5. **特殊 CSS 特性**（原样保留，未做兼容改写）：
   - CSS 自定义属性（`:root` 变量）
   - Flexbox / Grid（`.post-imgs`、`.profile-stats`、`.img-picker`、`.nut-grid` 等）
   - `position: sticky`（`.appbar`）、`position: fixed`（`#bottomnav`）、`position: absolute`（模态层）
   - 伪元素与 `@keyframes`（`pulse`、`slideUp`、`fadeIn`；静态页面为静止状态，无动画播放）
   - 媒体查询 `@media (min-width:480px)`（桌面设备壳圆角与边距；390px 移动视口不触发）
   - `-webkit-line-clamp`（动态卡片正文 4 行截断）
   - 如果目标 Figma 插件对以上特性支持不完整，可能出现圆角/阴影/裁切差异；请以截图对照为参考，不建议修改源 Demo。
6. **未进行 Figma 实际导入验证**：当前环境未操作 Figma 导入插件，验证范围为浏览器渲染、静态独立性与像素对照（见下）。

---

## 7. 浏览器视觉验证结果

验证环境：Chrome 159 无头模式，视口 390 × 844，DPR 2，`--hide-scrollbars`，相同系统字体与渲染环境。

对每个页面执行：
1. 打开原始动态 Demo（`community-p0-demo/index.html`），通过真实点击进入对应页面/状态并截图；
2. 以 `file://` 独立打开对应的 Figma-ready HTML 并截图；
3. 对比视口首屏截图、整页长截图与滚动到底部截图；
4. 在**禁用 JavaScript** 模式下重新打开 Figma-ready HTML 并截图，与正常状态对比；
5. 对比页面文本内容、关键区域尺寸（`#phone` / `#screen` / `.appbar` / `#bottomnav`）、SVG 数量与节点数量。

| 页面文件 | 首屏对照（390×844） | 整页对照 | 底部滚动对照 | 禁用 JS 对照 | 文本/布局指标 |
|---|---|---|---|---|---|
| `04-community-home.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |
| `04-01-community-patient-feed.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |
| `04-02-community-professional-feed.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |
| `04-03-community-post-detail.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |
| `04-04-community-publish.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |
| `04-05-community-user-profile.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |
| `04-06-community-article-detail.html` | 像素一致（0 差异） | 像素一致（0 差异） | 像素一致 | 像素一致 | 一致 |

- 截图保存在 `screenshots/original/`（原始 Demo 渲染）与 `screenshots/figma-ready/`（静态页渲染），文件名与页面一一对应（`.png`）。
- 7 个页面在原始 Demo 与 Figma-ready 版本中的首屏、整页与底部截图均为逐字节一致的 PNG；禁用 JS 后静态页面截图同样逐字节一致，控制台无错误。
- 结构检查：每个静态文件 `<script>` 数量为 0、外部样式表引用 0、`@import` 0、`url()` 0、`http(s)` 引用 0、内嵌 `<style>` 1 个。

---

## 8. 已知限制与兼容性问题

- 静态版不包含交互逻辑，点赞、评论、发布、返回、分类切换等交互仅存在于 `community-p0-demo/index.html`。
- 视口截图默认隐藏了滚动条（headless Chrome `--hide-scrollbars`），以保证对照稳定；真实浏览器打开长页面时会显示系统滚动条。
- 弹窗、Toast、已点赞、已评论、空评论等状态未单独导出。
- 未执行 Figma 插件实际导入验证；浏览器预览正常不代表所有 Figma 插件都能完整转换所有 CSS（如 `position: fixed` 底部导航、`-webkit-line-clamp` 等可能因插件实现产生差异）。
- 若需要更新页面内容，建议修改 `community-p0-demo/index.html` 后重新运行提取流程，而不是直接手改这些静态导出文件。
