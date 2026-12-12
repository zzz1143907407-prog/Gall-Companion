# Gall Companion｜Project PRD

> 产品需求文档（Product Requirements Document）

------------------------------------------------------------------------

## 01 项目概述

**核心提问：** 这个项目要做什么？

-   **项目一句话描述**： A Smart Dietary Management Ecosystem **AI
    驱动的慢病饮食管理服务平台（AI-powered Dietary Management
    Platform）**结合 Mobile App、IoT 智能硬件、云端 AI 服务和健康社区
-   **核心目标**： 面向胆结石及胆囊健康关注人群的 AI
    饮食营养管理服务平台，它的核心用户不只是想知道一顿饭有多少脂肪、蛋白质和碳水的人，而是希望长期管理饮食、获得反馈、找到适合自己的饮食方案的人。让健康饮食管理融入日常生活，而不是成为用户额外的负担。
    通过智能硬件降低饮食记录成本，通过 AI
    提供更易理解的营养反馈，通过专业内容和社区支持帮助用户建立长期、可持续的饮食管理习惯。
-   **背景与价值**：
    通过食物识别、营养分析、个性化饮食规划和专业支持，帮助用户更好地理解和管理日常饮食。

------------------------------------------------------------------------

## 02 目标用户

**核心提问：** 谁会使用它？ - **主要用户群体**： 1.
希望长期管理饮食、获得反馈、找到适合自己的饮食方案的人 2.
胆结石及其他需要进行严格饮食管理的慢性病患者 3. 营养师 /
医生提供专业内容和健康管理支持

-   **他们现在遇到的问题**：

1.  慢性病患者
    -   不确定哪些食物适合自己的情况。
    -   不清楚实际摄入的脂肪和能量。
    -   很难长期坚持手动记录。
    -   不容易判断长期饮食趋势。
    -   缺乏持续性的管理反馈
2.  营养师 / 医生
    -   患者日常饮食信息不完整。
    -   线上健康信息质量参差不齐。
    -   缺少连续的饮食记录作为沟通依据

-   **这个项目要帮他们解决什么**：

1.  慢性病患者
    -   了解自己每天摄入的营养成分。
    -   减少繁琐的饮食记录。
    -   根据专业建议调整饮食习惯。
    -   记录日常饮食。
    -   了解营养摄入情况。
    -   获得适合自身需求的饮食规划。
2.  营养师 / 医生
    -   传播可靠的健康知识。
    -   帮助患者理解饮食数据。
    -   提供专业指导。

------------------------------------------------------------------------

## 03 核心功能

**核心提问：** 最重要的 3-5 个功能

-   [ ] **功能 1**：**厨房中的即时饮食记录**
-   用户正在做饭，把食材放上智能秤，设备自动拍摄、称重、识别并显示营养信息
-   [ ] **功能 2**：**日常饮食管理**
-   用户通过手机查看当天饮食记录、营养摄入情况和每周趋势，必要时手动补充记录
-   [ ] **功能 3**：**长期健康管理**
-   用户根据自身健康目标查看饮食计划、阅读专业科普、参与患者社区交流，并在需要时获得专业人员支持。
-   [ ] **功能 4（选填）**：
-   [ ] **功能 5（选填）**：

------------------------------------------------------------------------

## 04 页面 / 模块结构

**核心产品形态** - Mobile App：用户主要操作入口 - Smart Nutrition
Scale：厨房智能数据采集设备 - Cloud Backend：数据处理、AI
识别、营养计算和管理服务

**核心提问：** 大概由哪些页面或模块组成？

### A. Mobile Application

**01 Home** Dashboard · Daily Overview · Quick Actions · Health Insights
**02 Food Tracking** AI Scan · Manual Entry · Food Detail · Meal History
· Food Diary **03 Nutrition** Daily Intake · Nutrient Breakdown · Trend
Analysis · Goals **04 Meal Planning** Meal Plan · Recipe · Food
Recommendation · Shopping List **05 Community** Patient Posts ·
Professional Content · Comments · Interaction **06 Profile** Health
Profile · Dietary Preferences · Device Management · Settings

