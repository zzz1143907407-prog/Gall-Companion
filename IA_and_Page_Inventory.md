# Gall Companion｜信息架构与标准化页面清单（IA & Page Inventory）

> **文档用途**：作为 Gall Companion 后续 HTML 低保真 Demo 修复、Figma 页面导入、组件拆解与原型连线的统一基准文档。  
> **参考来源**：[Project_PRD.md](file:///Users/hazel/Projects/Gall-Companion/Project_PRD.md)（PRD V2.0）、[gall-companion-demo-README.md](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo-README.md)、[gall-companion-demo.html](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html)、[NutritionWeb/app.py](file:///Users/hazel/Projects/Gall-Companion/NutritionWeb/app.py)、[NutritionWebClient/pc_side_full.py](file:///Users/hazel/Projects/Gall-Companion/NutritionWebClient/pc_side_full.py)、[Nutrition_Arduino/Nutrition_Arduino.ino](file:///Users/hazel/Projects/Gall-Companion/Nutrition_Arduino/Nutrition_Arduino.ino)、[low-fi-demo-prompt.md](file:///Users/hazel/Projects/Gall-Companion/low-fi-demo-prompt.md)、[README.md](file:///Users/hazel/Projects/Gall-Companion/README.md)。  
> **编写原则**：严格区分 **PRD 明确要求**、**现有 Demo/代码实现** 与 **待确认项（Open Questions）**；PRD 未明确规定的细节不作为既定需求擅自补充。

---

## 1. 完整产品信息架构（IA）

### 1.1 产品生态组成

| 产品端 | PRD 核心职责（PRD 1.4 / 06 / 07） | 当前仓库已有资产与现状 |
|---|---|---|
| **Mobile App** | 核心操作入口：账号档案、设备绑定、菜谱规划、烹饪任务、扫描确认、餐后摄入确认、营养统计与社区浏览 | 低保真可交互原型 [gall-companion-demo.html](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html)（含 6 步 Onboarding + 5 个一级页 + 24 个二级视图 + 10 种弹窗，无真实后端） |
| **Smart Nutrition Scale（智能秤）** | 厨房数据采集：检测放置/稳定/移除、去皮、自动称重与拍摄、Wi-Fi 上传、秤端显示结果/风险/搜索与确认、调味料称量 | 硬件原型代码 [Nutrition_Arduino.ino](file:///Users/hazel/Projects/Gall-Companion/Nutrition_Arduino/Nutrition_Arduino.ino)（重量读取 `W:<g>` + 三色灯风险提示 `R:HIGH/MEDIUM/LOW/NONE`）与 PC 模拟串口客户端 [pc_side_full.py](file:///Users/hazel/Projects/Gall-Companion/NutritionWebClient/pc_side_full.py)（含 TFLite 识别与摄像头） |
| **Cloud Backend & AI Services** | 用户与设备管理、图片处理、CV 识别、食品数据库匹配、营养计算、风险评估（Risk Assessment）、数据同步、RAG/LLM/Rule Engine | Flask 本地服务端 [app.py](file:///Users/hazel/Projects/Gall-Companion/NutritionWeb/app.py) + OpenNutrition SQLite 数据库 + MCP Server（测试页面 `/` 与 `/dashboard`） |
| **Health Community** | 患者经验分享、医生/营养师科普、点赞/收藏/评论、后续扩展授权数据查看与专业服务 | 低保真原型内仅含静态模拟内容流；PRD 09 章将其核心生态划归 **V2.0**（第一阶段社区仅做基础结构或延后） |

### 1.2 核心业务闭环与数据对象流转

PRD 核心原则：**备菜记录（Preparation）与实际摄入（Consumption）必须严格分离**；AI 识别结果必须经过用户确认；未确认的菜品保持 `Pending` 状态，不自动计入今日营养。

```text
[入口 A] 内置菜谱库 / [入口 B] 自定义菜谱
        │
        ▼
  Recipe (菜谱模板：可复用)
        │ 创建烹饪任务
        ▼
  CookingSession (单次烹饪任务：planned vs actual)  ◄── [入口 C] 自由扫描 (isFree: true)
        │                                                       │
        ▼                                                       ▼
  Measurement (单次称量+拍照+AI识别+用户确认/修改) ◄────────────┘
        │
        ├──► IngredientRecord (已确认食材，含 isExtra 差异标记、measurementIds[])
        └──► SeasoningRecord  (已确认调味料：直接称量 direct / 前后重量差 diff)
        │
        ▼ 备菜完成确认（汇总营养估算 + 实际烹饪方式 + 预计份数）
  Dish (实际菜品：confirmed = false, Pending 状态)
        │
        ▼ 餐后主动推送 / 用户主动进入确认
  Consumption (按 1/4、1/2、3/4、全部 或 自定义比例 确认 + 归入餐次)
        │ 标记 Dish.confirmed = true
        ▼
  DailyNutrition (今日营养统计：仅汇总已确认的 Consumption)
```

> **注**：自由扫描或手动添加即食食物（如水果、零食）时，按 PRD 4.2（入口 C）允许扫描后直接归入「已有烹饪任务 / 新建菜品 / 某一餐饮食记录」。当前 Demo 强制将所有自由扫描与手动添加都包装成 `CookingSession → Dish (Pending)`，该点已列入第 5 节待确认清单。

### 1.3 Mobile App 四层级导航结构与父子关系

按照 PRD 第 05 章，Mobile App 划分为四个层级；**底部导航栏仅在 5 个一级页面显示**，进入任何二级或弹出层后隐藏。

```text
Gall Companion Mobile App
│
├── [Level 0] Onboarding（仅首次打开展示）
│   └── Welcome → Product Intro → Smart Scale Intro → Core Workflow → Privacy → Register/Login ──► Home
│
├── [Level 1] Bottom Navigation Tabs（5 个一级页面）
│   │
│   ├── Tab 1: Home (首页)
│   │   ├── [L2] Recipe Library (菜谱库)
│   │   │   ├── [L3] Recipe Detail (菜谱详情)
│   │   │   │   ├── [L4] Create / Edit Recipe (创建/编辑自定义菜谱)
│   │   │   │   └── [L4] Cooking Plan Detail (烹饪计划详情) ──► [跨模块] Device Connection
│   │   │   └── [L3] Create Recipe (创建自定义菜谱)
│   │   ├── [L2] Cooking Plan Detail (从今日烹饪计划进入)
│   │   ├── [L2] Consumption Confirmation (从待确认卡片进入)
│   │   ├── [L2] Meal Detail (从最近饮食进入)
│   │   └── [L2] Content Detail (从健康内容推荐进入)
│   │
│   ├── Tab 2: Diary (日记)
│   │   ├── [L2] Consumption Confirmation (餐后实际摄入确认)
│   │   ├── [L2] Meal Detail (餐次/已确认菜品详情，及待确认菜品详情)
│   │   └── [L2] Nutrition Report (营养报告与趋势)
│   │
│   ├── Tab 3: Scan (扫描)
│   │   ├── [L2] Device Connection (智能秤连接状态确认)
│   │   │   └── [L3] Active Scan (主动扫描：7态/10态状态机)
│   │   │       └── [L4] Recognition Result (AI 识别结果确认与修改)
│   │   │           └── [L5] Ingredient List (本次食材清单：计划 vs 实际)
│   │   │               ├── [L6] Seasoning Mode (调味料称量：直接 / 前后差)
│   │   │               └── [L6] Preparation Summary (备菜总结 → 完成备菜)
│   │   ├── [L2] Phone Camera Scan (手机拍照识别 · PRD 5.4 要求，Demo 待补)
│   │   └── [Modal] Food Search (手动搜索并添加食物)
│   │
│   ├── Tab 4: Community (社区)
│   │   ├── [L2] Content Detail (内容详情 + 评论)
│   │   └── [L2] Create Post (发布内容)
│   │
│   └── Tab 5: Profile (我的)
│       ├── [L2] Edit Account (个人资料/账号编辑 · Demo 待补)
│       ├── [L2] Health Profile (健康档案)
│       ├── [L2] Dietary Preferences (饮食偏好/过敏原/忌口)
│       ├── [L2] Nutrition Goals (营养目标)
│       ├── [L2] Device Management (设备管理)
│       │   └── [L3] Device Pairing & Wi-Fi Wizard (设备搜索与配网测试 · PRD 4.1.2 要求，Demo 待补)
│       ├── [L2] Reminder Settings (提醒设置)
│       ├── [L2] Favorites (我的收藏)
│       ├── [L2] Privacy & Permissions (隐私与授权)
│       ├── [L2] Settings (通用设置/重置数据)
│       └── [L2] Help & About (帮助与关于/重看介绍/重进引导)
│
└── [Level 4] Overlays（Modal / Bottom Sheet / Dialog，覆盖原页面，关闭后保留原页状态）
    └── Food Search / Weight Correction / Meal Type / Portion / Date Picker / Filter & Sort / Confirm Dialog / Permission Dialog / Device Network Test / Product Intro Sheet
```

---

## 2. 标准化页面清单（Page Inventory）

> **状态标记说明**：
> - `[Demo 已实现]`：在 `gall-companion-demo.html` 中已有对应视图。
> - `[PRD 要求 · Demo 缺失]`：在 `Project_PRD.md` 中明确定义，但当前 HTML Demo 尚未实现，需在 Figma 及后续 Demo 修复中补齐。
> - `[后端已有 · 仅开发测试]`：存在于 `NutritionWeb/app.py` 的 Web 页面。

### 2.1 Onboarding 引导层

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `00.1_Onboarding_Welcome` | 欢迎页 / Welcome | Onboarding | `onboarding` (step 0) | L0 引导 | 传达产品定位，启动引导 | Brand Logo、产品名称、胆囊健康饮食定位标语 | 首次打开 App；`Help & About` 重新进入引导 | 点「下一步」→ `00.2`；点「跳过引导」→ `01_Home` | `ob-hero`、`ob-dots`、主/次按钮 | 首启默认 | 5.2 | **MVP** | `[Demo 已实现]` |
| `00.2_Onboarding_Product` | 了解产品 / Product Intro | Onboarding | `onboarding` (step 1) | L0 引导 | 说明从规划到摄入的闭环价值 | 5 步核心闭环概览文案与图标 | `00.1` 点「下一步」 | 点「下一步」→ `00.3`；「跳过引导」→ `01_Home` | `ob-hero`、`ob-dots` | 首启默认 | 5.2 | **MVP** | `[Demo 已实现]` |
| `00.3_Onboarding_Scale` | 智能秤介绍 / Smart Scale Intro | Onboarding | `onboarding` (step 2) | L0 引导 | 介绍硬件自动称重、拍照与识别 | 智能秤图标、自动化记录说明 | `00.2` 点「下一步」 | 点「下一步」→ `00.4`；「跳过引导」→ `01_Home` | `ob-hero`、`ob-dots` | 首启默认 | 5.2 | **MVP** | `[Demo 已实现]` |
| `00.4_Onboarding_Workflow` | 核心流程介绍 / Core Workflow | Onboarding | `onboarding` (step 3) | L0 引导 | 建立「备菜 ≠ 摄入」的心智模型 | 备菜称量与餐后比例确认分离说明 | `00.3` 点「下一步」 | 点「下一步」→ `00.5`；「跳过引导」→ `01_Home` | `ob-hero`、`ob-dots` | 首启默认 | 5.2 | **MVP** | `[Demo 已实现]` |
| `00.5_Onboarding_Privacy` | 隐私与健康数据 / Privacy & Data | Onboarding | `onboarding` (step 4) | L0 引导 | 说明数据用途与非医疗诊断边界 | 隐私承诺、健康数据非诊断声明 | `00.4` 点「下一步」 | 点「下一步」→ `00.6`；「跳过引导」→ `01_Home` | `ob-hero`、`ob-dots` | 首启默认 | 5.2 | **MVP** | `[Demo 已实现]` |
| `00.6_Onboarding_RegisterLogin` | 注册与登录 / Register & Login | Onboarding | `onboarding` (step 5) | L0 引导 | 完成账号登录/注册并同意隐私协议 | 手机号/邮箱输入、昵称输入、隐私协议说明、进入按钮 | `00.5` 点「下一步」 | 点「进入 App」→ `01_Home`（或 `00.7`） | 表单卡片、Input、主按钮 | 注册态 / 登录态 / 校验报错 | 4.1.1 / 5.2 | **MVP** | `[Demo 已实现]` 但输入框未绑定 `state.user` 且缺上一步按钮 |
| `00.7_Onboarding_PostLoginSetup` | 登录后可选引导 / Post-Login Setup | Onboarding | 待定 | L0 引导 | 引导完善基础健康档案与绑定智能秤（可跳过） | 填写健康档案快捷卡片、添加智能秤快捷卡片、「稍后再说」按钮 | `00.6` 完成注册后（仅首次） | 「立即设置」→ `05.1` / `05.4a`；「先逛逛」→ `01_Home` | 引导任务卡、跳过按钮 | 未完成 / 已完成 | 4.1 / 5.2 | **MVP** | `[PRD 要求 · Demo 缺失]`（也可合并为 `01_Home` 顶部引导卡，见 OQ-06） |

### 2.2 一级页面（Bottom Navigation Tabs）

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `01_Home` | 首页 / Home | Home | `home` | L1 一级 | 掌握今日营养进展，快速发起扫描/选菜谱/确认待办 | 问候语、今日营养进度卡（已确认/剩余/待确认）、快捷扫描与菜谱按钮、待确认摄入横幅、今日烹饪计划、最近饮食、推荐菜谱、健康内容推荐 | Onboarding 完成；BottomNav Tab 1；完成备菜回跳 | 切换 BottomNav；下钻各模块二级页 | `AppBar`、`BottomNav`、营养进度卡、待确认横幅、`RecipeCard` | 空记录态 / 有待确认态 / 有进行中计划态 | 5.3 / 5.4 | **MVP** | `[Demo 已实现]` 建议补齐胆囊脂肪/胆固醇提示及引导卡 |
| `02_Diary` | 日记 / Diary | Diary | `diary` | L1 一级 | 按餐次核对每日饮食记录与已确认/待确认营养 | 今日热量对比卡（已确认/待确认/目标）、待确认摄入横幅、四餐次（早/午/晚/加餐）记录卡片、营养报告入口 | BottomNav Tab 2 | 切换 BottomNav；进 `02.1` / `02.2` / `02.3`；日期筛选 | `AppBar`、`BottomNav`、餐次卡片、待确认横幅 | 空餐次态 / 有待确认态 / 历史日期态（待补） | 4.8 / 5.3 / 5.4 | **MVP** | `[Demo 已实现]` 缺日期切换与空餐次快捷添加入口 |
| `03_ScanHome` | 扫描 / Scan | Scan | `scan` | L1 一级 | 选择食材采集方式并确认智能秤在线状态 | 设备状态徽标（在线/离线/电量）、关联菜谱扫描任务列表、自由扫描入口、手机拍照入口（待补）、手动搜索添加按钮 | BottomNav Tab 3；`01_Home`「快速扫描」 | 切换 BottomNav；进 `03.1` / `03.7` / `M01_FoodSearch` / `01.1` | `AppBar`、`BottomNav`、设备状态条、方式选择卡 | 设备在线 / 设备离线 / 无进行中任务 | 4.3 / 5.3 / 5.4 | **MVP** | `[Demo 已实现]` 缺「手机拍照识别」入口；任务列表误含自由扫描 |
| `04_Community` | 社区 / Community | Community | `community` | L1 一级 | 浏览健康科普与病友经验，发布与互动 | 「推荐 / 关注」分段切换、内容卡片流（类型/身份标签、标题、摘要、赞/评/收藏）、发布按钮 | BottomNav Tab 4 | 切换 BottomNav；进 `04.1` / `04.2` | `AppBar`、`BottomNav`、`SegControl`、文章卡片 | 推荐流 / 关注流 / 空关注态 | 3.5 / 5.3 / 5.4 / 9 | **V2.0**（MVP 仅结构占位或精简科普） | `[Demo 已实现]` 但关注筛选逻辑错位、收藏态不显示 |
| `05_Profile` | 我的 / Profile | Profile | `profile` | L1 一级 | 管理个人资料、健康档案、硬件设备与系统设置 | 用户信息头卡（头像/昵称/健康关注）、9 项设置入口列表、版本声明 | BottomNav Tab 5；`01_Home` 右上角头像 | 切换 BottomNav；进 `05.0`~`05.9` | `AppBar`、`BottomNav`、头像卡、设置列表 | 默认态 / 设备离线提示态 | 5.3 / 5.4 | **MVP** | `[Demo 已实现]` 头部卡片不可点击，缺账号编辑入口 |

### 2.3 Home / 菜谱与烹饪规划域（二级及深层）

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `01.1_RecipeLibrary` | 菜谱库 / Recipe Library | Home / Recipe | `recipe-library` | L2 二级 | 搜索、筛选内置与自定义菜谱 | 搜索框、分类 Chip（全部/家常菜/高蛋白/清淡/自定义）、筛选排序弹窗触发、菜谱列表、创建自定义菜谱按钮 | `01_Home`「菜谱」/「去选菜谱」/「全部」；`03_ScanHome`「去创建烹饪任务」 | 返回箭头；进 `01.2` / `01.3`；开 `M06_FilterSort` | `AppBar`、搜索框、`Chip`、`RecipeListItem` | 默认列表 / 筛选后空状态 | 4.2 / 9 | **MVP** | `[Demo 已实现]` |
| `01.2_RecipeDetail` | 菜谱详情 / Recipe Detail | Home / Recipe | `recipe-detail` | L3 三级 | 查看菜谱营养、食材与做法，创建烹饪任务 | 菜谱图占位、简介与标签、每份/整道营养估算（建议含饱和脂肪/胆固醇/过敏提示）、食材清单、调味料、烹饪方式、步骤、收藏按钮、「加入烹饪计划」按钮（自定义支持编辑/删除） | `01_Home` 推荐菜谱；`01.1` 列表；`01.3` 保存后；`01.4` 关联菜谱；`05.6` 收藏 | 返回箭头；点「加入烹饪计划」→ `01.4`；编辑→`01.3`；删除→`M07` | `AppBar`、营养卡、清单列表、主/次按钮 | 内置菜谱态 / 自定义菜谱态 / 已收藏态 | 4.2 / 9 | **MVP** | `[Demo 已实现]` 收藏图标无选中态，缺过敏/风险提示 |
| `01.3_CreateEditRecipe` | 创建/编辑菜谱 / Create or Edit Recipe | Home / Recipe | `create-recipe` | L3/L4 深层 | 录入或修改可复用的自定义菜谱模板 | 菜谱名称、图片上传占位（待补）、食材增删与克数输入、调味料增删与克数输入、烹饪方式选择、步骤编辑、预计份数步进器、取消/保存 | `01.1`「创建自定义菜谱」；`01.2` 自定义菜谱点「编辑」 | 取消/返回箭头；保存校验通过 → `01.2` | `AppBar`、表单 Input、`Chip`、数字步进器、`M01_FoodSearch` | 新建空状态 / 编辑回填态 / 校验错误态 | 4.2 / 9 | **MVP** | `[Demo 已实现]` 缺图片占位、标签选择及组合烹饪方式 |
| `01.4_CookingPlan` | 烹饪计划详情 / Cooking Plan Detail | Home / Recipe | `cooking-plan` | L2/L4 深层 | 在备菜前调整本次计划食材与方式，对比计划与实际并启动称量 | 关联菜谱信息、计划方式与份数（待补编辑）、计划食材清单（增删改）、实际称量清单与差异提示、已确认营养汇总、「开始备菜（连接智能秤）」按钮 | `01.2`「加入烹饪计划」；`01_Home`「今日烹饪计划」卡片 | 返回箭头；点「开始备菜」→ `03.1`；增删食材开 `M01`/`M07` | `AppBar`、计划清单、差异行、`DiffCard` | 未开始(`planned`) / 备菜中(`prepping`) / 无计划(`free`) | 4.2 / 4.4 | **MVP** | `[Demo 已实现]` 缺修改计划用量/方式/份数能力，与 `03.4` 重叠（见 OQ-02） |

### 2.4 Scan / 称量与备菜域（二级及深层）

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `03.1_DeviceConnection` | 连接智能秤 / Device Connection | Scan | `device-connection` | L2/L3 深层 | 在开始称量前确认硬件就绪状态 | 设备卡片（名称/型号/Wi-Fi/电量/在线徽标）、就绪或离线提示、「开始扫描」或「重新连接」按钮 | `03_ScanHome` 选关联/自由扫描；`01.4`「开始备菜」 | 返回箭头；点「开始扫描」→ `03.2` | `AppBar`、设备状态卡、主/次按钮 | 设备在线就绪态 / 设备离线未连接态 | 4.3 / 5.4 | **MVP** | `[Demo 已实现]` |
| `03.2_ActiveScan` | 主动扫描 / Active Scan | Scan | `active-scan` | L3/L4 深层 | 实时反映智能秤称重、稳定、拍摄、上传与 AI 识别过程 | 秤盘实时重量读数区、状态机进度条（等待放置 → 检测重量 → 稳定 → 拍摄 → 上传 → 识别中 → 结果就绪）、（Demo 模拟放置按钮） | `03.1`「开始扫描」；`03.4`「继续称量」 | 返回箭头；识别完成自动跳转 → `03.3` | `AppBar`、`ScanPad`、`StateStepper` | 等待空载 / 称量中 / 识别中 / 异常态（不稳定·上传失败·识别失败，待补） | 4.3 / 6.2 | **MVP** | `[Demo 已实现]` 连续扫描会造成路由栈叠加；缺 6 种异常态 |
| `03.3_RecognitionResult` | AI 识别结果 / Recognition Result | Scan | `recognition-result` | L4/L5 深层 | 核对并修正 AI 识别食物名称与重量，决定是否确认记录 | 食材照片、AI 识别食物名称 + 编辑按钮、称量重量 + 修正重量按钮、营养摘要（含建议补充的饱和脂肪/胆固醇/Risk 等级）、食材健康提示与免责声明、「重新识别」「确认」「取消」 | `03.2` 识别就绪自动进入；`03.7` 拍照识别完成后 | 「确认」→ `03.4`；「重新识别」/「取消」→ 回 `03.2`（需重置）；开 `M01`/`M02` | `AppBar`、`NutGrid`、Risk徽标、食材提示卡 | 默认结果态 / 已修改食物态 / 过敏原预警态（待补） | 4.3 / 5.4 | **MVP** | `[Demo 已实现]` 点取消未重置 `scan.status`；缺 Risk 与过敏提示 |
| `03.4_IngredientList` | 食材清单 / Ingredient List | Scan | `ingredient-list` | L4/L5 深层 | 汇总本次烹饪已称量食材，对照计划差异并流转到调味或总结 | 自由扫描提示条、计划食材对照（已称量/未称量）、实际食材清单（含 `新增 isExtra` 与克数差、删除按钮）、差异提示卡、已记录调味料、「继续称量」「添加食材」「添加调味料」「下一步：备菜总结」 | `03.3`「确认」；`03_ScanHome` 手动添加后 | 返回箭头；「继续称量」→ `03.2`；「添加调味料」→ `03.5`；「下一步」→ `03.6` | `AppBar`、计划/实际双列表、差异提示卡、操作按钮组 | 关联菜谱态 / 自由扫描态 / 空食材态 | 4.3 / 4.4 | **MVP** | `[Demo 已实现]` 不能直接修改单条食材克数；与 `01.4` 职责重叠 |
| `03.5_SeasoningMode` | 调味料称量 / Seasoning Mode | Scan | `seasoning-mode` | L5/L6 深层 | 通过直接称量或前后重量差两种方式记录调味料 | 模式切换（直接称量 / 前后重量差）、常用调味料 Chip、克数或前后重量输入与差值预览、实际加入量修正提示、已记录列表、完成进入备菜总结按钮 | `03.4`「添加调味料」 | 返回箭头；「完成调味料，进入备菜总结」→ `03.6` | `AppBar`、`SegControl`、`Chip`、表单 Input、已记录列表 | 方式A（直接称量） / 方式B（前后差） | 4.5 / 6.1 | **MVP** | `[Demo 已实现]` 缺“重量差结果二次微调实际入菜量”输入交互 |
| `03.6_PreparationSummary` | 备菜总结 / Preparation Summary | Scan | `preparation-summary` | L5/L6 深层 | 确认整道菜食材、调味料、实际烹饪方式与归属餐次，生成待确认菜品 | 任务概要卡、食材总清单、调味料清单、计划与实际差异提示、整道菜营养估算、实际烹饪方式选择器、预计份数、归入餐次选择、「完成备菜」按钮 | `03.4`「下一步：备菜总结」；`03.5`「完成调味料」 | 返回箭头；「完成备菜」→ 生成 `Dish(Pending)` 并返回（Demo 强制回 `01_Home`） | `AppBar`、`NutGrid`、`Chip`、步进器、`M03_MealType` | 关联菜谱汇总态 / 自由扫描汇总态 | 4.6 | **MVP** | `[Demo 已实现]` 存在 JS Bug：`s.actualMethod` 点击报错（[L1447](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1447)） |
| `03.7_PhoneCameraScan` | 手机拍照识别 / Phone Camera Scan | Scan | 待定 | L2/L3 深层 | 无智能秤时，通过手机相机拍照并手工/估算输入重量完成识别 | 相机取景框、拍照按钮、相册选择、估算克数输入（可选） | `03_ScanHome`「手机拍照识别」 | 返回箭头；拍照上传后 → `03.3` | `AppBar`、相机取景容器、操作按钮 | 授权取景态 / 拍摄预览上传态 / 无权限态 | 5.4 | **MVP / V1.5** | `[PRD 要求 · Demo 缺失]` PRD 5.4 明确包含「手机拍照识别」 |

### 2.5 Diary / 摄入与分析域（二级及深层）

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `02.1_ConsumptionConfirm` | 餐后摄入确认 / Consumption Confirm | Diary | `consumption-confirm` | L2 二级 | 逐道确认实际食用比例与餐次，把 Pending Dish 转为正式摄入 | 说明横幅（「备菜 ≠ 摄入」）、待确认菜品卡片列表（每道含 1/4、1/2、3/4、全部、自定义比例、归入餐次、估算热量、「确认摄入」按钮） | `01_Home` / `02_Diary` 待确认卡片；餐后推送通知 | 返回箭头；全部确认后空态按钮 → `02_Diary`；开 `M03`/`M04` | `AppBar`、确认卡片、`Chip`、比例弹窗 | 多道待确认态 / 全部已确认空态 | 4.7 | **MVP** | `[Demo 已实现]` |
| `02.2a_MealDetail_Consumption` | 餐次摄入详情 / Meal Detail (Confirmed) | Diary | `meal-detail` (`type:'consumption'`) | L2 二级 | 查看某条已确认摄入记录的营养、食用比例及来源食材 | 菜品名、餐次标签、时间与实际食用比例、实际摄入营养网格、原始食材与调味料列表、营养免责提示 | `01_Home`「最近饮食」；`02_Diary` 各餐次记录卡片 | 返回箭头（PRD 4.8 要求支持编辑、删除与补录，待补） | `AppBar`、信息卡、`NutGrid`、食材列表 | 默认已确认态 | 4.8 / 5.4 | **MVP** | `[Demo 已实现]` 缺编辑比例/餐次与删除记录按钮 |
| `02.2b_DishDetail_Pending` | 菜品详情 / Dish Detail (Pending) | Diary | `meal-detail` (`type:'dish'` 或无 type) | L2 二级 | 在确认食用前查看待确认菜品的完整食材与整道菜营养 | 菜品名、待确认状态标签、实际烹饪方式与份数、整道菜营养网格、食材与调味料记录、（建议含「去确认摄入」入口） | 从 `02_Diary` / `02.1` 点击菜品名进入（当前 Demo 无入口） | 返回箭头；跳转 `02.1` | `AppBar`、信息卡、`NutGrid`、食材列表 | 待确认(`Pending`) / 已确认(`Confirmed`) | 4.6 / 5.4 | **MVP** | `[Demo 代码存在但无入口]` 建议独立 Frame 与 `02.2a` 区分 |
| `02.3_NutritionReport` | 营养报告 / Nutrition Report | Diary | `nutrition-report` | L2 二级 | 查看营养目标达成进度与近期饮食趋势 | 日期选择按钮、今日三态热量卡（已确认/待确认/目标）、5 项营养进度条、近 7 天能量柱状图、（V1.5 预留：周报/月报切换、营养来源分析、饮食模式总结） | `02_Diary` 右上角图标或「查看报告」 | 返回箭头；开 `M05_DatePicker` | `AppBar`、进度条卡、柱状图卡 | 日统计态 / 周趋势态（V1.5 增月报） | 4.8 / 9 | **MVP**（基础日/周） / **V1.5**（月报与来源分析） | `[Demo 已实现]` 日期弹窗切换未真实刷新数据 |

### 2.6 Community / 健康社区（二级及深层）

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `04.1_ContentDetail` | 内容详情 / Content Detail | Community | `content-detail` | L2 二级 | 阅读科普或经验全文，查看来源提示并互动 | 标题、类型/角色徽标、作者、正文、信息来源与非医疗建议声明、赞/评论数、收藏按钮、评论列表（及发表评论框，待补） | `04_Community` 内容卡；`01_Home` 健康内容；`05.6` 收藏内容 | 返回箭头 | `AppBar`、徽标、来源提示条、评论卡片 | 科普文章态 / 患者经验态 / 已收藏态 | 3.5 / 5.4 / 8.2 | **V2.0** | `[Demo 已实现]` 评论静态不可发、点赞不可点、收藏图标无高亮 |
| `04.2_CreatePost` | 发布内容 / Create Post | Community | `create-post` | L2 二级 | 撰写并发布经验分享或交流帖 | 标题输入、正文输入、内容类型切换（经验 / 仅认证专业角色可选科普）、发布按钮 | `04_Community` 右上角「+」 | 返回箭头；「发布」校验通过返回 `04_Community` | `AppBar`、表单 Input/Textarea、`SegControl` | 编辑态 / 校验报错态 | 5.4 / 9 | **V2.0** | `[Demo 已实现]` 发布后全局变量未清空；普通用户可选「科普」 |

### 2.7 Profile / 个人中心与设备（二级及深层）

| Frame ID | 中文名 / 英文名 | 所属模块 | 路由 ID | 层级 | 核心任务 | 主要内容 | 进入方式 | 退出方式 | 关联组件 | 状态变体 | PRD 章节 | 优先级 | 现状备注 |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `05.0_EditAccount` | 编辑个人资料 / Edit Account | Profile | 待定 | L2 二级 | 修改头像、昵称、绑定邮箱及退出登录 | 头像上传占位、昵称、邮箱/手机号、「退出登录」按钮 | `05_Profile` 点击顶部个人卡片 | 返回箭头；退出登录 → `00.6` | `AppBar`、表单 Input、危险按钮 | 编辑态 / 退出确认弹窗 | 4.1.1 / 5.4 | **MVP** | `[PRD 暗含 · Demo 缺失]` 目前 `05_Profile` 头部不可点 |
| `05.1_HealthProfile` | 健康档案 / Health Profile | Profile | `health-profile` | L2 二级 | 维护个人基础健康信息与饮食目标说明 | 健康关注、身高、体重、性别、饮食目标、非医疗诊断提示、保存按钮 | `05_Profile`「健康档案」 | 返回箭头；「保存」→ 返回 `05_Profile` | `AppBar`、Input、`SegControl`、主按钮 | 已填态 / 空态 | 4.1.1 / 5.4 | **MVP** | `[Demo 已实现]` |
| `05.2_DietaryPreferences` | 饮食偏好 / Dietary Preferences | Profile | `dietary-preferences` | L2 二级 | 维护过敏原与忌口信息（供 Rule Engine 使用） | 过敏原多选 Chip、忌口/少食多选 Chip、保存按钮 | `05_Profile`「饮食偏好」 | 返回箭头；保存应返回（Demo 未 `back()`） | `AppBar`、多选 `Chip`、主按钮 | 已选态 / 全未选态 | 4.1.1 / 5.4 / 7.2 | **MVP** | `[Demo 已实现]` 保存后未返回，且未联动预警规则 |
| `05.3_NutritionGoals` | 营养目标 / Nutrition Goals | Profile | `nutrition-goals` | L2 二级 | 设定每日能量、脂肪、蛋白质、碳水、膳食纤维目标 | 5 项每日数值输入框、保存按钮 | `05_Profile`「营养目标」 | 返回箭头；「保存」→ 返回 `05_Profile` | `AppBar`、数字 Input、主按钮 | 自定义态 / 默认建议态 | 4.1.1 / 5.4 | **MVP** | `[Demo 已实现]` 建议补充饱和脂肪/胆固醇上限（见 OQ-01） |
| `05.4_DeviceManagement` | 设备管理 / Device Management | Profile | `device-management` | L2 二级 | 查看已绑定智能秤状态、测试网络、解绑或添加新设备 | 设备卡片（绑定状态、在线/离线、电量、Wi-Fi）、「解绑设备」「测试网络连接」或「添加设备」 | `05_Profile`「设备管理」 | 返回箭头；「添加设备」→ `05.4a`；开 `M07`/`M09` | `AppBar`、设备卡片、操作按钮 | 已绑定在线 / 已绑定离线 / 未绑定空态 | 4.1.2 / 5.4 | **MVP** | `[Demo 已实现]` 点添加设备直接绑定，缺配网流程 |
| `05.4a_DevicePairingWizard` | 智能秤绑定与配网向导 / Device Pairing Wizard | Profile / Device | 待定 | L3 三级 | 完成 PRD 4.1.2 的 8 步设备搜索、绑定、Wi-Fi 配网与基础称重测试 | Step 1 搜索附近设备列表 → Step 2 选择与认证绑定 → Step 3 输入 Wi-Fi 配网 → Step 4 在线状态与基础称重测试（如放任意物体读数校准） | `05.4_DeviceManagement` 点「添加设备」；`00.7` 引导入口 | 返回/取消；完成测试 → 返回 `05.4` | `AppBar`、步骤条、设备列表、Wi-Fi 表单、称重测试盘 | 搜索中 / 未找到设备 / 配网失败 / 绑定成功 | 4.1.2 | **MVP** | `[PRD 要求 · Demo 缺失]` |
| `05.5_ReminderSettings` | 提醒设置 / Reminder Settings | Profile | `reminder-settings` | L2 二级 | 配置进食时间提醒与餐后摄入确认推送策略 | 进食提醒开关、餐后确认提醒开关、延迟时间 Chip（10分/30分/1小时）、说明提示 | `05_Profile`「提醒设置」 | 返回箭头 | `AppBar`、`Switch`、`Chip` | 开启态 / 关闭态 | 4.7 / 4.8 / 5.4 | **MVP** | `[Demo 已实现]` |
| `05.6_Favorites` | 我的收藏 / Favorites | Profile | `favorites` | L2 二级 | 集中查看已收藏菜谱与健康内容 | 收藏菜谱列表、收藏内容列表 | `05_Profile`「我的收藏」 | 返回箭头；点条目 → `01.2` / `04.1` | `AppBar`、`RecipeListItem`、文章卡片 | 有收藏 / 收藏空态 | 5.4 | **MVP**（菜谱收藏） / **V2.0**（社区文章收藏） | `[Demo 已实现]` |
| `05.7_PrivacyPermissions` | 隐私与授权 / Privacy & Permissions | Profile | `privacy-permissions` | L2 二级 | 管理相机、相册、通知、健康数据系统权限与数据隐私声明 | 隐私承诺卡片 + 4 项权限开关列表 | `05_Profile`「隐私与授权」 | 返回箭头；点击开关触发 `M08_Permission` | `AppBar`、`Switch`、隐私声明卡 | 各权限开/关组合态 | 5.4 | **MVP** | `[Demo 已实现]` 权限数组每次渲染硬编码重置，开关不持久化 |
| `05.8_Settings` | 设置 / Settings | Profile | `settings` | L2 二级 | 配置语言、单位、主题及重置演示数据 | 语言、计量单位、深色模式开关、「重置演示数据」按钮 | `05_Profile`「设置」 | 返回箭头；重置数据 → `00.1` | `AppBar`、列表项、`Switch`、`M07_Confirm` | 默认态 | 5.4 | **MVP** | `[Demo 已实现]` 语言与计量单位为假可点击列表项 |
| `05.9_HelpAbout` | 帮助与关于 / Help & About | Profile | `help-about` | L2 二级 | 重新查看产品介绍、重放首次引导与查看免责说明 | 产品 Logo 与版本号、「重新查看产品介绍」「重新进入引导」、免责声明 | `05_Profile`「帮助与关于」 | 返回箭头；开 `M10_ProductIntro`；确认重进 → `00.1` | `AppBar`、信息卡片、列表项 | 默认态 | 5.2 / 5.4 | **MVP** | `[Demo 已实现]` |

### 2.8 Flask 开发测试 Web 端（非 Mobile Figma 主流程，保留盘点）

| Frame ID | 中文名 / 英文名 | 来源文件 | 路由 | 核心任务 | 现状备注 |
|---|---|---|---|---|---|
| `W01_Web_FoodSearch` | 食物营养查询 / Food Search | [NutritionWeb/app.py](file:///Users/hazel/Projects/Gall-Companion/NutritionWeb/app.py#L172-L327) | `/` | 查询本地 OpenNutrition 数据库，展示每 100g 的 7 项核心营养素（含饱和脂肪与胆固醇） | 开发测试页面；未与 `/dashboard` 统一导航 |
| `W02_Web_RealtimeDashboard` | 实时营养结果 Dashboard | [NutritionWeb/app.py](file:///Users/hazel/Projects/Gall-Companion/NutritionWeb/app.py#L334-L591) | `/dashboard` | 每 1 秒轮询 `/api/latest`，展示最近一次识别/计算的食物、重量、7 项营养素与 `risk`（风险等级） | 开发测试页面；`risk` 与胆固醇/饱和脂肪逻辑应在 Mobile 端对齐展示 |

### 2.9 Smart Scale 秤端界面（硬件端交互对照 · 对应 PRD 第 06 章）

> PRD 第 06 章要求硬件具备 `Display`（显示识别和营养结果）和 `Food Search`（秤端搜索和修改食物），具体屏幕尺寸、物理按键或触控方式待硬件方案定型后确认。

| Frame ID | 中文名 / 英文名 | 对应 PRD 状态 | 核心任务 | 核心展示内容（PRD 4.3 / 6.1 / 6.2） | 现状备注 |
|---|---|---|---|---|---|
| `S01_Scale_Standby` | 秤端待机屏 / Standby | `Standby` / `Wait for Removal` | 显示空载就绪、去皮归零与设备连接状态 | 0.0 g 读数、Wi-Fi/账号绑定状态、去皮(Tare)提示、提示移走已确认食材 | PRD 6.2 要求；Arduino 当前仅串口+三色灯 |
| `S02_Scale_Weighing` | 秤端称重与识别中 / Weighing & Processing | `Detected` → `Stable` → `Capturing` → `Uploading` → `Processing` | 反馈重量变化、稳定读数与云端上传识别进度 | 实时克重、稳定指示、拍照/上传/识别中状态或异常提示（如 `Unstable Weight`） | PRD 6.2 要求 |
| `S03_Scale_Result` | 秤端识别结果与确认 / Result | `Result` → `Confirmed` | 展示食物名称、重量、营养摘要、风险指示并支持确认/修改 | 食物名称、克重、热量/脂肪/风险等级（对应红黄绿灯 `HIGH/MEDIUM/LOW`）、确认/修改/重新识别/取消按钮 | 需与 Mobile `03.3` 双向同步同一 `measurement_id` |
| `S04_Scale_FoodSearch` | 秤端食物搜索与候选选择 / Scale Food Search | `User Rejected` / Search | AI 识别不准时直接在秤端搜索或选候选食品 | 搜索框、候选食品列表、确认切换 | PRD 4.3 (3.4) & 6.1 P0 要求 |
| `S05_Scale_Seasoning` | 秤端调味料模式 / Scale Seasoning Mode | `Seasoning Mode` | 支持厨房称量少量调味料（含去皮增量） | 调味料模式标识、高精度增量读数 | PRD 4.5 & 6.1 P0 要求 |

---

## 3. 页面跳转关系与路由体检

### 3.1 核心页面导航图

```text
[Onboarding 00.1~00.6] ──完成/跳过──► [01_Home]
                                          │
   ┌──────────────────────────────────────┼──────────────────────────────────────────┐
   │                                      │                                          │
   ▼                                      ▼                                          ▼
[01.1_RecipeLibrary] ──► [01.2_RecipeDetail] ──加入计划──► [01.4_CookingPlan]     [03_ScanHome]
   │  ▲                        │                               │                     │
   └──┴──► [01.3_CreateEdit]   │                               └──开始备菜──┐        ├─关联扫描──┐
                                                                            ▼        ▼           │
                                                                   [03.1_DeviceConnection]       │
                                                                            │                    │
                                                                            ▼                    │
                                                                    [03.2_ActiveScan] ◄──────────┤
                                                                            │ (自动完成)         │
                                                                            ▼                    │
                                                                 [03.3_RecognitionResult]        │
                                                                   │ 修改→M01 / 改重→M02         │
                                                                   ▼ 确认                        │
                                                                 [03.4_IngredientList] ◄──手动添加┘
                                                                   ├──继续称量──► [03.2_ActiveScan]
                                                                   ├──调味料────► [03.5_SeasoningMode]
                                                                   └──下一步────► [03.6_PreparationSummary]
                                                                                    │ 完成备菜
                                                                                    ▼ (生成 Pending Dish)
[01_Home] / [02_Diary] ──待确认卡片──► [02.1_ConsumptionConfirm] ──确认比例──► [02_Diary] / [02.2a_MealDetail]
```

### 3.2 重复入口与职责重叠检查

| 编号 | 问题描述 | 涉及页面 / 代码位置 | 影响评估 |
|---|---|---|---|
| **DUP-01** | **`cooking-plan` 与 `ingredient-list` 功能高度重叠且能力互补残缺** | `01.4_CookingPlan` ([L1168](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1168)) 与 `03.4_IngredientList` ([L1304](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1304)) | 两页都展示「计划食材 vs 实际称量」与「差异提示」。但前者只能改计划食材、不能删实际食材也不能改计划份数/方式；后者只能删实际食材、不能改克数。设计导入 Figma 时容易出现两页重复画框。 |
| **DUP-02** | **自由扫描与菜谱烹饪任务在任务列表中混杂** | `startFreeScan` ([L526](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L526)), `manualAddFood` ([L712](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L712)), `01_Home` ([L888](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L888)), `03_ScanHome` ([L977](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L977)) | 自由扫描和手动添加创建的 `isFree: true` 任务未过滤，导致退出后它们会出现在 `Home` 的「今日烹饪计划」和 `Scan` 的「关联菜谱扫描」列表中。 |
| **DUP-03** | **`Home` 与 `Diary` 最近记录数据口径不一致** | `01_Home` ([L890](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L890)) vs `02_Diary` ([L962](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L962)) | `Home` 的「最近饮食」取 `state.consumptions.slice(0,3)`（跨天历史也会显示），而 `Diary` 严格按 `todayConsumptions()` 过滤。 |
| **DUP-04** | **`meal-detail` 单路由耦合两个语义不同的页面** | `renderMealDetail` ([L1462-L1483](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1462-L1483)) | 同时承载「已确认的餐次摄入详情（含比例）」与「备菜产物 Dish 详情（含确认状态）」，建议在 Figma 中拆分为 `02.2a` 和 `02.2b`。 |

### 3.3 死入口、断链与逻辑冲突清单

| 编号 | 问题类型 | 具体位置与现象 | 修复优先级 |
|---|---|---|---|
| **BUG-01** | **运行时报错** | `03.6_PreparationSummary` ([L1447](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1447)) 切换烹饪方式触发 `s.actualMethod=...`，因 `s` 为局部变量未暴露到全局，点击即抛 `ReferenceError`。 | **P0 必修** |
| **BUG-02** | **路由堆栈循环** | `03.4_IngredientList` 点「继续称量」调用 `beginScan` ([L1336](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1336)) 不断 `push('active-scan')`，导致连续称量后返回箭头陷入 `active-scan ↔ ingredient-list` 无限循环。 | **P0 必修** |
| **BUG-03** | **取消态未重置** | `03.3_RecognitionResult` 点「取消」直接 `back()` ([L1297](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1297))，但未重置 `scan.status='waiting'`，回退到 `active-scan` 仍卡在旧结果态。 | **P0 必修** |
| **BUG-04** | **死分支 / 无入口** | 1）`confirmAction` 中的 `delete-session` ([L1871](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1871)) 无任何 UI 入口可触发；<br>2）`renderMealDetail` 的 `Dish` 分支 ([L1475](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1475)) 无任何页面入口。 | **P1** |
| **BUG-05** | **状态持久化失效** | `05.7_PrivacyPermissions` ([L1688-L1693](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1688-L1693)) 每次渲染重建硬编码布尔数组，用户弹窗授权后开关状态不会真正保存。 | **P1** |
| **BUG-06** | **交互无反馈 / 假按钮** | 1）`01.2` / `04` / `04.1` 收藏心形按钮点击后无高亮/填充态变化（`fav` 变量未渲染，且 `SEED_ARTICLES.fav` 与 `state.favorites.articles` 冲突）；<br>2）`05.8_Settings` 中「语言」「计量单位」为无响应的伪可点击列表项 ([L1702-L1703](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1702-L1703))；<br>3）`02.3_NutritionReport` 日期弹窗切换仅弹 Toast 不切换数据。 | **P1** |
| **BUG-07** | **表单与页面行为不一致** | 1）`00.6_Onboarding` 注册表单输入无 `oninput` 绑定 ([L857-L858](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L857-L858))；<br>2）`05.2_DietaryPreferences` 保存不返回 ([L1631](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1631))；<br>3）`04.2_CreatePost` 发布后 `postTitle`/`postBody` 不清空 ([L1597](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1597))；<br>4）`04_Community` 「关注」Tab 筛选的是专业角色而非关注对象 ([L1016](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L1016))。 | **P1** |
| **BUG-08** | **强制回跳打断路径** | `completePreparation` ([L660](file:///Users/hazel/Projects/Gall-Companion/gall-companion-demo.html#L660)) 强制 `goTab('home')`，无论用户是否从 `Scan` 或 `Diary` 发起，也未提供直接「立即确认摄入」入口。 | **P1** |
| **GAP-01** | **业务核心数据缺失** | 后端与 PRD 4.3 均包含**饱和脂肪、胆固醇与胆囊风险等级 (`HIGH/MEDIUM/LOW`)**，但当前 Mobile Demo 完全缺失这三项指标及 Rule Engine 过敏原/忌口预警。 | **P0 业务关键** |

---

## 4. 弹窗与组件清单

### 4.1 全局通用组件（Global UI Components）

| 组件 ID | 组件名称 | 用途与结构规范 |
|---|---|---|
| `C-G01` | `StatusBar` | 顶部状态栏（时间、信号/电量占位，高度 30px） |
| `C-G02` | `AppBar` | 顶部导航栏（左侧返回按钮/留空、居中标题、右侧操作图标/留空，最小触控 44×44px） |
| `C-G03` | `BottomNav` | 底部 5 项导航栏（`首页/日记/扫描/社区/我的`，高度 58px，仅 L1 页面显示） |
| `C-G04` | `List / ListItem` | 分组圆角列表容器（图标位 + 主标题 + 副标题/数值 + 右侧箭头/操作按钮，最小行高 56px） |
| `C-G05` | `Button` | 按钮体系：`Primary`（主绿 `#2e7d43`）、`Secondary`（描边白底）、`Ghost`（浅灰底）、`Danger`（深黑/警示）、`TextBtn` |
| `C-G06` | `Badge & Chip` | 徽标（默认/强调/描边/虚线警示）与可选胶囊标签（单选/多选/绿色高亮） |
| `C-G07` | `FormControls` | 带可见 Label 的 `Input` / `Textarea`、数字步进器、分段控件 `SegControl`、开关 `Switch` |
| `C-G08` | `ProgressMeter` | 水平进度条（营养目标达成进度） |
| `C-G09` | `PlaceholderImage` | 食物/菜谱/头像占位块（线框图标 + 虚线边框） |
| `C-G10` | `Toast` | 底部轻提示（默认深色 / 成功绿色，2.6s 自动消失） |

### 4.2 业务专属组件（Domain Components）

| 组件 ID | 组件名称 | 适用页面 | 说明 |
|---|---|---|---|
| `C-B01` | `DailyNutritionCard` | `01_Home`、`02_Diary`、`02.3` | 展示已确认/待确认/目标热量、进度条及宏量营养素分布 |
| `C-B02` | `NutGrid & RiskBadge` | `03.3`、`03.6`、`02.2a/b` | 网格展示能量、总脂肪、**饱和脂肪、胆固醇**、蛋白、碳水、纤维 + **胆囊风险等级标签**（建议补全） |
| `C-B03` | `PendingIntakeBanner` | `01_Home`、`02_Diary` | 虚线强调卡，提示待确认菜品数量并跳转 `02.1` |
| `C-B04` | `RecipeCard / RecipeListItem` | `01_Home`、`01.1`、`05.6` | 菜谱缩略图、名称、标签、烹饪方式、每份热量与份数 |
| `C-B05` | `CookingSessionCard` | `01_Home`、`03_ScanHome` | 烹饪任务名称、状态徽标（已计划/备菜中）、已称量/计划食材数 |
| `C-B06` | `ScanWeightPad & Stepper` | `03.2_ActiveScan` | 秤盘大字克重读数区 + 多态纵向进度步进条 |
| `C-B07` | `IngredientDiffRow & Card` | `01.4`、`03.4`、`03.6` | 标注 `计划外新增(isExtra)`、克数差异（`+Xg`）及 `计划未称量` 提示卡片 |
| `C-B08` | `DeviceStatusCard` | `03_ScanHome`、`03.1`、`05.4` | 智能秤绑定状态、在线/离线、Wi-Fi、电量展示 |
| `C-B09` | `PortionConfirmCard` | `02.1_ConsumptionConfirm` | 单道菜食用比例选择（1/4、1/2、3/4、全部、自定义）、餐次选择与估算热量 |
| `C-B10` | `HealthDisclaimerBar` | `01.2`、`03.3`、`03.6`、`04.1`、`05.1` | 营养参考提示、AI 识别可修改提示、健康内容来源与非医疗诊断声明 |

### 4.3 Modal / Bottom Sheet / Dialog 清单

> 规则：弹出层不替换后台页面路由，关闭后原页面状态完整保留。

| 弹出层 ID | 类型 | 名称 | 触发页面与场景 | 核心内容与操作 | 现状备注 |
|---|---|---|---|---|---|
| `M01_FoodSearch` | **Bottom Sheet** | 食物搜索与选择 | `03_ScanHome`（手动添加）、`01.3`（添加菜谱食材/调味料）、`01.4`（加计划食材）、`03.3`（修改识别食物）、`03.4`（手动加实际食材） | 搜索框 + 可选克数输入框 + 候选食物列表（展示每 100g 热量/风险）；点击条目回填对应页面 | `[Demo 已实现]` 仅在 `edit-measurement` 时隐藏克数；建议展示基础脂肪/风险标签 |
| `M02_WeightCorrection` | **Dialog** | 重量修正 | `03.3_RecognitionResult`「修正重量」 | 数字输入框（g）+ 取消/确认，修改后实时重算该次 `Measurement` 营养 | `[Demo 已实现]` |
| `M03_MealTypeSelector` | **Bottom Sheet** | 餐次选择 | `03.6_PreparationSummary`、`02.1_ConsumptionConfirm` | 单选列表：早餐 / 午餐 / 晚餐 / 加餐 | `[Demo 已实现]` |
| `M04_PortionSelector` | **Bottom Sheet** | 自定义食用比例 | `02.1_ConsumptionConfirm` 点「自定义」 | 百分比输入（1–100%）+ 确认 | `[Demo 已实现]` |
| `M05_DatePicker` | **Bottom Sheet** | 日期选择 | `02.3_NutritionReport`（建议也接入 `02_Diary`） | 快捷选项（今天/昨天）+ 日期选择器 | `[Demo 已实现]` 但目前仅弹 Toast 未切换视图数据 |
| `M06_FilterSort` | **Bottom Sheet** | 菜谱筛选与排序 | `01.1_RecipeLibrary` 右上角筛选 | 分类 Chip + 烹饪方式 Chip + 排序（推荐/低热量/高蛋白）+ 重置/应用 | `[Demo 已实现]` |
| `M07_ConfirmDialog` | **Dialog** | 二次确认弹窗 | `01.2` 删除菜谱、`01.4` 移除计划食材、`05.4` 解绑设备、`05.8` 重置数据、`05.9` 重进引导 | 标题、警示说明、「取消」「确认（危险样式）」 | `[Demo 已实现]` |
| `M08_PermissionRequest` | **Dialog** | 系统权限请求 | `05.7_PrivacyPermissions`、首次使用 `03.7` 相机 | 权限名称、用途说明、「拒绝」「允许」 | `[Demo 已实现]` 未持久化权限状态 |
| `M09_DeviceNetworkTest` | **Dialog** | 设备网络连接测试 | `05.4_DeviceManagement`「测试网络连接」 | Wi-Fi 与云端连通性测试结果反馈 | `[Demo 已实现]` |
| `M10_ProductIntroSheet` | **Bottom Sheet** | 产品介绍浮层 | `05.9_HelpAbout`「重新查看产品介绍」 | 产品核心 5 步流程回顾 + 免责声明 + 「知道了」 | `[Demo 已实现]` |
| `M11_AllergenWarning` | **Dialog / Banner** | 过敏原与高风险预警 | `03.3_RecognitionResult`、`01.2_RecipeDetail`（Rule Engine 触发） | 提示食材命中用户过敏原/忌口或超出胆囊风险阈值（如高饱和脂肪），需用户知悉确认 | `[PRD 7.2 要求 · Demo 缺失]` |
| `M12_QuickMealLog` | **Bottom Sheet** | 快捷直接记一餐 | `02_Diary` 空餐次点击 / `03_ScanHome` 手动添加即食食物 | 选择食物 + 克数 + 餐次，跳过备菜直接记入已确认摄入 | `[待确认补充]` 见 OQ-03 |

### 4.4 Empty State（空状态清单）

| 场景 | 所属页面 | 当前文案与引导操作 |
|---|---|---|
| 暂无今日烹饪计划 | `01_Home` / `03_ScanHome` | 提示「还没有烹饪计划 / 暂无进行中的烹饪任务」+ 按钮「浏览菜谱 / 去创建烹饪任务」→ `01.1` |
| 暂无已确认饮食记录 | `01_Home` | 提示「还没有已确认的饮食记录」（建议补充引导扫描或去确认按钮） |
| 某餐次暂无记录 | `02_Diary` | 提示「暂无{餐次}记录」（建议增加直接跳转扫描或快捷添加按钮） |
| 全部菜品已确认摄入 | `02.1_ConsumptionConfirm` | 勾选图标 +「所有菜品已确认 · 今日营养已按实际摄入更新」+ 主按钮「查看日记」 |
| 无匹配菜谱 / 无搜索食物 | `01.1` / `M01` | 图标 +「没有匹配的菜谱/候选」 |
| 菜谱暂无食材/调味料/步骤 | `01.3` / `01.2` / `03.4` / `03.6` | 虚线占位条「尚未添加 / 暂无」（注：`03.6` 若食材为 0 时「完成备菜」应拦截或提示） |
| 暂无收藏内容/菜谱 | `05.6_Favorites` | 虚线占位条「暂无收藏菜谱 / 暂无收藏内容」 |
| 未绑定智能秤 | `05.4_DeviceManagement` | 显示「未绑定」+ 主按钮「添加设备」 |

### 4.5 Error State（异常状态清单）

对照 **PRD 6.2（智能秤异常状态）** 与 **PRD 11（验收标准）**，需在 Figma `09 · Edge States` 中补全以下异常界面/提示态：

| 异常 ID | 异常状态名称 | 触发页面 | 系统反馈与用户恢复操作 | 当前 Demo 状态 |
|---|---|---|---|---|
| `E01` | `Unstable Weight`（重量不稳定） | `03.2_ActiveScan` / `S02` | 提示「秤盘重量未稳定，请勿触碰桌面或容器」，暂停自动拍摄，稳定后自动继续 | `[PRD 6.2 要求 · Demo 缺失]` |
| `E02` | `Upload Failed`（上传失败/断网） | `03.2_ActiveScan` | 提示「图片或数据上传失败」，提供「重试上传」或「本地暂存（Sync Pending）」 | `[PRD 6.2 要求 · Demo 缺失]` |
| `E03` | `Recognition Failed`（AI 识别失败） | `03.2` → `03.3` | 提示「未能识别食物类别，保留已称重量」，直接提供「手动搜索食物（M01）」与「重新拍摄」 | `[PRD 6.2 要求 · Demo 缺失]` |
| `E04` | `Device Offline / Unbound`（设备离线或未绑定） | `03_ScanHome` / `03.1` | 阻塞智能秤扫描主按钮，引导「重新连接」「检查配网」或切换「手机拍照 / 手动搜索」 | `[Demo 部分实现]`（有离线重连，缺切手机拍照引导） |
| `E05` | `Sync Pending`（数据待同步） | `03.4` / `01_Home` | 断网恢复前标注测量记录为 `Sync Pending`，恢复联网后自动同步（P1 能力） | `[PRD 6.2 要求 · Demo 缺失]` |
| `E06` | `User Rejected / Cancelled`（用户拒绝或取消） | `03.3` / `03.2` | 用户点击「重新识别」或「取消」后，正确清空当前 `Measurement` 草稿并恢复称盘空载待机，不污染已确认清单 | `[Demo 有缺陷]`（取消后状态未重置） |
| `E07` | `Form Validation & Empty Submit`（表单校验错误） | `01.3` / `04.2` / `M02` / `M04` | Toast 就近提示必填项、重量 >0 或比例 1–100% | `[Demo 已实现]` |

---

## 5. 产品逻辑待确认清单（Open Questions）

以下问题在 PRD、现有 Demo 与后端代码之间存在空白或冲突，**暂不擅自拍板**，供你确认后用于指导 Demo 修复与 Figma 定稿：

| 编号 | 待确认问题 | 现状与冲突点 | 推荐方案 | 推荐理由 |
|---|---|---|---|---|
| **OQ-01** | **胆囊健康核心指标（饱和脂肪、胆固醇、Risk 风险等级）是否在 Mobile App MVP 中显性展示？** | 现有后端 `app.py` 与 `pc_side_full.py` 已实现饱和脂肪（≥5g HIGH）、胆固醇（≥200mg MEDIUM）及 `risk` 判定；PRD 4.3 提及 Risk Assessment；但 HTML Demo 仅展示 5 个通用营养素。 | **纳入 MVP 展示**：在 `NutGrid` 中补充「饱和脂肪 / 胆固醇」，并在 `03.3` 识别结果、`01.2` 菜谱详情和 `03.6` 备菜总结增加轻量 `Risk` 徽标（低/中/高，附“仅供参考”声明）。 | 产品核心定位为“胆结石及胆囊健康关注人群”，且后端数据与算法已现成，不展示会丧失核心差异化价值。 |
| **OQ-02** | **`01.4_CookingPlan` 与 `03.4_IngredientList` 是保留两页还是整合？** | 两页都在对比“计划 vs 实际”，但各自编辑能力不完整，用户进入扫描前后感知割裂。 | **明确阶段分工（保留两页但去重聚焦）**：`01.4_CookingPlan` 聚焦**备菜前**编辑计划食材/用量/烹饪方式/份数（或删除任务）；进入扫描后在 `03.4_IngredientList` 聚焦**备菜中**实际称量清单、克数微调与差异汇总。 | 符合用户真实心智（Plan 阶段 vs Prep 阶段），避免单个页面元素过载，也符合 PRD 4.2 与 4.4 的流程顺序。 |
| **OQ-03** | **「自由扫描」和「手动添加即食食物」是否需要绕过备菜总结，直接记入某餐次？** | 目前 Demo 把所有 `自由扫描` 和 `手动添加` 都当成 `CookingSession → Dish (Pending)`，吃一个苹果也要点完备菜总结再去确认摄入，且 `isFree` 任务混入烹饪计划列表。 | **拆出双出口 + 过滤列表**：<br>1）`Home` 烹饪计划与 `Scan` 关联列表只显示非自由扫描的正式烹饪任务；<br>2）自由扫描/手动添加允许选择「直接计入今日某餐次（立即确认）」或「暂存为待烹菜品」。 | PRD 4.2（入口 C）明确允许自由扫描结果归入「已有烹饪任务 / 新建菜品 / 某一餐饮食记录」；可大幅降低非烹饪场景的操作负担。 |
| **OQ-04** | **连续扫描多食材时的导航栈与「完成备菜」后回跳目的地如何定义？** | 当前连续扫描会无限叠加 `active-scan → ingredient-list`；完成备菜后无条件 `goTab('home')`。 | **单实例栈管理 + 明确出口**：<br>1）从 `03.4_IngredientList` 点「继续称量」使用 `replace` 或回退到唯一 `active-scan`（重置为 `waiting`）；<br>2）`03.6` 点「完成备菜」后提供弹窗或双主按钮「去确认摄入（进 `02.1`）」/「稍后确认（回 `02_Diary` 或来源 Tab）」。 | 彻底消除返回箭头死循环，符合厨房连续称量高频场景和 PRD 8.2「不打断当前任务」原则。 |
| **OQ-05** | **Rule Engine（过敏原、忌口、营养超标预警）在 MVP 阶段做到什么深度？** | PRD 7.2 定义了 Rule Engine，但 PRD 12（Out of Scope）排除了“复杂的多疾病规则引擎”。当前 Demo 填写了过敏原和忌口但全站未触发任何提示。 | **MVP 做轻量字符串匹配预警**：当识别食材或菜谱食材命中用户 `allergies[]` / `avoid[]` 时，在 `03.3` 或 `01.2` 顶部显示一条可关闭的非阻断提示条（`M11`）。 | 既能让 `Profile` 填写的健康偏好真正产生闭环价值，又不会触碰复杂的医疗多疾病规则引擎。 |
| **OQ-06** | **Onboarding 注册后如何衔接「健康档案」与「设备绑定」？** | PRD 5.2 规定“不应强制一次填写所有敏感资料，可在首次登录后继续完成”。Demo 目前注册后直接进 `Home`，无后续引导。 | **推荐 `01_Home` 顶部轻量新手任务卡**（替代独立阻塞页 `00.7`）：首次进入 Home 时显示「完善健康档案」「绑定智能秤」两项可关闭引导卡。 | 不阻塞用户首屏体验，随时可完成或跳过，比多插一页独立向导转化率更高。 |
| **OQ-07** | **组合烹饪方式（如先焯水后炒）在 UI 上如何录入？** | PRD 4.2 明确支持组合烹饪方式，Demo 仅支持单选。 | **支持多选有序标签（最多 2 步）**，或主烹饪方式单选 + 可选“预处理（如焯水/腌制）”勾选。 | 既满足 PRD 4.2，又避免界面表单变得复杂。 |
| **OQ-08** | **调味料「前后重量差」是否需支持二次修正实际入菜量？** | PRD 4.5 明确写到“需要允许用户修正实际加入量”，Demo 目前仅能算出 `before - after` 并直接保存。 | **在方式 B 计算出取用量后，将该值填入可编辑的「实际入菜量 (g)」输入框**，允许用户手动微调后再确认保存。 | 完全贴合 PRD 4.5 业务细节，改造成本极低。 |
| **OQ-09** | **`Diary` 历史日期切换与已确认记录的编辑/删除/补录是否全部纳入 MVP？** | PRD 4.8 要求“编辑、删除和补录”；Demo 目前仅支持当天只读查看。 | **MVP 必做「删除记录 + 修改食用比例/餐次 + 当日补录」**；跨月历史趋势分析放 V1.5，但 `02_Diary` 应支持按日历切换查看近 7 天记录。 | 日记作为核心记录载体，若记错无法删改会严重影响可用性；7 天视图与报告数据可直接复用。 |
| **OQ-10** | **`Community` Tab 在 V1.0 MVP 中的处理方式？** | PRD 05 章把 Community 列为 5 个一级 Tab 之一，但 PRD 09 章将社区生态归入 V2.0，PRD 12 章明确第一阶段不做“复杂社区和即时聊天”。 | **MVP 保留 5 Tab 结构稳定性（避免 V2.0 重构底栏），但 V1.0 内仅保留只读精选科普文章列表 + 收藏**，隐藏发布帖子(`04.2`)和评论提交，或明确标记社区互动为 V2.0。 | 兼顾一级导航稳定（PRD 8.2 第 6 条）与 MVP 研发聚焦，不提前背负社区运营与审核复杂度。 |
| **OQ-11** | **智能秤配网绑定向导（`05.4a`）的通信方式（蓝牙发现 vs 热点配网 vs 扫码绑定）？** | PRD 4.1.2 描述了搜索设备→选择→Wi-Fi 配网→测试称重 8 步，但 PRD 10 章注明硬件方案“根据硬件方案重新验证”。 | **Figma 中按通用 BLE 发现 + Wi-Fi 配网 4 步模板设计**，保留设备二维码/列表两种发现占位，待硬件选型确定后定细节。 | 不因硬件未定型卡住 App 配网 UX 流程设计。 |
| **OQ-12** | **Profile 账号体系（编辑昵称/头像、退出登录、游客试用）边界？** | Demo 缺 `05.0_EditAccount`，且无退出登录路径。 | **MVP 补充基础账号页 `05.0_EditAccount`**（修改昵称、头像、退出登录确认弹窗），暂不做第三方登录与复杂找回密码。 | 形成完整的账号生命周期闭环。 |

---

## 6. 建议的 Figma 页面组织结构

### 6.1 Figma Pages 规划（共 10 个 Page）

| Page 编号 | Figma Page 名称 | 包含的 Frames / 内容范围 | 对应版本 |
|---|---|---|---|
| **Page 00** | `00 · Cover & IA Map` | 项目封面、核心业务闭环图、App 四层级导航总图、跨页面原型连线概览 | 文档基准 |
| **Page 01** | `01 · Design System` | Color Tokens（黑白灰 + `#2e7d43` + Risk 红/黄/绿语义色）、Typography、Spacing(4/8px) & Radius、Icon Set（统一 24px 线框 SVG） | 基础规范 |
| **Page 02** | `02 · Components & Modals` | 全局组件 `C-G01~G10`、业务组件 `C-B01~B10`、全部弹出层 `M01_FoodSearch` ~ `M12_QuickMealLog` | 基础组件 |
| **Page 03** | `03 · Onboarding & Auth` | `00.1_Onboarding_Welcome` ~ `00.6_Onboarding_RegisterLogin`、`00.7_Onboarding_PostLoginSetup`（视 OQ-06 决定） | **V1.0 MVP** |
| **Page 04** | `04 · Home & Recipe Flow` | `01_Home`（含默认/空态/引导态）、`01.1_RecipeLibrary`、`01.2_RecipeDetail`、`01.3_CreateEditRecipe`、`01.4_CookingPlan` | **V1.0 MVP** |
| **Page 05** | `05 · Scan, Scale & Prep` | `03_ScanHome`、`03.1_DeviceConnection`、`03.2_ActiveScan`（7态示例）、`03.3_RecognitionResult`、`03.4_IngredientList`、`03.5_SeasoningMode`（A/B 双模式）、`03.6_PreparationSummary`、`03.7_PhoneCameraScan` | **V1.0 MVP** |
| **Page 06** | `06 · Diary & Reports` | `02_Diary`、`02.1_ConsumptionConfirm`（多道/全完成）、`02.2a_MealDetail_Confirmed`、`02.2b_DishDetail_Pending`、`02.3_NutritionReport`（MVP 日/周 + V1.5 月报变体） | **V1.0 MVP** / **V1.5** |
| **Page 07** | `07 · Community` | `04_Community`（推荐/关注）、`04.1_ContentDetail`、`04.2_CreatePost` | **V2.0**（V1.0 可仅做精选只读） |
| **Page 08** | `08 · Profile & Device Setup` | `05_Profile`、`05.0_EditAccount`、`05.1_HealthProfile`、`05.2_DietaryPreferences`、`05.3_NutritionGoals`、`05.4_DeviceManagement`、`05.4a_DevicePairingWizard`（4步）、`05.5_ReminderSettings`、`05.6_Favorites`、`05.7_PrivacyPermissions`、`05.8_Settings`、`05.9_HelpAbout` | **V1.0 MVP** |
| **Page 09** | `09 · Edge States & Hardware UI` | 1）Mobile 空状态与异常态 Frame：`E01_UnstableWeight`、`E02_UploadFailed`、`E03_RecognitionFailed`、`E04_DeviceOffline`、`E05_SyncPending`；<br>2）Smart Scale 秤端参考屏：`S01_Scale_Standby` ~ `S05_Scale_Seasoning` | **V1.0 MVP**（异常） / 硬件对照 |

### 6.2 统一 Frame 命名规则

建议所有导出到 Figma 的画板严格采用以下命名格式，便于开发对照与自动原型连线：

```text
<模块编号>.<页面序号>_<PageName>[_<VariantOrState>]
```

- **标准尺寸基准**：Mobile 画板统一使用 `390 × 844`（iPhone 14/15 标准逻辑像素，兼容 Demo 当前 `max-width: 400px` 布局）。
- **示例**：
  - 一级页面：`01_Home_Default`、`01_Home_WithPending`、`02_Diary_Empty`
  - 二级页面：`03.3_RecognitionResult_Default`、`03.3_RecognitionResult_HighRisk`
  - 异常状态：`03.2_ActiveScan_Error_UploadFailed`
  - 弹出层：`M01_FoodSearch_EditMeasurement`、`M07_ConfirmDialog_UnbindDevice`

---

## 7. 版本规划（MVP / V1.5 / V2.0 / Out of Scope）

遵循「先跑通核心饮食管理闭环，不无限扩大 MVP」原则（对齐 PRD 09 & 12 章）：

### 7.1 Version 1.0｜Core MVP（第一阶段核心闭环）
**目标**：跑通「账号/绑秤 → 菜谱规划或自由扫描 → 称量与 AI 识别确认 → 备菜总结 → 餐后摄入比例确认 → 今日营养日志与胆囊风险反馈」。
- **Onboarding & Profile**：基础注册登录、健康档案、饮食偏好（含轻量过敏原/忌口预警）、营养目标、智能秤绑定与配网向导、提醒设置、帮助与关于。
- **Home & Recipe**：今日营养概览（含脂肪/饱和脂肪/胆固醇/热量）、内置菜谱浏览与基础自定义菜谱、Cooking Session 创建与编辑、待确认摄入提醒。
- **Scan & Prep**：智能秤连接确认、主动扫描（含基础异常处理：`E01~E04`）、手机拍照识别备选、AI 识别结果确认/改名/改重与风险提示、食材清单对照（`isExtra` 标记）、调味料模式（直接称量 & 前后差修正）、备菜总结与完成生成 `Pending Dish`。
- **Diary**：餐后按比例确认实际摄入、今日四餐次日志（支持编辑/删除/当日补录）、餐次/菜品详情、基础今日营养目标达成视图。
- **Community（MVP 边界）**：若保留 BottomNav 5 Tab，则 V1.0 仅提供只读精选科普卡片浏览与收藏；不开放发帖、评论与关注系统。

### 7.2 Version 1.5｜Intelligent Nutrition Management
- 完整营养报告（周报、月报、营养来源分析、饮食模式分析）。
- LLM 每日饮食总结与基于 RAG 的健康问答草案。
- 每周饮食计划与个性化菜谱推荐。
- 智能秤断网数据暂存与自动恢复（`Offline Retry` / `Sync Pending`）。
- 多食材连续快速称量流优化。

### 7.3 Version 2.0｜Health Community Ecosystem
- 完整健康社区（患者发帖、评论、关注关系、点赞收藏体系）。
- 医生与营养师身份认证及专业内容发布权限区分。
- 用户主动授权下的医生/营养师数据查看。
- 专业人员 Web 工作台（结合现有 Web 资产演进）。

### 7.4 Out of Scope（PRD 第 12 章明确排除）
- 即时聊天 IM 系统与复杂社交关系。
- 医生在线预约挂号。
- 替代医生做疾病诊断或开具治疗方案的医疗聊天机器人。
- 复杂多疾病联合规则引擎。
- 精确到每一克进食的进食过程再称重，或通过饮食数据推断胆囊生理状态。
- 多设备同时在线协同管理。
