# Gall Companion｜完整产品策略手册

**Document Type:** Product Strategy & Product Definition Handbook\
**Version:** V2.3 --- Consolidated Edition\
**Product:** Gall Companion\
**Product Form:** Mobile App + Smart Scale + AI\
**Primary Market:** Gallstone Dietary Management\
**Future Direction:** Chronic Disease Dietary Management\
**Document Status:** Current consolidated strategy baseline\
**Last Updated:** 2026-12-29

------------------------------------------------------------------------

## Document Purpose

本手册整合 Gall Companion 当前产品策略、用户研究、产品定位、核心体验、AI
与营养数据规则、MVP
范围、验证计划，以及项目交接材料中仍然有效的实施约束。

本手册用于： - 统一产品定位、目标用户与核心价值。 - 为 UX、交互设计、AI
工作流和产品原型提供一致依据。 -
明确计划食材、实际食材与实际摄入之间的数据边界。 -
区分当前已实现、模拟验证和未来规划的能力。 -
为作品集案例、设计评审和后续产品迭代提供可信的项目基线。

### Authority and Version Rules

1.  本版以用户提供的 **Product Strategy V2.2**
    为产品策略主体，并结合此前项目交接材料中仍然有效的事实。
2.  如早期文档与本手册冲突，以本手册及之后明确确认的业务规则为准。
3.  用户研究中的人数、比例、年龄和结论必须回到原始记录核对；不得把探索性样本描述成具有统计代表性的患者群体。
4.  设计原型、模拟状态和未来规划必须明确区分，不得将概念或模拟功能描述为已完成的真实产品能力。
5.  本手册是产品策略基线，不替代详细
    PRD、技术规格、医学证据审查或真实硬件测试报告。

------------------------------------------------------------------------

# 01. Opportunity & User Research

## 1.1 Product Background

胆结石是一种与胆汁成分、胆囊功能及多种生活因素相关的常见疾病。对于需要长期进行饮食管理的患者而言，饮食选择、营养摄入和日常生活习惯都可能影响其健康管理体验。

患者在日常饮食管理中可能面临以下问题：

-   不清楚不同食物中的脂肪、饱和脂肪和胆固醇含量。
-   难以判断一餐实际摄入的营养，而不只是食材本身的营养。
-   传统饮食记录需要手动搜索食物、输入名称和估算重量，记录负担较高。
-   营养数据难以直接转化成容易理解的饮食参考。
-   缺少持续、易理解的饮食记录，不容易回顾自己的饮食习惯。

现有饮食记录方式通常依赖用户主动输入和估算。对于需要长期管理饮食的人群，这种方式可能带来较高的使用成本。

Gall Companion 希望通过 AI
食物识别、智能称重和营养分析，降低饮食记录的操作负担，让用户更容易理解自己的实际饮食摄入。

## 1.2 Market Opportunity

Gall Companion 的市场切入逻辑：

**Digital Health → Personalized Nutrition → Chronic Disease Dietary
Management**

产品首先聚焦胆结石患者的饮食管理需求，再探索向其他慢性健康管理场景扩展。

  --------------------------------------------------------------------------------
  市场层级                产品方向                定位
  ----------------------- ----------------------- --------------------------------
  当前切入市场            Gallstone Dietary       核心用户与 MVP 场景
                          Management              

  相邻扩展市场            High Blood Lipids       营养指标与饮食建议扩展
                          Management              

  相邻扩展市场            Diabetes Dietary        碳水化合物、糖分与膳食纤维管理
                          Management              

  长期扩展市场            Weight Management       热量、蛋白质及宏量营养素管理
  --------------------------------------------------------------------------------

**市场策略**

不在 MVP
阶段同时服务所有健康管理人群，而是先围绕胆结石患者的具体饮食管理问题建立可验证的产品价值。

未来可以通过可配置的营养指标、健康目标和饮食规则，支持其他慢性疾病及健康管理场景。扩展能力属于长期产品方向，不代表当前
MVP 已具备多疾病管理能力。

## 1.3 User Research

### Research Objectives

本阶段研究希望了解：

1.  胆结石患者在日常饮食中遇到哪些具体困难？
2.  患者如何判断食物是否适合自己？
3.  现有饮食记录方式有哪些使用障碍？
4.  用户对 AI 食物识别、营养分析和智能称重有什么期待？
5.  用户需要什么样的饮食信息和反馈，才能辅助日常决策？

### Research Methods

本阶段采用探索性用户研究，包括：

-   **问卷调查：** 了解用户对饮食管理、食物选择及辅助工具的基本需求。
-   **半结构化访谈：**
    深入了解患者的日常饮食行为、健康顾虑和实际使用障碍。
-   **用户场景分析：** 将研究中出现的行为与产品机会联系起来。

> 研究样本量、有效问卷数量、访谈人数及受访者年龄应以最终原始研究记录为准。小样本探索性研究用于发现问题和形成设计假设，不代表整体胆结石患者群体的统计结论。

### Key Research Findings

**Finding 01 --- Difficulty understanding food-related risks**

用户知道饮食可能与胆结石症状及健康管理有关，但不一定清楚具体应该关注哪些营养指标，也难以准确判断某种食物是否适合自己。

**Finding 02 --- Uncertainty about actual nutritional intake**

用户不仅需要知道食物本身包含什么营养，也需要了解自己实际吃了多少，以及这些摄入量意味着什么。

**Finding 03 --- High friction in food logging**

传统饮食记录需要用户主动搜索、选择、输入和估算食物信息。记录过程繁琐，可能影响长期坚持。

**Finding 04 --- Need for understandable dietary guidance**

单纯提供营养数字并不能完全解决用户的问题。用户还需要容易理解的信息，帮助自己判断和调整日常饮食。

**Finding 05 --- Different levels of digital familiarity**

不同年龄和数字产品使用经验的用户，对交互复杂度、信息呈现方式和操作引导有不同需求。

## 1.4 Research Evidence Matrix

