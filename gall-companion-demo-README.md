# Gall Companion — 低保真交互原型 · 交付说明

单文件、零依赖、可运行的 Mobile App 低保真 Demo（`gall-companion-demo.html`）。用于验证产品信息架构、核心用户流程、页面层级与交互逻辑，不做高保真视觉。

---

## 1. 如何启动 / 关闭

**启动**

直接双击或用浏览器打开 `gall-companion-demo.html` 即可（推荐 Chrome / Safari / Edge）。

- 首次打开会进入 Onboarding 引导（6 步），完成后进入 Home。
- 再次打开会**直接进入 Home**（引导状态保存在浏览器 localStorage）。
- 演示数据保存在 `localStorage`（key：`gall-companion-demo-v2`）。

**关闭**

关闭浏览器标签页即可。数据会保留，下次打开继续。

**重置**

- 方式一：App 内 `我的 → 设置 → 重置演示数据`（清除数据并重新进入首次引导）。
- 方式二：浏览器 DevTools → Application → Local Storage → 删除 `gall-companion-demo-v2` 后刷新。

> 说明：这是一个前端原型，不连接真实智能秤、数据库或云端 API。智能秤称量、AI 识别等用按钮 + 模拟数据驱动状态变化。

---

## 2. 完整页面列表

### A. Onboarding（仅首次打开，6 步，一个视图内切换）

1. Welcome（欢迎）
2. Product Introduction（产品介绍）
3. Smart Scale Introduction（智能秤介绍）
4. Core Workflow Introduction（核心流程介绍）
5. Privacy & Health Data（隐私与健康数据）
6. Register / Login（注册 / 登录）

### B. 一级页面（底部导航，5 个）

| Tab | 页面 | 说明 |
|---|---|---|
| Home | 首页 | 今日营养概览 / 目标剩余 / 快捷扫描 / 待确认摄入 / 今日烹饪计划 / 最近饮食 / 菜谱推荐 / 健康内容 |
| Diary | 日记 | 今日营养 / 早餐·午餐·晚餐·加餐 / 待确认摄入 / 营养报告入口 |
| Scan | 扫描 | 扫描方式选择：关联菜谱扫描 / 自由扫描 / 手动添加食物 |
| Community | 社区 | 推荐 / 关注内容流、发布入口 |
| Profile | 我的 | 个人资料 + 各设置项入口 |

### C. 二级及更深页面（进入后隐藏底部导航）

**Home 下**
- Recipe Library（菜谱库：搜索、分类、筛选排序）
- Recipe Detail（菜谱详情：食材 / 调味料 / 方式 / 步骤 / 营养 / 加入烹饪计划）
- Create Recipe（创建 / 编辑自定义菜谱）
- Cooking Plan Detail（烹饪计划详情：计划 vs 实际对比、修改计划、开始备菜）

**Scan 下**
- Device Connection（设备连接）
- Active Scan（主动扫描：7 态状态机）
- Food Recognition Result（识别结果：确认 / 修改 / 重新识别）
- Ingredient List（食材清单：计划 vs 实际、差异提示）
- Seasoning Mode（调味料称量：直接称量 / 前后重量差）
- Preparation Summary（备菜总结：营养估算、实际烹饪方式、完成备菜）

**Diary 下**
- Meal Detail（餐次 / 菜品详情）
- Nutrition Report（营养报告：目标完成、近 7 天趋势）
- Consumption Confirmation（餐后摄入确认：逐道确认食用比例）

**Community 下**
- Content Detail（内容详情 + 评论）
- Create Post（发布内容）

**Profile 下**
- Health Profile（健康档案）
- Dietary Preferences（饮食偏好 / 过敏原 / 忌口）
- Nutrition Goals（营养目标）
- Device Management（设备管理：绑定 / 解绑 / 网络状态）
- Reminder Settings（提醒设置）
- Favorites（我的收藏）
- Privacy & Permissions（隐私与授权）
- Settings（设置 / 重置数据）
- Help & About（帮助与关于 / 重新进入引导）

### D. 弹出页面（Modal / Bottom Sheet / Dialog，覆盖当前页，关闭后返回原页）

