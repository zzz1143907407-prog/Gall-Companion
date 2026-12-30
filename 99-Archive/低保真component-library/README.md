# Gall Companion · 基础 UI 组件库

以 `gall-companion-demo.html` 为唯一依据提取的现有基础 UI 组件库。未重新设计，未建立 Design Tokens，未修改原始 Demo、PRD、IA 或其他源文件。

## 打开方式

直接双击 `component-library/index.html`，或在项目根目录运行：

```bash
python3 -m http.server 8000
```

然后访问 `http://localhost:8000/component-library/index.html`。

无需构建步骤、无外部依赖。

## 目录

```
component-library/
├── index.html                 # 组件展示页面（按类别展示全部组件与状态）
├── README.md
├── components/                # 各组件的真实 HTML 片段（JS 模板字符串，由 index.html 加载渲染）
│   ├── buttons.js
│   ├── cards.js
│   ├── navigation.js
│   ├── inputs.js
│   ├── tags.js
│   ├── icons.js
│   ├── progress.js
│   ├── overlays.js
│   ├── avatars.js
│   └── misc.js
├── styles/
│   ├── components.css         # 从 Demo 原样复制的全部组件样式（集中管理，含 :root 变量）
│   └── library.css            # 仅组件库展示页的布局样式（.cl-*）
└── scripts/
    ├── icons.js               # 从 Demo 原样提取的 ICONS 图标表与 icon(name, size)
    └── library.js             # 展示页渲染与演示交互（分段、chip、导航、浮层、Toast）
```

## 如何统一修改

- 修改组件视觉样式：只需编辑 `styles/components.css` 中对应选择器（如 `.btn`、`.card`、`.badge`、`.sheet`）。该文件与 Demo 样式保持一致，修改后组件库所有示例同步变化。
- 修改颜色 / 圆角 / 字体等基础值：编辑 `styles/components.css` 顶部 `:root` 中 Demo 原有 CSS 变量（如 `--accent`、`--radius`、`--font`）。
- 修改图标：编辑 `scripts/icons.js` 中的 `ICONS` 对象；`icon(name, size)` 的 SVG 结构保持 Demo 原样。
- 修改组件示例结构：编辑 `components/*.js` 中对应类别的 `html` 字符串。
- `styles/library.css` 仅控制组件库页面的布局与预览框，不包含组件自身视觉样式。

## 已提取组件

| 类别 | 组件 | Demo 来源 |
| --- | --- | --- |
| Buttons | 主要按钮、primary dark、次要按钮、幽灵按钮、危险按钮、禁用态、`btn-sm`、`btn-xs`、`btn-block`、文字按钮、文字按钮 dark/禁用、图标按钮、图标按钮 surface 底、收藏选中态、第三方登录按钮 | `.btn*`、`.textbtn`、`.iconbtn`、`.btn-social` |
| Cards | 普通卡片、食谱卡片、营养卡片（首页已确认摄入）、待确认状态卡片、备菜中状态卡片、平面卡片 `flat pad-sm`、列表卡片 `.list` / `.list-item` / `.li-icon` | `.card*`、`.list*` |
| Navigation | 顶部导航（返回 + 右侧操作 / 无返回 / 右侧图标）、底部五项导航（选中/未选中）、分段切换 `.seg` | `.appbar`、`#bottomnav`、`.nav-item`、`.seg` |
| Inputs | 搜索框、文本输入、手机号、密码、数字输入、步进输入、chip 单选、chip 多选、开关（开/关） | `.field`、`.input`、`.chip`、`.switch` |
| Tags | 状态标签、分类标签、风险标签（low / med / high / none）、chip 分类标签、调味料绿色选中标签、烹饪步骤标签 | `.badge*`、`.chip*`、`.method-seq` |
| Icons | Demo 中全部 43 个图标及 16 / 22 / 36 尺寸示例 | `ICONS`、`icon()` |
| Progress | 进度条 `.meter`、深色变体 `.meter.dark`、营养目标完成条、营养指标 `.nut-grid-top` / `.nut-grid-sub`、近 7 天趋势柱状图 `.trend-bar` | `.meter`、`.nut-*`、`.trend-bar` |
| Overlays | Bottom Sheet（筛选与排序 / 选择餐次）、Modal Dialog（修正重量 / 确认删除）、Toast（默认 / 成功），支持真实交互触发 | `#modal-root`、`.scrim`、`.sheet`、`.dialog`、`#toast-root`、`.toast` |
| Avatars | 个人页文字头像 56px、账号资料页文字头像 68px | `.ph-img` 圆形 + `avatarInit` |
| 其他 | 过敏原提醒、错误提示、扫描步骤、图片占位、日期选择条、秤盘显示、空状态、品牌标识、引导圆点、拍照取景框 | `.alert-*`、`.steps`、`.ph-img`、`.date-strip`、`.scan-pad`、`.empty`、`.logo-mark`、`.ob-dots`、`.viewfinder` |

## 未提取 / 未找到的组件

- **独立复选框**：Demo 中未使用独立 checkbox 组件；唯一的 checkbox 是 `.switch` 开关内部的原生 `<input type="checkbox">`，已作为开关提取。
- **圆形进度**：Demo 中未找到圆形进度 / 环形进度组件。
- **原生下拉选择器 `<select>`**：Demo 中未使用；选择器均通过 `.chip`、`.seg` 或 Bottom Sheet 列表实现，已分别提取。
- **真实图片头像**：Demo 仅使用文字首字头像（`.ph-img` 圆形），无图片头像。
- **多行文本框 `textarea.input`**：Demo CSS 中存在该规则，但 Demo 页面中没有实际使用位置，因此未单独展示。

## 说明

- `styles/components.css` 与 `scripts/icons.js` 为 `gall-companion-demo.html` 中对应内容的原样提取，保证组件视觉一致。
- 组件示例中的内联样式（如尺寸、宽度）来自 Demo 原始写法，保留用于还原真实场景。
- 页面中 `#bottomnav` 预览与浮层静态预览的外框定位由 `styles/library.css` 中的 `.cl-*` 选择器限定，不影响组件自身样式。
- `.trend-bar` 柱状图沿用原 Demo CSS 原样（未添加额外高度修正规则），与原 Demo 显示一致。