研究发现需要经过用户洞察归纳，才能转化为产品设计机会。

  ----------------------------------------------------------------------------------------------------------------------------
  Research Evidence                            User Insight                         Design Opportunity
  -------------------------------------------- ------------------------------------ ------------------------------------------
  用户不清楚哪些营养指标与胆结石饮食管理相关   用户需要更明确的营养关注重点         优先展示脂肪、饱和脂肪、胆固醇及风险信息

  用户难以准确估算食物重量                     用户需要降低食物数量记录的认知负担   引入智能称重和 AI 食物识别

  用户希望知道实际吃了多少                     备餐重量不等于最终摄入量             区分计划食材、实际称重食材与最终摄入

  用户认为传统记录流程繁琐                     记录成本会影响持续使用               通过自动识别和用户确认简化记录流程

  用户需要理解营养数据                         数字本身不一定能支持饮食决策         将营养分析转化为清晰、易理解的反馈

  不同用户的数字熟练度存在差异                 交互复杂度需要适应不同用户           提供清晰的信息层级和低学习成本的操作流程
  ----------------------------------------------------------------------------------------------------------------------------

## 1.5 User Segmentation

当前产品优先服务需要持续关注饮食摄入的胆结石患者。

  ---------------------------------------------------------------------------------------------
  用户类型                主要特征                           核心需求
  ----------------------- ---------------------------------- ----------------------------------
  主动管理型              有一定健康意识，愿意使用数字工具   更准确地记录饮食、理解营养摄入

  日常指导型              不熟悉营养知识，希望获得直接指导   简单明确的饮食信息和建议

  家庭协助型              可能由家属帮助购买或设置产品       操作简单、信息可靠、能够独立使用
  ---------------------------------------------------------------------------------------------

主动管理型与日常指导型是当前产品设计需要重点考虑的用户差异。

家庭协助型用户也需要被纳入产品体验考虑，但家属不应取代患者成为产品的主要使用者。

## 1.6 Personas

### Persona A --- 陈晓

**主动饮食管理型用户**

-   年龄：28 岁
-   职业：办公室职员
-   健康背景：胆结石约 1 年，保守治疗，保留胆囊
-   数字熟练度：较高

**生活场景**

陈晓平时工作较忙，希望通过提前准备食物来管理日常饮食。她可能在周末集中准备食材，再将食物分装保存，工作日带饭。

这一备餐方式是用于设计和验证的代表性场景，不应被解释为所有胆结石患者的普遍行为，也不应在没有原始研究证据时描述为访谈中已被证实的事实。

**Goals** - 更清楚地了解食物营养成分。 -
减少因饮食选择不当带来的健康顾虑。 -
记录实际摄入，而不只是食材准备重量。 - 让饮食管理融入日常生活。

**Pain Points** - 不确定哪些食物更适合自己的饮食管理目标。 -
难以准确判断一餐的实际营养摄入。 - 手动搜索和记录食物比较麻烦。 -
烹饪或处理食材时手部可能潮湿、忙碌，不方便频繁操作手机。

**Design Opportunities** - 通过智能称重降低食材重量记录负担。 - 通过 AI
识别减少手动输入。 - 通过用户确认确保食材信息可靠。 -
提供实际摄入量分析，而不只是备餐数据。

### Persona B --- 周建国

**低数字熟练度指导型用户**

-   年龄：退休年长用户
-   健康背景：胆囊切除后
-   数字熟练度：较低

**生活场景**

周建国主要在家中准备食物，希望通过简单直观的方式了解日常饮食是否合适。他对复杂的数字操作不熟悉，更倾向于清晰、直接的指导。

子女可能参与设备购买和初始设置，但产品需要支持他独立完成日常使用。

**Goals** - 简单了解食物是否适合自己的饮食管理目标。 -
减少复杂的营养知识学习成本。 - 通过直观反馈调整饮食。 -
独立完成基本记录操作。

**Pain Points** - 不熟悉复杂的手机操作。 - 不容易理解专业营养术语。 -
面对大量营养数字时容易感到困惑。 - 担心饮食选择不当影响健康。

**Design Opportunities** - 减少不必要的操作步骤。 -
使用清晰的视觉层级和简单语言。 - 将复杂营养信息转化为直观反馈。 -
提供容易理解的设备操作引导。

## 1.7 User Journey

### Scenario: Daily Meal Preparation and Dietary Tracking

  ------------------------------------------------------------------------------------
  阶段              用户行为             用户问题                 产品机会
  ----------------- -------------------- ------------------------ --------------------
  Before Cooking    选择食材、计划饮食   不确定食材是否适合       提供食物营养信息

  During            称量和处理食材       手动记录麻烦             智能称重与 AI 识别
  Preparation                                                     

  Food Recognition  查看识别结果         AI 可能识别错误          用户确认和编辑

  Nutrition         查看营养信息         难以理解营养数字         重点指标与风险信息
  Analysis                                                        

  Meal Recording    确认实际摄入         备餐量不等于实际摄入量   记录实际摄入

  Daily Review      回顾饮食记录         难以发现饮食模式         日记与趋势分析
  ------------------------------------------------------------------------------------

**核心体验机会：**
将原本分散的食物识别、重量记录、营养查询和饮食回顾整合为连续的低负担体验。

## 1.8 Jobs to Be Done

**Functional Jobs** -
当我选择食物时，我希望快速了解它的营养信息，以便判断是否适合我的饮食管理目标。 -
当我准备食物时，我希望更方便地记录食材和重量，以减少手动输入。 -
当我完成一餐时，我希望知道实际摄入了多少营养，而不只是准备了多少食物。 -
当我回顾饮食时，我希望看到容易理解的营养反馈，以便调整之后的饮食选择。

**Emotional Jobs** - 我希望在饮食选择时减少不确定感。 -
我希望能够更有信心地管理日常饮食。 -
我不希望健康管理变成一件复杂、令人疲惫的事情。

**Social Jobs** - 我希望能够向家人解释自己的饮食管理情况。 -
在需要时，我希望能够更清楚地整理饮食信息，方便与专业人员沟通。