1. Food Search（食物搜索 / 修改识别结果）
2. Weight Correction（重量修正）
3. Meal Type Selector（餐次选择）
4. Portion Selector（自定义食用比例）
5. Date Picker（日期选择）
6. Filter & Sort（菜谱筛选与排序）
7. Delete Confirmation（删除 / 解绑 / 重置确认）
8. Permission Request（权限请求）
9. Device Connection Prompt（设备网络测试）
10. Product Intro Sheet（产品介绍）

共 **5 个一级页面 + 24 个二级页面 + 1 个 Onboarding（6 步）+ 10 种弹出页面**。

---

## 3. 页面跳转关系（导航图）

```
Onboarding(6步) ──完成/跳过──► Home
                                   │
   ┌───────────────────────────────┼───────────────────────────────┐
   ▼                               ▼                               ▼
Home ─► Recipe Library ─► Recipe Detail ─► Cooking Plan ─► Device Connection
 │        │  ▲                                    │               │
 │        │  └── Create Recipe ──保存──► Recipe Detail              │
 │        └──────────────────────────────────────┘               ▼
 │                                                          Active Scan
 │                                                               │
Scan(Tab) ──关联菜谱──► Device Connection ──► Active Scan          ▼
 │        ──自由扫描──► Device Connection ──► Active Scan    Recognition Result
 │                                                          │ 修改→Food Search弹窗
 ▼                                                          ▼
Cooking Plan ──开始备菜──► Device Connection            Ingredient List
                                                          │   ├─继续称量→Active Scan
                                                          │   ├─添加调味料→Seasoning Mode
                                                          │   └─下一步→Preparation Summary
                                                          ▼
                                                Preparation Summary ──完成备菜──► 生成 Dish(Pending)
                                                                                    │
Diary / Home ──待确认卡片──► Consumption Confirmation ──逐道确认比例──► 更新今日营养
```

**关键导航规则**

- 底部导航只在一级页面（5 个 Tab）显示，进入任何二级 / 三级页面后自动隐藏。
- 二级页面顶部有返回箭头，遵循「逐层返回」；返回行为可预测。
- 弹出页面是覆盖层，打开时原页面保持在后台；完成操作关闭后自动回到原页面，不重置原页面状态（例如扫描中修改食物名称，修改完仍回到当前识别结果页）。

---

## 4. 核心交互流程（10 条，均已实现可点击）

| # | 流程 | 验证点 |
|---|---|---|
| 1 | 首次启动：Onboarding → Register/Login → Home；刷新后直接进 Home | 引导只出现一次 |
| 2 | Home → Recipe Library → Recipe Detail → 创建烹饪计划 → Cooking Plan → 开始备菜 → Scan | Recipe / Cooking Session 分离 |
| 3 | Home → Create Recipe → 加食材 → 加调味料 → 选方式 → 保存 → 烹饪计划 | 自定义菜谱可复用 |
| 4 | Scan → Free Scan → Device Connection → Active Scan → 识别结果 → 确认 → 保存食材 | 无需菜谱即可扫描 |
| 5 | Cooking Plan → 关联扫描 → Active Scan → 识别 → 确认 → Ingredient List | 结果归入烹饪任务 |
| 6 | 识别结果 → 修改食物 → 搜索 → 选择候选 → 营养更新 → 确认 | AI 结果可修改，营养同步 |
| 7 | 关联扫描称量计划外食材 → 自动加入实际清单 → 显示差异 | isExtra + 差异提示 |
| 8 | Scan → Seasoning Mode → 选方式（直接 / 前后差）→ 记录调味料 | 两种称量方式 |
| 9 | Ingredient List → Seasoning → Preparation Summary → 完成备菜 | 生成 Dish（待确认） |
| 10 | Diary/Home → Consumption Confirmation → 逐道选比例 → 确认 → 更新今日营养 | 未确认保持 Pending |

---

## 5. 模拟数据结构

统一的状态对象 `state`（持久化到 localStorage），核心数据对象：