### Mobile App 功能需求

#### 4.1 底部导航 Navigation

Home Diary Scan Community Profile 概念导航示意，Scan
是突出显示的核心操作入口。

为什么这样安排？

-   Home：查看今日状态。

-   Diary：回顾和管理饮食。

-   Scan：快速记录食物。

-   Community：获取支持和交流。

-   Profile：管理个人健康资料和设备。

Nutrition 和 Meal Planning 不一定需要独立占据底部导航，可以放在 Home
中的快捷入口，或通过 Diary 和营养报告进入。

这样既能保留足够的功能，也不会让底部导航过于拥挤。

#### 4.2 Home｜首页 Dashboard

**产品目标：** 让用户打开 App 后，快速了解今天的饮食管理情况。

  功能                需求描述                   优先级
  ------------------- -------------------------- --------
  Daily Summary       今日总摄入能量             P0
  Nutrient Overview   脂肪、蛋白质、碳水等摄入   P0
  Quick Scan          快速进入食物记录           P0
  Recent Meals        最近饮食记录               P0
  Daily Insights      AI 饮食总结                P1
  Meal Plan           今日饮食计划               P1
  Health Tips         专业科普内容               P1

建议首页内容顺序：

1.  用户问候和日期。

2.  今日营养摄入总览。

3.  营养成分进度。

4.  快速记录入口。

5.  最近饮食记录。

6.  AI 饮食反馈。

7.  今日健康建议。

**设计重点：** 首页不是数据报表，而是帮助用户理解今天应该关注什么。

#### 4.3 Food Tracking｜食物记录

  功能                     需求描述                 优先级
  ------------------------ ------------------------ --------
  Smart Scale Scan         接收智能秤识别结果       P0
  Mobile Camera Scan       手机直接拍摄食物         P0
  Food Recognition         AI 识别食物              P0
  Weight Input             自动获取或手动输入重量   P0
  Food Confirmation        用户确认或修改食物       P0
  Nutrition Calculation    计算营养成分             P0
  Meal Categorization      早餐、午餐、晚餐、加餐   P0
  Manual Food Search       搜索食品数据库           P0
  Edit / Delete            编辑和删除记录           P0
  Mixed Food Recognition   识别多种食物组成的一餐   P2

这里需要一个重要的设计：

**AI 识别结果必须允许用户修改。**

例如系统识别为鸡胸肉，但用户可以搜索并替换成鸡腿肉。修改后，营养计算结果也应实时更新。

另外，图片识别结果不应该默认等于实际食用量。建议区分：

-   食材称重：烹饪前的原材料重量。

-   食物摄入：实际吃下去的重量。

-   剩余食物：没有吃完的部分。

对于你这台秤，第一阶段重点放在食材称重和烹饪过程记录，不要一开始就试图精确推断最终吃下去多少。

#### **4.4 Nutrition｜营养管理**

这个模块负责将零散的食物记录转化为有意义的长期数据。

  功能               需求描述                 优先级
  ------------------ ------------------------ --------
  Daily Nutrition    每日营养摄入             P0
  Macronutrients     三大营养素统计           P0
  Fat Breakdown      饱和脂肪、不饱和脂肪等   P1
  Weekly Report      每周营养报告             P1
  Monthly Trend      月度变化趋势             P2
  Dietary Insights   饮食模式分析             P1
  Goal Tracking      个人目标追踪             P1

特别建议增加一个功能：

**Nutrient Sources｜营养来源分析**

例如：

用户今天的脂肪摄入主要来自哪些食物？

-   早餐：鸡蛋。

-   午餐：猪肉。

-   晚餐：坚果。

用户不仅需要知道自己摄入了多少，还需要知道这些营养成分来自哪里。

对于胆结石患者，脂肪摄入、膳食纤维和能量摄入等指标可能具有管理价值，但具体目标应根据个人情况和专业建议设置，不能把某个固定的脂肪上限套用到所有患者。

#### 4.5 Meal Planning｜饮食规划