## 1.9 Stakeholder Analysis

  ----------------------------------------------------------------------------------
  Stakeholder             Role                    Product Relationship
  ----------------------- ----------------------- ----------------------------------
  Patients                Primary Users           使用产品进行饮食记录和管理

  Family Members          Supporting Stakeholders 可能参与购买、设置和日常协助

  Doctors / Nutritionists Professional Knowledge  提供专业知识参考和未来内容支持
                          Stakeholders            

  Product Team            Product & Design        负责体验、策略和产品迭代

  AI System               Recognition & Analysis  辅助食物识别、信息解释和建议生成

  Nutrition Database      Data Foundation         提供结构化食物与营养数据

  Smart Scale             Data Collection Device  辅助获取食材重量
  ----------------------------------------------------------------------------------

医生和营养师是专业知识支持角色，并非当前产品已经建立的合作伙伴，也不是当前主要消费者。

------------------------------------------------------------------------

# 02. Product Positioning

## 2.1 Core User Problem

胆结石患者在日常饮食管理中，不仅需要了解食物的营养信息，还需要判断自己实际摄入了多少，以及这些摄入量是否符合个人饮食管理目标。

现有记录方式通常要求用户手动搜索、估算和输入食物信息，操作成本较高；而单纯提供营养数据库或食物热量，也难以直接帮助用户完成日常饮食决策。

**核心问题：**

用户缺少一种低负担、容易理解的方式，将日常食物摄入转化为可追踪、可理解的营养信息。

## 2.2 Target Users

**Primary Users**

需要持续关注饮食摄入、希望改善饮食管理体验的胆结石患者。

**Secondary Users**

可能协助患者购买、设置或使用设备的家庭成员。

**Future Users**

具有其他慢性疾病或长期营养管理需求的人群。

## 2.3 Product Positioning Statement

Gall Companion 是一款面向胆结石患者的 AI 饮食管理产品。

它结合移动应用、智能称重和 AI
食物识别，帮助用户更轻松地记录实际食物摄入，理解关键营养指标，并将营养数据转化为日常饮食管理参考。

与传统依赖手动输入的饮食记录工具相比，Gall Companion
更关注实际摄入量的采集、确认和分析，以及面向胆结石饮食管理场景的信息组织。

## 2.4 Value Proposition

**For Patients**

降低饮食记录负担，让日常饮食管理更容易理解和坚持。

**For Daily Food Management**

将食物识别、重量记录、营养分析和饮食回顾整合为连续体验。

**For Long-term Product Development**

通过结构化营养数据和可扩展的饮食管理规则，为未来其他慢性疾病营养管理场景提供基础。

## 2.5 Core Value Proposition

**Know what you eat. Understand what it means.**

记录真实摄入，理解营养信息，让饮食管理更简单。

## 2.6 Product Differentiation

Gall Companion 的差异化不只是使用 AI
识别食物，而是建立从实际食物采集到营养理解的完整链路。

  Differentiation              Description
  ---------------------------- ------------------------------------------
  Actual Intake Tracking       关注实际摄入，而不只是食材计划或食物估算
  AI-assisted Recognition      使用 AI 辅助识别食物，减少手动输入
  Smart Weighing               通过智能称重辅助获取食材重量
  Disease-oriented Nutrition   围绕胆结石饮食管理组织关键营养指标
  Explainable Guidance         将营养数据转化为用户容易理解的反馈

------------------------------------------------------------------------

# 03. Product Strategy

## 3.1 Product Principles

### Principle 01 --- Actual Intake First

产品关注用户实际摄入，而不是简单记录准备过或计划过的食物。

### Principle 02 --- Reduce Logging Friction

尽量减少手动搜索、输入和估算，让记录过程自然融入日常饮食行为。

### Principle 03 --- AI Assists, Users Confirm

AI 提供识别候选结果和辅助分析，用户确认后的信息才进入正式营养记录。

### Principle 04 --- Data Before Interpretation

营养分析必须建立在可靠的食物和营养数据基础上。AI 不应凭空生成营养数值。

### Principle 05 --- Simple and Understandable

专业营养信息应转化为用户容易理解的内容，避免增加不必要的认知负担。

### Principle 06 --- Expandable but Focused

产品架构支持未来扩展，但当前版本只解决最核心的胆结石饮食管理问题。

## 3.2 Core Product Ecosystem

Gall Companion 由三个主要部分组成：

**Mobile App**

负责用户交互、食物记录、营养信息展示、日记管理和饮食反馈。

**Smart Scale**

负责辅助获取食材重量，降低用户手动估算和输入的负担。

**AI System**

负责食物识别、候选信息生成、内容解释和辅助建议。

三者通过结构化数据连接，形成完整的饮食记录体验。

## 3.3 App and Smart Scale Strategy

### App-first Strategy

Gall Companion 的移动应用可以独立使用，不要求用户必须购买或连接智能秤。

App 支持通过手机拍照进行食物识别和记录，作为 MVP 的基本采集路径。

### Smart Scale as an Enhanced Experience

智能秤是产品差异化的重要体验入口。

它能够辅助用户获取更准确的食材重量，并与 AI
识别结合，减少饮食记录过程中的手动操作。

### Current Development Status

-   移动应用中的 Smart Scale 当前为 **Simulation Mode**。
-   实体硬件原型已完成 3D 打印，并进行了 Arduino 连接。
-   当前 App 不应被描述为已经完成真实智能秤硬件连接。
-   真实设备通信、数据同步及完整交互仍需进一步验证。

## 3.4 AI and Nutrition Data Strategy

产品采用 AI 与结构化营养数据库协作的方式。

  System                  Responsibility
  ----------------------- ------------------------------------------
  AI Recognition          识别食物并生成候选食材信息
  User Confirmation       确认或编辑食材名称、重量及数量
  Nutrition Database      提供结构化营养数据
  Nutrition Calculation   根据确认后的食材与实际重量计算营养摄入
  AI Explanation          将营养分析结果转化为容易理解的解释和建议

**核心原则：** AI
负责识别和解释，结构化营养数据负责提供数值依据，用户负责确认实际记录。