| 对象 | 字段要点 | 说明 |
|---|---|---|
| `user` | name / email / avatarInit | 用户 |
| `healthProfile` | condition / heightCm / weightKg / sex / goal / allergies[] / avoid[] | 健康档案 |
| `goals` | kcal / fat / protein / carbs / fiber | 营养目标 |
| `recipes` + `customRecipes` | id / name / ingredients[] / seasonings[] / method / steps[] / servings | 菜谱模板（可复用） |
| `cookingSessions[]` | id / recipeId / plannedIngredients[] / plannedMethod / actualIngredients[] / seasonings[] / status / isFree | 一次烹饪任务 |
| `Measurement`（运行时 `scan`） | id / foodName / weight / nutrition / status | 单次称量识别事件 |
| `IngredientRecord` | name / grams / nutrition / isExtra / measurementIds[] | 确认的食材记录 |
| `SeasoningRecord` | name / grams / method(direct/diff) | 调味料记录 |
| `dishes[]` | id / ingredients[] / seasonings[] / actualMethod / nutrition / confirmed | 实际菜品（备菜产物） |
| `consumptions[]` | id / dishId / mealType / portion / nutrition / date | 实际摄入记录 |
| `device` | name / connected / online / battery / wifi | 智能秤设备 |
| `recipeFilter` / `communityTab` | — | UI 临时筛选状态 |

**关键数据规则（已实现）**

1. 同一条 Measurement 不会因页面跳转重复创建（单次 `scan.measurement`）。
2. 修改食物名称后，`nutrition` 按新食物重新计算并同步。
3. 新增食材后，Cooking Session 的 `actualIngredients` 同步更新。
4. 完成备菜生成 Dish（`confirmed:false`，Pending）。
5. 餐后确认比例后，写入 `consumptions`，并把 Dish 标记为 `confirmed:true`。
6. **Daily Nutrition 只统计已确认的 consumptions**；Pending Dish 单独显示、不自动计入。
7. Recipe 与 Cooking Session 是两个独立对象，不合并。

---

## 6. 设计决策（基于 ui-ux-pro-max 规则）

- **视觉**：灰阶（白 / 浅灰 / 深灰）+ 单一绿色强调色 `#2e7d43`，Clean / Minimal / Wireframe。
- **可访问性**：正文对比度 ≥ 4.5:1；图标按钮带 `aria-label`；语义色通过 CSS 变量管理。
- **触控**：所有可点目标 ≥ 44×44px，关键按钮 ≥ 48px 高，间距 ≥ 8px。
- **图标**：统一 SVG 线框图标，不用 emoji。
- **导航**：底部导航 ≤ 5 项；返回行为可预测。
- **表单**：字段均有可见 label，错误就近反馈（toast）。
- **弹窗**：Bottom Sheet / Dialog 覆盖当前页，关闭返回原页、不重置状态。

> 注意：本环境的 `ui-ux-pro-max` Skill 仅提供了 `SKILL.md`（其 `scripts/` 与 `references/` 数据文件未挂载），因此未运行其搜索脚本，而是按其 SKILL.md 中的优先级规则（Accessibility → Touch → Performance → Style → Layout → Typography → Navigation 等）直接完成设计决策。

---

## 7. 已完成 / 未完成

**已完成**

- 完整 Onboarding（6 步，仅首启）+ 本地状态模拟首启逻辑。
- 5 个一级页面 + 24 个二级页面 + 10 种弹出页面，全部可点击、无死链。
- 10 条核心交互流程全部走通（已用 Node 运行时逐条验证数据结果）。
- 底部导航只在一级页面显示、二级页面自动隐藏。
- 弹出页面关闭后返回原页且不重置原页面状态。
- 数据跨页面同步 + localStorage 持久化（刷新保留）。
- Recipe / Cooking Session / Measurement / Dish / Consumption 数据对象分离。
- 计划 vs 实际差异、isExtra 标记、未称量标记。
- 调味料两种称量方式（直接 / 前后重量差）。
- Pending 摄入与已确认摄入分离，Daily Nutrition 只计已确认。

**未完成 / 简化（按 PRD Out of Scope 或演示范围）**

- 无真实注册 / 登录 / 鉴权（演示用假注册）。
- 无真实智能秤、摄像头、Wi-Fi 配网、云端 AI 识别（用模拟状态机 + 按钮触发）。
- 社区无真实后端（点赞 / 评论 / 发布均为本地模拟）。
- 营养报告的趋势图为简单演示数据，非真实历史。
- 未实现：复杂社区、医生预约、AI 医疗问答、多疾病规则引擎、专业人员后台（PRD 明确 Out of Scope）。
- 未做浏览器前进 / 后退（history）集成，返回统一用页面内返回箭头。