这个模块是 AI 服务真正产生长期价值的地方。

  功能                       需求描述             优先级
  -------------------------- -------------------- --------
  Personal Dietary Profile   用户饮食需求和偏好   P0
  Weekly Meal Plan           每周饮食规划         P1
  Recipe Recommendation      食谱推荐             P1
  Food Alternatives          食材替换建议         P1
  Shopping List              生成采购清单         P2
  AI Meal Assistant          饮食问答             P2

这里需要建立一个重要的数据关系：

用户的饮食计划应该基于：

1.  用户个人资料。

2.  经用户确认的疾病管理需求。

3.  医生或营养师提供的饮食要求。

4.  过敏原和饮食禁忌。

5.  饮食偏好。

6.  可靠的营养数据库。

LLM 可以负责生成可读的计划草案，但不能凭空创造营养目标或医疗建议。

#### 4.6 Community｜健康社区

我建议社区不要做成一个普通的社交媒体，而是围绕饮食管理建立内容结构。

  子模块                 具体功能           优先级
  ---------------------- ------------------ --------
  Community Feed         患者帖子和动态     P1
  Experience Sharing     饮食经验交流       P1
  Professional Content   医生、营养师科普   P1
  Comments               评论互动           P1
  Likes & Favorites      点赞和收藏         P1
  Expert Profile         专业人员介绍       P2
  Consultation           专业咨询服务       P2
  Topic Groups           按疾病或主题分组   P2

我特别建议增加两个内容标签：

-   `Patient Experience`：患者个人经验，明确标注为个人经历。

-   `Professional Advice`：经过身份认证的医生或营养师发布的专业内容。

这可以减少用户把个体经验误认为医学结论的风险。 社区 MVP
不需要立即开发即时聊天、预约挂号或复杂的咨询系统。

#### 4.7 Profile｜个人资料

  功能                   具体内容                     优先级
  ---------------------- ---------------------------- --------
  Personal Information   基础个人资料                 P0
  Health Profile         用户主动提供的健康管理资料   P0
  Dietary Preferences    饮食偏好                     P0
  Allergies              食物过敏信息                 P0
  Health Goals           饮食管理目标                 P0
  Device Management      智能秤绑定和管理             P0
  Privacy Settings       隐私与授权                   P0
  Notification           提醒设置                     P1

注意：健康档案属于敏感个人信息，需要明确授权、最小化采集、加密存储和用户数据删除机制。

### Smart Nutrition Scale 功能需求

#### 硬件功能定义

**B. Smart Nutrition Scale** Camera Capture Weight Detection Wi-Fi
Connection Cloud Upload Nutrition Display Device Status

  模块                    功能                 优先级
  ----------------------- -------------------- --------
  Weight Sensor           食材重量检测         P0
  Camera                  食物自动拍摄         P0
  Wi-Fi                   直接连接云端         P0
  Display                 显示识别和营养结果   P0
  Tare                    容器去皮             P0
  Auto Capture            稳定重量后自动拍摄   P0
  Device Pairing          App 设备绑定         P0
  Data Sync               与用户账户同步       P0
  BLE                     初始配网或设备发现   P1
  Multi-ingredient Mode   连续食材记录         P1
  Voice Feedback          语音提示             P2

#### 智能秤状态设计

建议将设备设计为一个具有明确状态的交互系统： 1. **Standby**

    等待用户放置食物，显示设备连接状态。

2.  **Weighing**

    检测重量变化，等待数据稳定。

3.  **Capturing**

    自动拍摄食物并记录测量 ID。

4.  **Uploading**

    将图片、重量和设备信息发送到云端。

5.  **Processing**

    等待 AI 识别和营养计算。

6.  **Result**

    显示食物名称、重量和主要营养数据。

7.  **Confirmed**

    用户确认后保存到个人饮食记录。

8.  **Error / Retry**

    网络异常、识别失败或重量不稳定时，提示重试或手动操作。

**秤的测量结果不应该在 AI 返回时就直接成为正式饮食记录。** 应该有一个
Pending 状态，等用户确认后再保存。
否则一次误识别就可能污染用户长期饮食数据。