未经用户确认的 AI
识别结果不能计入正式营养总量。营养数据库来源、数据质量、单位换算和计算逻辑需要可追溯；如缺少可靠数据，应提示数据不足，不得让
AI 补造数值。

## 3.5 Core Experience Loop

**Capture → Recognize → Confirm → Analyze → Record → Review**

1.  **Capture：** 通过智能秤或手机拍照采集食物信息。
2.  **Recognize：** AI 识别候选食材。
3.  **Confirm：** 用户确认或编辑食材信息和重量。
4.  **Analyze：** 根据确认后的食材和营养数据进行计算。
5.  **Record：** 将实际摄入信息保存到 Diary。
6.  **Review：** 用户查看每日饮食和营养情况。

社区和专业服务不是这一核心价值闭环的必要步骤。

## 3.6 Product Information Architecture

当前底部导航采用五个主要入口：

  Navigation   Responsibility
  ------------ --------------------------------------
  Home         今日饮食概览、关键营养信息和快捷入口
  Diary        饮食记录、历史数据和营养回顾
  Scan         食物识别、称重和记录入口
  Community    用户交流与健康内容
  Profile      用户资料、健康目标和设置

社区入口可以作为产品体验的一部分，但完整社区运营和社交功能不属于当前 MVP
的核心交付范围。

## 3.7 Nutrition Management Strategy

产品根据不同健康管理目标，使用不同的营养指标组合。

### Current MVP --- Gallstone Management

重点展示：

  Nutrient / Metric   Purpose
  ------------------- ------------------------------------------
  Fat                 了解脂肪摄入情况
  Saturated Fat       关注饱和脂肪摄入
  Cholesterol         关注胆固醇摄入
  Risk                提供基于实际摄入及适用规则的饮食风险参考

Risk 应基于用户已经确认的实际摄入数据，以及经过审慎验证的营养规则。

Risk
是饮食管理参考，不是医学诊断、疾病风险预测或胆结石发作预测。对于数据不足或规则不适用的情况，应明确显示信息不足，例如
**"Not enough information"**，而不是强行给出风险结论。

### Future Expansion

  Health Goal           Potential Nutrition Focus
  --------------------- -----------------------------------
  Diabetes Management   Carbohydrates, Sugar, Fiber
  High Blood Lipids     Saturated Fat, Cholesterol, Fiber
  Weight Management     Calories, Protein, Fat

未来可以通过可配置的营养指标与规则扩展支持不同健康目标。

------------------------------------------------------------------------

# 04. Experience & AI Workflow

## 4.1 Core User Scenario

**Scenario: Preparing and Recording a Meal**

用户准备一餐食物，希望快速了解食材的重量和营养信息，并将最终实际摄入记录下来。

### Step 1 --- Capture Food

用户使用智能秤或手机拍照采集食物。智能秤在当前 App 中为模拟采集体验。

### Step 2 --- AI Recognition

AI 分析图像，生成可能的食材识别结果。

### Step 3 --- User Confirmation

用户确认识别结果，并可以修改食材名称、重量和数量。识别结果在确认之前只是候选信息。

### Step 4 --- Nutrition Analysis

系统根据用户确认的食材信息和营养数据库，计算对应的营养数据。

### Step 5 --- Actual Intake Confirmation

用户根据实际食用情况确认摄入记录。备餐量、称重总量或计划份量不能自动等同于用户最终摄入量。

### Step 6 --- Diary Update

系统将确认后的实际摄入数据保存到 Diary，并更新每日营养概览。

## 4.2 Service Blueprint

  ------------------------------------------------------------------------------------------------------
  Layer       Capture        Recognition    Confirmation   Analysis               Recording
  ----------- -------------- -------------- -------------- ---------------------- ----------------------
  User        拍摄或称重     查看识别结果   确认和编辑     查看营养分析           确认摄入
  Actions                                                                         

  App         Scan           Recognition    Ingredient     Nutrition Summary      Diary
  Interface                  Result         Editor                                

  AI System   接收图像       生成候选食材   提供识别辅助   生成解释和建议         不直接修改已确认记录

  Data System 保存原始输入   暂存候选数据   保存确认数据   查询营养数据库并计算   更新摄入记录

  Device      Smart Scale /  ---            ---            ---                    ---
              Phone Camera                                                        
  ------------------------------------------------------------------------------------------------------

### Service Design Principles

-   AI 识别结果不能自动成为正式摄入数据。
-   用户确认是数据进入营养计算的必要条件。
-   计划食材不应被自动计入实际摄入。
-   记录流程应支持修改、取消和重新确认。
-   智能秤不可用时，用户仍能通过手机完成核心记录流程。

## 4.3 Food Data and Intake Logic

产品必须明确区分计划数据、实际食材数据和最终摄入数据。

### CookingPlan

代表用户计划使用的食材和数量。

用途： - 提前规划食材。 - 查看计划食材信息。 - 作为备餐参考。

CookingPlan 不代表用户已经实际摄入的食物，不得直接计入正式营养总量。

### IngredientList

代表用户实际称重或编辑确认后的食材信息。

用途： - 保存实际食材。 - 记录真实重量。 - 作为营养计算的数据依据。

IngredientList
记录的是食材层级的实际数据，不自动代表用户吃下了全部食材。

### Actual Intake

代表用户最终实际食用的部分。

系统需要基于用户确认的实际摄入情况更新
Diary。若一份备餐被分成多份、多人食用或分多次食用，应以用户确认的实际食用份量为准。

**Data Rule**

**CookingPlan ≠ IngredientList ≠ Actual Intake**

计划数据、实际食材数据和最终摄入数据必须保持清晰的数据边界。

### Nutrition Accounting Rule

正式营养总量仅统计用户确认的实际摄入（Confirmed Consumption）。

以下数据不得直接计入正式营养总量： - Pending 状态的数据。 -
未经用户确认的 AI 候选结果。 - CookingPlan 中的计划食材和计划数量。 -
已称重但尚未确认实际食用份量的食材。

营养计算应基于已确认的食材、可靠营养数据、单位换算和用户确认的实际摄入份量。

