# Gall Companion · Figma Export

从 `gall-companion-demo.html` 拆分出的 38 个静态页面，保留原 Demo 的样式、内容与交互脚本，供逐页导入 Figma。

## 打开方式

- 直接双击任意 HTML，或在本目录运行 `python3 -m http.server 8000` 后访问 `http://localhost:8000/01-home.html`。
- `shared/` 必须与页面文件保持相对位置，否则样式与脚本不会加载。

## 结构

- `00-*` Onboarding 6 步（独立 Frame）
- `01-*` Home、菜谱库、菜谱详情、创建菜谱、Cooking Plan
- `02-*` Diary、摄入确认、摄入详情、待确认菜品详情、营养报告
- `03-*` Scan、设备连接、主动扫描、识别结果、食材清单、调味料、备菜总结、手机拍照
- `04-*` Community、内容详情
- `05-*` Profile 及 10 个子页面
- `shared/styles.css` 全站样式（与原 Demo 一致，仅追加近 7 天柱状图高度修复）
- `shared/seed.js` 演示数据（烹饪任务、待确认菜品、摄入记录、收藏等）
- `shared/app.js` 原 Demo 逻辑；打开页面时按当前页路由渲染，因此页面既可静态导入也可点击交互

Modal / Bottom Sheet / Dialog 未拆为独立页面，仍可从各页面交互触发（食物搜索、重量修正、餐次、比例、日期、筛选、确认、权限、配网测试、产品介绍）。

## 说明与已知限制

- 页面为手机壳布局（`#phone` 最大宽度 400px），长页面在应用壳内纵向滚动；导入 Figma 时若工具只截取首屏，请使用更高的视口或分屏截取。
- 导出使用独立的 localStorage key `gall-figma-export-v1`，不会影响原 Demo 数据。
- 保留原 Demo 的演示性逻辑与已知问题（如部分按钮仅为模拟），未改动产品逻辑或视觉设计。