#### 硬件和手机的配合方式

  操作       智能秤         Mobile App
  ---------- -------------- ----------------
  设备连接   连接 Wi-Fi     配置和绑定设备
  放置食物   检测重量       接收实时状态
  拍摄食物   自动拍摄       显示处理状态
  上传数据   直接上传云端   监听识别任务
  AI 分析    等待结果       展示分析结果
  显示营养   显示简要结果   显示详细数据
  确认食物   等待确认       用户确认或修改
  保存记录   接收确认状态   保存正式记录

推荐通信架构

**Smart Scale**

Camera + Load Cell + Display + Wi-Fi

HTTPS / Secure Upload

**Cloud Backend**

Authentication · Image Processing · AI · Nutrition Engine

API + WebSocket / Push Notifications

**Mobile App** Live Result · Food Confirmation · Dietary Record
这里需要特别说明：秤直接连接云端之后，手机不再是图片传输的中转站。手机通过用户账号订阅云端的识别任务和结果。
为了保证可靠性，每次测量应该有唯一的
`measurement_id`，并且支持重复上传去重、失败重试和结果状态查询。
此外，设备必须先完成安全绑定，不能仅凭 Wi-Fi
连接就允许任何人查看秤的数据。

### AI 与 Backend 功能架构

这一部分是你已有技术成果最容易复用的地方。

你之前已经在 Mac 上完成了 OpenNutrition SQLite 数据库、MCP
Server、TFLite、Flask API 和 PC
端模拟通信的验证，因此我们不需要推翻现有系统，而是逐渐从原型架构升级为服务化架构。

#### 后端模块划分

  服务模块            主要职责               现有基础
  ------------------- ---------------------- ---------------
  User Service        用户注册、登录、资料   待开发
  Device Service      智能秤绑定和状态管理   部分通信原型
  Food Recognition    食物图片识别           TFLite
  Nutrition Service   营养数据查询与计算     OpenNutrition
  Meal Service        饮食记录管理           待开发
  AI Service          饮食总结和智能问答     待开发
  Planning Service    饮食计划生成           待开发
  Community Service   社区内容和互动         待开发
  Analytics Service   趋势分析与报告         部分数据基础

#### AI 能力分层

**AI Layer** **Computer Vision** 食物识别、分类 **LLM**
自然语言总结和问答 **RAG** 可靠健康知识检索 **Recommendation**
饮食计划辅助 **Structured Data & Rule Engine** - 食品营养数据库

-   用户饮食记录

-   经审核的营养规则

-   用户个人饮食目标

具体分工：

-   Computer Vision：识别食物类别，不直接决定最终营养摄入。

-   Nutrition Engine：根据食品数据、重量和生熟状态计算营养。

-   RAG：检索经过审核的疾病饮食知识。

-   LLM：将结构化数据转化为容易理解的总结和计划草案。

-   Rule Engine：检查食物限制、过敏原和已设定的营养目标。

**不要让 LLM 自己编造营养数值，也不要让它独立诊断疾病或决定治疗方案。**

#### 数据库架构建议

未来建议从单一食品数据库逐步扩展为以下业务实体：

  数据实体               主要字段
  ---------------------- --------------------------------------------------
  Users                  user_id, email, role
  HealthProfiles         user_id, condition, dietary_requirements
  Devices                device_id, user_id, status
  Foods                  food_id, name, category
  FoodNutrition          food_id, nutrient, amount, unit
  Measurements           measurement_id, device_id, weight, image, status
  MealRecords            meal_id, user_id, meal_time, meal_type
  MealItems              meal_id, food_id, weight, nutrition_snapshot
  DietaryGoals           user_id, nutrient, target, period
  MealPlans              plan_id, user_id, date_range
  CommunityPosts         post_id, user_id, content, type
  ProfessionalProfiles   user_id, credentials, verification_status

这里有两个需要特别注意的设计：

1.  `HealthProfiles` 不应该只设计一个固定的 disease
    字段。一个用户可能存在多种健康管理需求，应该支持多条健康状况记录及其对应的管理规则。