## 4.4 Scan Entry Logic

Free Scan 不应强制用户创建 CookingSession。

用户完成扫描后，可以根据当前使用场景： 1. 将结果关联到已有
CookingSession。 2. 将结果暂存，稍后处理。 3. 直接确认并创建饮食记录。

这样可以支持临时食物扫描、备餐过程和直接记录等不同使用场景。

## 4.5 AI Safety and Reliability

AI 在产品中承担辅助角色，而不是独立的医学判断角色。

**Recognition Rules** - AI 输出候选食材。 - 用户必须确认识别结果。 -
识别不准确时允许修改。 - 未确认数据不得进入正式营养统计。

**Nutrition Rules** - 营养数值应来自结构化营养数据库。 -
计算应基于确认后的食材和重量。 - 不应将计划食材当作实际摄入。 - 不应将
AI 生成的解释当作医学事实。 -
数据缺失或匹配不可靠时，应提示用户，而不是生成看似精确的数值。

**Risk Rules** - Risk 必须基于确认后的实际摄入。 -
规则应有可靠的营养学或医学依据，并记录适用范围。 -
信息不足时应明确提示。 - 不提供疾病诊断或发作预测。 -
不应暗示单一食物或单餐结果可以独立判断患者的医学风险。

------------------------------------------------------------------------

# 05. Feature Strategy & Scope

## 5.1 Feature Architecture

产品功能围绕五个主要模块组织。

### Home

-   今日饮食概览。
-   关键营养指标。
-   今日饮食进度。
-   快捷扫描入口。
-   饮食管理反馈。

### Diary

-   每日饮食记录。
-   餐次管理。
-   食物详情。
-   营养信息。
-   历史记录回顾。

### Scan

-   手机拍照。
-   智能秤模拟采集。
-   AI 食物识别。
-   食材确认与编辑。
-   重量管理。
-   营养分析。
-   记录保存。

### Community

-   社区内容展示。
-   用户交流入口。
-   健康知识内容入口。

Community V1
可作为精选内容与收藏入口；完整社区互动和运营能力后置，不属于核心 MVP
交付要求。

### Profile

-   用户基本信息。
-   健康目标。
-   饮食偏好。
-   基础设置。

## 5.2 Feature Prioritization

### P0 --- Core MVP

直接支持核心价值闭环的功能。

  Feature                   Purpose
  ------------------------- ------------------------
  Food Capture              支持手机拍照采集
  AI Food Recognition       降低食物录入负担
  Ingredient Confirmation   确保食材信息可靠
  Weight Editing            支持实际重量确认
  Nutrition Calculation     计算确认食材的营养数据
  Nutrition Summary         展示核心营养指标
  Actual Intake Recording   保存用户实际摄入
  Diary                     查看和管理饮食记录

### P1 --- Enhanced Experience

增强体验和使用便利性，但不应阻碍核心 MVP 闭环。

  Feature                  Purpose
  ------------------------ ----------------------------
  Smart Scale Simulation   验证智能称重交互
  CookingPlan              支持计划食材管理
  CookingSession           支持连续备餐场景
  Daily Nutrition Review   提供每日营养回顾
  Personalized Guidance    提供基于用户目标的辅助建议
  Profile Settings         管理基础用户信息

### P2 --- Future Expansion

需要更多产品验证或技术支持的功能。

  Feature                           Purpose
  --------------------------------- --------------------------
  Real Smart Scale Integration      实现真实硬件连接
  Advanced Device Management        完整设备管理
  Community Interaction             完整社区互动体系
  Professional Content System       系统化专业内容支持
  Long-term Nutrition Trends        长期营养趋势分析
  Multi-condition Nutrition Rules   支持多种慢性疾病营养规则
  Professional Collaboration        未来专业人员协作能力

## 5.3 MVP Scope

### MVP Core Question

**用户能否以较低操作负担，完成食物采集、确认、营养分析和实际摄入记录？**

### In Scope

-   手机拍照采集。
-   AI 食物识别。
-   用户确认和编辑。
-   食材重量管理。
-   核心营养数据计算。
-   Fat、Saturated Fat、Cholesterol 和 Risk 展示。
-   实际摄入确认。
-   Diary 记录和回顾。
-   智能秤以 Simulation Mode 验证交互体验。

### Out of Scope

以下能力不作为当前 MVP 的交付要求：

-   完整真实硬件通信与设备管理。
-   完整社区运营和社交系统。
-   在线医生咨询和诊疗服务。
-   医生工作台。
-   医学诊断与疾病发作预测。
-   完整多慢病营养管理平台。
-   复杂的长期健康预测模型。

账号、网络配对、设备管理等基础设施能力，应根据真实产品运行和测试需要安排，不应仅因为它们属于完整产品形态，就全部列为核心价值验证的
Must-have。

## 5.4 Key Prioritization Decisions

**Decision 01 --- App-first, Smart Scale-enhanced**

用户不应必须购买智能秤才能使用产品。手机拍照保证基本使用路径，智能秤负责增强体验。

**Decision 02 --- Actual Intake over Planned Intake**

产品关注真实摄入，而不是简单统计计划或准备过的食物。

**Decision 03 --- User Confirmation over Automatic AI Output**

AI 识别结果必须经过用户确认，才能进入正式营养统计。

**Decision 04 --- Core Nutrition over General Nutrition**

MVP
优先展示与胆结石饮食管理相关的关键营养指标，不需要同时呈现所有营养数据。

**Decision 05 --- Core Workflow over Ecosystem Expansion**

先验证饮食记录和营养理解的核心价值，再扩展社区、专业服务和多慢病管理。

**Decision 06 --- Structured Data over AI-generated Numbers**

营养数值必须有可靠数据来源，AI 负责识别和解释，不负责凭空生成营养数值。

------------------------------------------------------------------------

# 06. MVP & Validation

## 6.1 MVP Hypotheses