2.  `MealItems`
    应保留营养计算时的数据快照，避免食品数据库以后更新时，历史记录跟着改变。

另外，用户的疾病信息、饮食照片和专业咨询记录应采用严格的访问控制。社区公开内容与私人健康档案要分开存储和授权。

### MVP 功能优先级

#### Version 1.0｜Core MVP

第一阶段必须完成 目标：跑通从食物采集到营养记录的完整闭环。

  模块       MVP 功能
  ---------- --------------------
  Mobile     注册登录、个人资料
  Mobile     首页营养概览
  Mobile     手机拍照识别
  Mobile     食物确认和修改
  Mobile     营养计算结果
  Mobile     饮食日记
  Mobile     智能秤设备绑定
  Hardware   摄像头拍照
  Hardware   自动称重
  Hardware   Wi-Fi 数据上传
  Hardware   屏幕显示结果
  Backend    用户和设备管理
  Backend    食物识别 API
  Backend    营养计算 API
  Backend    饮食记录 API

第一阶段暂时不做：

-   复杂社区。

-   医生预约。

-   完整 AI 聊天机器人。

-   复杂的个性化饮食规划。

-   Web 管理后台。

-   多疾病复杂规则引擎。

#### Version 1.5｜Intelligent Nutrition Management

目标：让产品从简单的食物记录工具变成饮食管理助手。

  模块            新增功能
  --------------- ------------------------
  Nutrition       周报、月报、营养来源
  AI              每日饮食总结
  AI              饮食模式分析
  Meal Planning   每周饮食计划
  Meal Planning   食谱推荐
  Profile         更完善的个人饮食需求
  Hardware        多食材连续记录
  Hardware        设备断网恢复与数据同步

#### Version 2.0｜Health Community Ecosystem

目标：建立长期健康管理服务生态。

  模块           新增功能
  -------------- --------------------------------
  Community      患者社区
  Community      专业科普内容
  Professional   医生和营养师认证
  Professional   专业内容发布
  Professional   用户授权后的数据查看
  AI             基于审核知识库的营养问答
  Web            专业人员管理后台（视需求开发）

**C. Backend & AI Services** Food Recognition Nutrition Engine LLM
Assistant Meal Planning User Management Device Management Community
Services Data Analytics

**D. Future Expansion** Professional Web Dashboard · Clinical Data
Reports · Advanced Analytics · Multi-device Management

## 05 设计与体验要求

**核心提问：** 希望它看起来和用起来是什么感觉？

-   **视觉风格**：
    简约，干净，明亮，高级，主要用黑白透明，绿色作为强调的跳色，让人看着有食欲
    \![\[Pasted image 20261208141809.png\]\] \![\[Pasted image
    20261208141738.png\]\] \![\[Pasted image 20261208141702.png\]\]

-   **字体 / 色彩 / 间距偏好**：

-   **需要适配的设备**：

    -   □

        桌面端

    -   □

        手机端

    -   □

        平板

-   **参考设计稿、截图或链接**：

    -   

## 06 技术约束

**核心提问：** 有哪些已经确定或不希望改动的地方？

-   **技术栈**：（例如：React, Vue, Python, Node.js 等）

-   **不要改动的文件 / 路由 / 组件**：

-   **优先使用的组件库或样式方案**：（例如：Tailwind CSS, Ant Design
    等） 目前已经有 Python、Flask、SQLite 和 TFLite
    的基础。我不建议为了追求技术先进而直接重写全部代码。
    建议分成「当前可复用」和「未来升级」。

  层级                  当前方案               建议后续方案
  --------------------- ---------------------- -------------------------
  Mobile                Figma Prototype        Flutter 或 React Native
  Backend               Flask                  Flask / FastAPI
  Database              SQLite                 PostgreSQL
  Food Database         OpenNutrition SQLite   保留并优化查询接口
  Computer Vision       TensorFlow Lite        先复用现有模型
  LLM                   尚未接入               独立 AI Service
  Knowledge Retrieval   尚未接入               RAG
  Hardware              Arduino 原型           根据旧硬件评估 ESP32-S3
  Communication         Simulation Serial      Wi-Fi + HTTPS
  Realtime              尚未开发               WebSocket / Push
  Deployment            Mac Localhost          云端部署

### **关于 Flutter 和 React Native**

我更倾向于你先把 Flutter 和 React Native 都作为候选，而不是现在就确定。

-   Flutter：适合统一构建 UI，处理设备状态和复杂交互。

-   React Native：适合希望复用 TypeScript / React 生态的开发路线。

对于 Gall Companion，硬件通信可以通过原生插件或平台 API
实现，两者都能完成。

**我的建议：先用 Figma 完成核心交互原型，再用一个最小设备连接 Demo
验证技术路线。**

不要在还没验证摄像头上传、设备绑定和结果同步之前，就投入大量时间开发整个
App。

## 07 素材与数据

**核心提问：** 项目会用到哪些内容？

-   **图片 / 图标 / 视频**：

-   **文案**：

-   **示例数据**：

-   **需要接入的外部服务**：（例如：微信登录、地图 API、支付接口等）

## 08 验收标准

**核心提问：** 做到什么程度才算完成？

-   □

    手机端和桌面端都能正常浏览

-   □

    核心流程可以跑通

-   □

    视觉效果接近设计稿或参考图

-   □

    没有明显报错和布局错位

-   □

    *（可自行添加其他验收标准*

  指标             建议目标
  ---------------- ------------------------------------------------
  智能秤重量测量   与校准参考秤对比，误差目标不超过 ±2g
  图片上传成功率   正常网络条件下 ≥ 98%
  食物识别         在预先定义的测试集上评估 Top-1 Accuracy
  营养计算         与数据库和人工计算基准一致
  数据同步         正常网络下结果在 10 秒内返回，作为初始优化目标
  饮食记录         用户可以修改、删除和补录
  设备绑定         未授权设备不能访问用户数据
  异常处理         断网、超时和识别失败均有明确反馈

这里特别提醒：±2g 和 10 秒是产品目标，不是你目前已经达到的测试结果。

健康类产品还需要额外验证：

-   食物生熟状态是否正确。

-   食物识别错误是否会造成明显营养偏差。

-   食品数据是否有可靠来源。

-   不同疾病的饮食规则是否经过专业审核。

-   AI 是否会生成不合理或危险的建议。

建议先把技术指标和健康安全指标分开管理。 \## 09 暂不做的事情 (Out of
Scope)

**核心提问：** 哪些需求先不做，避免项目变复杂？

> ## \[!warning\] 暂不做（明确拒绝的需求）
>
> -   

> ## \[!todo\] 以后再考虑（未来迭代方向）
>
> -   

## 10 开发路线与项目管理

1.  **Stage 01｜Product & UX Design**

    现在优先进行

    -   完成 PRD 和功能架构

    -   完成 Mobile IA

    -   完成 Smart Scale IA

    -   绘制四条核心 User Flow

    -   设计 Design System

    -   完成高保真 Figma Prototype

    **阶段产出：** 产品定义、完整设计原型、交互说明。

2.  **Stage 02｜Backend & AI Foundation**

    -   整理现有 Flask API

    -   整理食品数据库

    -   增加用户和饮食记录数据模型

    -   建立设备上传接口

    -   打通识别与营养计算服务

    -   设计测量任务状态管理

    **阶段产出：** 可供 App 和硬件调用的统一后端。

3.  **Stage 03｜Mobile Development**

    -   开发用户登录和资料管理

    -   开发 Home Dashboard

    -   开发食物记录

    -   开发营养分析

    -   开发设备管理

    -   开发饮食日记

    **阶段产出：** 可运行的 Mobile MVP。

4.  **Stage 04｜IoT & Intelligent Services**

    -   重新搭建硬件

    -   实现摄像头拍摄和称重

    -   实现 Wi-Fi 上传

    -   实现手机同步

    -   实现秤屏幕显示

    -   进行真实场景测试

    **阶段产出：** 完整的 Smart Scale + Mobile Demo。