当前产品需要验证的核心假设：

  Hypothesis                       Validation Question
  -------------------------------- --------------------------------------
  H1 --- Recognition               AI 识别能否减少用户手动输入？
  H2 --- Confirmation              用户是否能够理解并完成识别结果确认？
  H3 --- Actual Intake             用户能否区分备餐重量和实际摄入量？
  H4 --- Nutrition Understanding   核心营养指标是否容易理解？
  H5 --- Recording Experience      完整记录流程是否足够简单？
  H6 --- Smart Scale Value         智能称重是否能进一步降低记录负担？
  H7 --- Continued Use             用户是否愿意在日常生活中持续使用？

## 6.2 Validation Strategy

### Usability Testing

重点观察： - 用户能否顺利完成食物采集。 - 用户是否理解 AI 识别结果。 -
用户能否修改错误的识别信息。 - 用户是否理解实际摄入确认。 -
用户能否找到营养分析和 Diary 记录。

### Workflow Testing

重点验证： - AI 候选数据是否与正式记录分离。 - CookingPlan 和
IngredientList 是否保持独立。 - Free Scan 是否支持不同入口和记录方式。 -
实际摄入确认后，营养数据是否正确更新。 -
Pending、未确认候选和计划数据是否被排除在正式营养总量之外。

### Concept Validation

重点验证： - 用户是否理解核心营养指标。 -
用户是否认为营养分析对日常饮食选择有帮助。 -
智能秤是否能够提供比手机单独记录更低负担的体验。 -
不同数字熟练度用户是否都能完成基本操作。

### Fake Door Test

对于尚未开发的未来功能，可以通过概念入口或意向测试了解用户兴趣，例如： -
真实智能秤连接。 - 长期营养趋势。 - 专业营养内容。 - 社区支持。

Fake Door Test
只能用于了解兴趣和初步需求，不能直接证明用户会长期使用或愿意付费。

## 6.3 Success Metrics

MVP 评估应围绕核心体验质量，而不是单纯追求功能数量。

  ----------------------------------------------------------------------------
  Dimension               Metric                  What It Measures
  ----------------------- ----------------------- ----------------------------
  Usability               Task Completion Rate    用户能否完成核心任务

  Efficiency              Time on Task            完成记录所需时间

  Recognition             Recognition Correction  AI 识别结果需要修改的程度
                          Rate                    

  Data Reliability        Confirmation Error Rate 用户确认后的数据错误情况

  Workflow                Recording Completion    用户完成完整记录流程的比例
                          Rate                    

  Comprehension           Nutrition Understanding 用户是否理解营养分析结果

  Experience              Perceived Logging       用户主观感受到的记录负担
                          Effort                  

  Adoption                Repeated Usage          用户是否愿意持续使用
  ----------------------------------------------------------------------------

具体目标值应在建立测试基线后确定，不预先编造未经验证的成功阈值。

## 6.4 Expected MVP Outcome

MVP
的目标不是立即建立完整的慢病管理生态，而是验证一条可用、可信且低负担的饮食管理链路：

**Capture → Recognize → Confirm → Analyze → Record → Review**

当用户能够通过这一流程准确记录实际摄入、理解关键营养指标，并从中获得有价值的饮食管理参考时，Gall
Companion 才建立了继续扩展的产品基础。

------------------------------------------------------------------------

# 07. Product Experience & Design Direction

本章记录项目交接材料中仍然有效的体验与设计约束。它们用于指导产品界面与交互实现，不应替代独立的
DESIGN.md 设计规范。

## 7.1 Experience Principles

-   **Actual Intake First：** 让实际摄入成为记录与营养分析的核心。
-   **Low-friction Interaction：**
    减少烹饪过程中不必要的手机操作和重复输入。
-   **Clear Confirmation：** 清楚区分 AI 候选、待确认和已确认数据。
-   **Accessible Information：**
    为不同数字熟练度用户提供清晰层级、直观反馈和低学习成本操作。
-   **Calm Health Communication：**
    避免制造恐惧，不使用未经验证的医学判断或夸大风险的表达。
-   **Progressive Disclosure：**
    优先呈现当前决策所需的信息，将复杂细节放在需要时再展开。

## 7.2 Current Visual Direction

当前视觉方向以成熟、克制、清晰的 Nordic-inspired 设计语言为主：

-   安静、简洁、编辑感、精准。
-   通过充足留白和清晰网格建立层级。
-   使用克制的几何形态与圆角。
-   避免过度装饰、过度可爱或幼稚的表现。
-   不新增颜色，不扩展辅助色板。
-   视觉面积比例保持 **黄色 \> Teal \> 黑色/灰色**。
-   黑色与灰色主要用于文字、线条和少量结构对比，不作为大面积主背景。

### Current Brand Tokens

  Token            Value       Usage
  ---------------- ----------- ------------------------
  Yellow           `#FED415`   主品牌色与重点视觉区域
  Teal             `#6DACAA`   小面积辅助强调
  Canvas           `#F7F9FC`   浅色页面底色
  Primary Text     `#272831`   主要文字
  Secondary Text   `#626570`   次级文字
  Hover Yellow     `#F0C500`   黄色交互状态
  Success          `#5FC756`   成功状态
  Warning          `#FDA014`   提醒状态
  Error            `#E14535`   错误状态
  Focus Ring       `#287B8A`   键盘焦点状态

**Typography** - English: SF Pro Text - Chinese: PingFang SC

### Reference Governance

-   2026-12-28 之后确认的成熟、克制视觉方向覆盖早期较活泼的视觉表达。
-   Duonote 仅用于参考页面布局与构图，不作为色彩或整体视觉风格参考。
-   FlavorFlow Dribbble 参考已明确排除，不得用于后续视觉建议。
-   早期视觉参考不得覆盖当前品牌 token 和最新设计约束。

## 7.3 Information Architecture

当前主要导航：

**Home / Diary / Scan / Community / Profile**

导航职责以 3.6 节为准。Community
作为产品体验入口保留，但不应因此扩大当前 MVP 的核心范围。

## 7.4 Design System and Figma Workflow

项目设计系统与展示文件位于 Gall Companion 项目目录下：