社区、LLM 饮食规划和专业人员服务可以在核心闭环稳定之后继续开发。

## 11当前项目资产盘点

  已有资产               处理建议
  ---------------------- ----------------------
  OpenNutrition SQLite   保留
  MCP Server             保留
  TFLite 食物识别模型    保留，重新评估准确率
  Flask 后端             作为现有 API 基础
  PC 端模拟通信程序      保留作为硬件测试工具
  Arduino 代码           备份并整理
  3D 打印秤实物照片      纳入作品集
  硬件连接照片           纳入作品集
  原有 Web 页面          保留作为开发测试界面
  Mobile IA              作为新版本设计基础
  Mobile Figma UI        重新评估、迭代

------------------------------------------------------------------------

## 12 已确认产品决策与 V1.0 范围补充（2026-12-12）

> 本节记录产品负责人对 IA Open Questions OQ-01～OQ-12 的最终确认。**如本节与前文旧版描述存在冲突，以本节为准。** 本节用于统一 PRD、IA、HTML Demo、Figma 与后续开发拆解。

### 12.1 OQ-01～OQ-12 决策清单

| 编号 | 正式决策 | 版本与执行说明 |
|---|---|---|
| OQ-01 | 饱和脂肪、胆固醇与 Risk 全部纳入 MVP；Risk 按用户当前实际食用份量计算。 | Home、Recipe Detail、Recognition Result、Preparation Summary、Diary 展示相关指标。个人摄入 Risk 以用户确认后的 Consumption 份量计算。风险数值是营养估算提示，不是临床诊断。 |
| OQ-02 | 保留 `CookingPlan` 与 `IngredientList` 两个独立页面。 | `CookingPlan` 管备菜前计划食材/计划重量；`IngredientList` 管备菜中实际采集食材/实际重量及差异。计划与实际数据独立保存，通过 `CookingSession` 关联。 |
| OQ-03 | 自由扫描支持三种出口：加入已有烹饪任务、暂存、直接记录摄入。 | 自由扫描不强制创建 `CookingSession`。直接记录摄入前，用户必须确认食物名称、重量和餐次；暂存记录不计入已确认摄入。 |
| OQ-04 | 完成备菜后生成 `Pending Dish`，不要求立即确认摄入。 | 完成后返回用户原来的操作场景；餐后推送提醒确认食用比例与餐次。用户也可主动从 Home/Diary 进入确认。连续扫描使用单一 ActiveScan 实例，不无限叠加导航栈。 |
| OQ-05 | MVP 提供轻量过敏原/忌口匹配提醒，不做复杂医疗规则引擎。 | 匹配用户设置的过敏原/忌口后显示非阻断、可关闭提醒。过敏原提醒与营养 Risk 分开表达。复杂多疾病规则引擎不纳入 V1.0。 |
| OQ-06 | 注册后使用 Home 顶部新手任务卡引导完善健康档案、饮食偏好和设备绑定。 | 各任务可独立完成、稍后处理或关闭；不增加必须完成的阻塞式注册后向导。 |
| OQ-07 | 组合烹饪方式支持有顺序的多步骤，最多 3 步。 | Recipe 保存默认烹饪步骤；每次 CookingSession 可根据实际做法调整。 |
| OQ-08 | 调味料前后重量差计算后，允许用户二次修正实际入菜量。 | 分别保存容器前重、容器后重、计算取用量与用户确认的实际入菜量；营养计算使用确认后的实际入菜量。 |
| OQ-09 | Diary MVP 支持最近 7 天记录查看、修改食用比例、修改餐次、删除错误记录和当天补录。 | 月度趋势与长期饮食模式分析放 V1.5。编辑/删除摄入记录不得篡改原始称量和备菜记录。 |
| OQ-10 | 保留 Community 底部 Tab；V1.0 仅精选专业健康内容只读浏览与收藏。 | V1.0 不开放用户发帖、评论、点赞和关注关系；完整患者社区生态放 V2.0。 |
| OQ-11 | 智能秤配网 UX 采用通用四步流程：发现设备、选择并确认设备、配置网络、连接测试。 | Figma 先完成通用交互。BLE、热点配网、二维码等具体通信方式待硬件选型和验证，不提前锁定。 |
| OQ-12 | MVP 纳入基础账号管理，设计保留手机号、微信、Apple 登录方案。 | 支持基础资料编辑（头像/昵称等）和退出登录确认。第三方 OAuth 实际开发排期可单独评估，但不得从设计方案中擅自删除微信/Apple 登录入口。 |