-   Project root: `~/Projects/Gall-Companion`
-   Authority design document: `~/Projects/Gall-Companion/DESIGN.md`
-   Design system: `~/Projects/Gall-Companion/design-system`

当前已确认的工作状态： - Design System 已建立，包含
Foundations、Basic、Composition 与 Business 组件层级。 - 组件 Showcase
已形成可用于设计检查的展示环境。 - 原始
`design-system/showcase/index.html` 已改为 standalone；用户已确认可在
Safari 正常打开、原有交互可用，并可导入 Figma 形成可编辑图层。 - 该
standalone Showcase 是当前 Figma 视觉编辑的基础文件。 - 后续目标是在
Figma 中迭代设计系统和组件视觉，再将明确的修改增量同步回本地代码。 -
不应为了视觉更新而整体重生成产品或覆盖既有生产组件。

### Design Workflow Constraints

1.  先检查现有 DESIGN.md、tokens 和组件，再提出修改。
2.  设计系统任务使用 OpenCode 时，必须加载并应用 UIUXPro skill 与 Taste
    skill；任一不可用时必须明确报告，不得默默跳过。
3.  以现有组件和 token 为基础做增量修改，不擅自创建新色板。
4.  不覆盖 Legacy、Demo、Backup 等历史目录。
5.  不执行 `git reset`、`git clean` 等破坏性操作，不自动 commit。
6.  修改后应进行 Safari 与 Figma 导入验证，并检查原有交互是否回归。

------------------------------------------------------------------------

# 08. Project Status & Delivery Boundaries

本章用于区分产品策略、设计原型、模拟能力与真实实现状态。状态描述应随着项目验证结果更新。

## 8.1 Product and Prototype Status

  -----------------------------------------------------------------------------------------------
  Area                    Current Status                         Documentation Rule
  ----------------------- -------------------------------------- --------------------------------
  Product Strategy        已形成 V2.2 策略内容，本手册整合为     可描述为当前策略基线
                          V2.3                                   

  Product Rules           核心数据边界与确认规则已明确           作为设计和实现约束

  Information             五个主要导航入口已明确                 可作为当前 IA 基线
  Architecture                                                   

  Design System           已建立并持续迭代                       以 DESIGN.md 与本地组件实现为准

  Showcase HTML           Standalone 版本已通过用户实际 Safari   可描述为已验证的设计工具工作流
                          与 Figma 导入验证                      

  Smart Scale in App      Simulation Mode                        不得描述为 App 已连接真实设备

  Physical Hardware       已 3D 打印并进行 Arduino 连接          仅说明硬件原型进展，不等于 App
  Prototype                                                      集成完成

  Real Device             尚待进一步验证                         列为后续工作
  Communication                                                  

  Nutrition Rule          需要可靠营养依据与适用范围验证         不得宣称已具备临床验证
  Validation                                                     

  Community               导航与概念入口存在；完整互动能力后置   不得描述为完整社区服务已上线
  -----------------------------------------------------------------------------------------------

## 8.2 Product, Prototype and Technical Claims

对外展示或作品集描述时，必须区分：

-   **Designed：** 已完成设计方案或交互定义。
-   **Prototyped：** 已制作可交互原型或模拟流程。
-   **Implemented：** 已在本地产品代码中实现。
-   **Tested：** 已通过明确的测试方式验证。
-   **Integrated：** 已与真实外部系统或硬件完成集成。

例如，智能秤实体原型完成 3D 打印并连接 Arduino，不代表 App
已经实现真实设备通信。App 中的智能秤流程仍应标注 **Simulation
Mode**，直到真实集成经过验证。

## 8.3 Project File and Change Safety

-   项目根目录：`~/Projects/Gall-Companion`
-   设计系统目录：`~/Projects/Gall-Companion/design-system`
-   权威设计规范：项目根目录下的 `DESIGN.md`
-   当前 Showcase：`design-system/showcase/index.html`

后续工作应优先使用现有项目文件，避免重复建立平行版本。修改前检查文件状态与影响范围；不得擅自覆盖旧
Demo、Legacy、Backup 或其他历史资产。

## 8.4 Portfolio Positioning

Gall Companion 是用户的主要 UX / Product Design
作品集项目之一。作品集定位为：

**Human-Centered AI Product Designer**

案例重点应展示： - User Research & Problem Discovery - Product Strategy
& Information Architecture - UX / Interaction Design - AI Workflow &
Prototyping - Evaluation & Iteration

作品集应呈现 UX 基础与 AI
产品思维，突出用户问题、关键设计决策、数据边界、AI
人机协作和验证过程；不需要将项目包装成过度复杂的 PM
文档，也不能夸大尚未实现的技术能力或研究结论。

------------------------------------------------------------------------

# 09. Product Rules & Constraints

## 9.1 Core Business Rules

### OQ-01 --- Nutrition Display

当前 MVP 重点展示： - Fat - Saturated Fat - Cholesterol - Risk

Risk 必须基于用户确认的实际摄入数据及经过验证的规则。

### OQ-02 --- Data Separation

-   `CookingPlan` = 计划备餐食材与数量。
-   `IngredientList` = 实际称重或编辑确认后的食材。
-   `Actual Intake` = 用户最终确认的实际摄入。

计划食材不得自动计入实际营养总量。食材称重结果也不能自动等同于最终摄入量。

### OQ-03 --- Free Scan

Free Scan 可以： - 进入已有 CookingSession。 - 暂存扫描结果。 -
直接创建饮食记录。

不得强制用户创建 CookingSession。

## 9.2 Confirmation and Nutrition Accounting

正式营养总量仅统计 **Confirmed Consumption**。

-   AI candidate：候选数据，不计入正式总量。
-   Pending：待确认数据，不计入正式总量。
-   CookingPlan：计划数据，不计入正式总量。
-   Confirmed Ingredient：确认的食材数据，可用于后续实际摄入确认与计算。
-   Confirmed Consumption：用户确认的实际摄入数据，计入正式营养总量。

用户确认识别结果，并不自动代表用户吃下了全部食材。实际食用比例或份量仍需单独确认。

## 9.3 Risk and Health Communication

-   Risk 是饮食管理参考，不是诊断。
-   不预测胆结石发作。
-   不输出没有可靠依据的风险结论。
-   信息不足时显示 **"Not enough information"**。
-   不将 AI 解释包装成医学事实。
-   不暗示产品可以替代医生或营养师的专业判断。

## 9.4 Product Constraints

-   App 必须支持独立使用。
-   手机拍照是 MVP 的基本采集路径。
-   Smart Scale 在 App 中保持 Simulation Mode。
-   AI 识别结果必须经过用户确认。
-   营养数值来自结构化营养数据。
-   Risk 不得被描述为疾病诊断或发作预测。
-   社区不是当前 MVP 的核心价值闭环。
-   医生和营养师是专业知识支持角色，不代表已建立合作关系。
-   用户研究结论必须保留小样本探索性研究的边界。

------------------------------------------------------------------------

# 10. Strategic Roadmap

  ----------------------------------------------------------------------------------------
  Stage                   Focus                   Product Direction
  ----------------------- ----------------------- ----------------------------------------
  Stage 1 --- MVP         Core Dietary Tracking   验证采集、确认、营养分析和实际摄入记录

  Stage 2 --- Enhanced    Smart Scale Integration 验证真实硬件连接和低负担称重体验
  Experience                                      

  Stage 3 --- Engagement  Long-term Dietary       扩展饮食趋势、个性化建议和内容支持
                          Management              

  Stage 4 --- Expansion   Chronic Disease         探索其他慢性疾病营养管理场景
                          Nutrition               
  ----------------------------------------------------------------------------------------

### Stage Gates

进入下一阶段前，应根据当前阶段的验证结果做决策，而不是仅按功能清单推进。

-   **Stage 1 → Stage 2：**
    核心记录流程可用，用户能够理解确认和实际摄入概念。
-   **Stage 2 → Stage 3：** 真实硬件采集与 App
    数据同步经过测试，且相较手机路径确实改善体验。
-   **Stage 3 → Stage 4：**
    长期使用价值和营养规则配置方式得到验证，具备扩展到新目标的依据。

------------------------------------------------------------------------

# 11. Open Questions & Validation Dependencies

以下事项需要在后续研究、数据验证或工程实现中进一步确认，不应在策略文档中预设结论：

1.  **Nutrition Data Source：**
    采用哪些结构化营养数据库，如何处理不同来源的数据差异、单位、烹饪状态和缺失值？
2.  **Risk Rule Governance：** 胆结石饮食 Risk
    的规则依据、适用人群、阈值来源和更新机制是什么？
3.  **Actual Intake Interaction：**
    如何让用户低负担地确认实际食用比例、剩余食物和多人分食情况？
4.  **Recognition Reliability：**
    不同食材、混合菜肴、烹饪方式和拍摄条件下的识别准确性如何评估？
5.  **Smart Scale Integration：** 实体硬件与 App
    的通信协议、重量稳定性、异常处理和同步体验如何验证？
6.  **Accessibility：**
    如何进一步验证低数字熟练度用户是否能独立完成核心任务？
7.  **Privacy and Data Handling：**
    食物图像、健康相关资料和饮食记录的保存、授权、删除与安全机制如何设计？
8.  **Long-term Engagement：**
    用户是否愿意持续记录，持续使用的价值来自何处？

------------------------------------------------------------------------

# 12. Final Product Strategy

Gall Companion 从胆结石患者的日常饮食管理问题切入，通过 AI
食物识别、智能称重和结构化营养数据，降低实际摄入记录的负担。

产品的核心不是单纯记录用户吃了什么，而是帮助用户更准确地了解自己实际摄入了什么，以及这些营养信息对日常饮食管理意味着什么。

产品坚持 App-first
的使用策略，以手机拍照保证基本采集路径，以智能秤增强重量采集体验；通过
AI
生成候选信息、用户确认、结构化营养数据计算和实际摄入确认，建立可信的数据闭环。

通过先验证核心记录闭环，再逐步扩展智能硬件、个性化营养管理和其他慢性疾病场景，Gall
Companion 希望建立一个以真实摄入数据为基础、以用户理解为导向的 AI
饮食管理产品。

**Core Experience Loop**

**Capture → Recognize → Confirm → Analyze → Record → Review**

**Core Value Proposition**

**Know what you eat. Understand what it means.**

------------------------------------------------------------------------

## Appendix A --- Terminology

  Term                    Definition
  ----------------------- ------------------------------------------------------------
  CookingPlan             用户计划使用的食材与数量，不代表实际准备或摄入
  CookingSession          一次连续备餐或食物准备过程的上下文
  IngredientList          实际称重或编辑确认后的食材信息
  AI Candidate            AI 识别生成、尚未由用户确认的候选数据
  Pending                 等待用户处理或确认的数据状态
  Confirmed Ingredient    用户已确认的食材信息
  Actual Intake           用户最终确认实际食用的食物份量
  Confirmed Consumption   已确认的实际摄入数据，可计入正式营养总量
  Free Scan               不要求用户预先创建 CookingSession 的扫描入口
  Simulation Mode         用于验证交互流程的模拟设备状态，不代表真实硬件连接
  Risk                    基于确认摄入数据与适用规则提供的饮食管理参考，不是医学诊断

## Appendix B --- Non-negotiable Product Rules

1.  **AI recognition is a candidate, not a confirmed record.**
2.  **Only Confirmed Consumption contributes to official nutrition
    totals.**
3.  **CookingPlan is not IngredientList.**
4.  **IngredientList is not Actual Intake.**
5.  **Actual intake requires user confirmation of consumed portions.**
6.  **Nutrition values must come from structured, traceable data.**
7.  **Risk is informational, not diagnostic or predictive.**
8.  **Insufficient information must remain insufficient; do not
    fabricate certainty.**
9.  **The App must remain usable without a Smart Scale.**
10. **The Smart Scale in the current App remains Simulation Mode until
    real integration is verified.**
11. **Community and professional services are not required for the core
    MVP loop.**
12. **Research findings must retain their exploratory and sample-size
    limitations.**