### 12.2 核心数据与状态约束

1. **Preparation 与 Consumption 分离**：备菜完成不等于用户已食用；`Pending Dish` 不自动进入已确认营养统计。
2. **自由扫描独立分流**：自由扫描可以不创建 `CookingSession`，直接创建经用户确认的 `Consumption`，或保存为待处理记录。
3. **计划与实际分离**：计划食材/重量与实际采集食材/重量分别保存，不相互覆盖；额外加入的食材进入实际清单并标记 `isExtra`。
4. **Measurement 确认机制**：AI 识别结果先作为待确认结果；用户确认后才进入正式食材记录或摄入记录。取消、重新识别不得污染正式记录。
5. **多次摄入**：同一道 `Dish` 可以对应多条 `Consumption`；每条 Consumption 保存实际食用比例、餐次和营养快照。Diary 与 DailyNutrition 以已确认的 Consumption 为统计依据。
6. **Risk 计算口径**：用户个人摄入 Risk 依据实际确认摄入份量计算。原型代码中的阈值不能直接视为临床验证标准；需明确数据来源、计算口径、适用范围和非诊断声明。
7. **Seasoning 修正**：容器重量差只是计算取用量；用户确认的实际入菜量才用于菜品营养计算。
8. **操作负担原则**：尽量不增加用餐时操作；完成备菜后不强制要求立即确认，餐后提醒与主动进入 Diary 是主要确认入口。

### 12.3 V1.0 / V1.5 / V2.0 范围基准

**V1.0 Core MVP**
- 账号：基础注册/登录、基础资料编辑、退出登录；设计保留手机号、微信、Apple 登录入口。
- Home/Profile：今日营养概览、健康档案、饮食偏好、轻量过敏原提醒、新手任务卡、智能秤管理。
- Recipe/Preparation：菜谱浏览与自定义、CookingPlan 计划管理、CookingSession、实际食材采集、调味料前后差修正、备菜总结与 Pending Dish。
- Scan：智能秤扫描、手机拍照/手动搜索备选；自由扫描三种出口；识别结果需用户确认。
- Diary：餐后摄入确认、最近 7 天记录、编辑/删除/当天补录、今日营养统计。
- Nutrition：能量、蛋白质、碳水、脂肪、饱和脂肪、胆固醇及按实际摄入份量计算的 Risk 提示。
- Community：保留 Tab，提供精选专业内容只读浏览与收藏。
- Device Setup：通用四步配网交互；通信协议待硬件验证。

**V1.5 Intelligent Nutrition Management**
- 周/月趋势、营养来源分析、长期饮食模式分析。
- 更完整的个性化营养洞察与饮食总结。
- 智能秤断网暂存与自动恢复能力增强、多食材连续记录优化。

**V2.0 Health Community Ecosystem**
- 用户发帖、评论、点赞、关注关系和患者社区互动。
- 医生/营养师身份认证、专业内容发布与用户授权后的数据查看。
- 专业人员 Web 工作台（视真实需求决定）。

### 12.4 待验证事项（不是已确认技术事实）

- 智能秤最终硬件平台与设备发现/配网通信方式（BLE、热点、二维码等）。
- Risk 阈值、算法适用范围与专业/临床有效性。
- 真实硬件下重量稳定检测、自动拍摄、上传、云端识别、秤屏回传与断网恢复表现。
- 微信/Apple 登录的 OAuth 接入方式、审核与开发排期。

以上事项可作为技术验证任务，但不改变已确认的产品体验方向。
