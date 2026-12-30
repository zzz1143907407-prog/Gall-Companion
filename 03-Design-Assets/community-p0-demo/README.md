# Gall Companion — Community P0 交互原型（独立副本）

本目录是 `../gall-companion-demo.html` 的**独立修改副本**，仅扩展 Community 模块的 P0 功能；原始 Demo、其他一级模块和 `figma-export/` 均未修改。

## 预览方式

### 方式一：直接打开（推荐）

双击 `community-p0-demo/index.html`，或在浏览器中打开该文件。

- 首次打开仍会进入原有 Onboarding；完成引导后进入 Home，再点底部「社区」。
- 不建议在同一个浏览器标签中同时打开原 Demo 和本副本；本副本使用独立的 `localStorage` key：`gall-companion-community-p0-v1`，不会覆盖原 Demo 数据。

### 方式二：本地静态服务器

```bash
cd ~/Projects/Gall-Companion/community-p0-demo
python3 -m http.server 8765
# 浏览器访问 http://127.0.0.1:8765/index.html
```

## 本轮范围（P0）

- **社区首页**：推荐 / 患者交流 / 专业科普 三个分类；顶部「+ 发布」与发布提示卡；患者动态卡（头像、昵称、身份标签、时间、内容类型、正文、图片、话题、点赞数、评论数）；原专业文章卡与收藏保留。
- **发布动态**：正文输入、本地图片选择（最多 4 张）与模拟图片、图片移除、内容类型单选、话题多选、空内容校验、成功反馈、取消返回。
- **动态详情**：发布者信息、完整正文、图片、话题、点赞/取消点赞、评论列表与空状态、发表评论及计数同步。
- **用户个人主页**：头像、昵称、身份标签、简介、发布动态数、获赞数（按动态实时统计）、该用户动态列表。
- **保留**：Home 健康内容入口、文章详情页、Profile「我的收藏」中的专业文章入口与收藏功能。

## 数据与状态

全部为本地 Mock Data，无后端、无真实账号：

- `state.users[]`：`id / name / avatar / role(patient|doctor|nutritionist) / bio`；`postCount`、`likeCount` 由动态派生。
- `state.posts[]`：`id / userId / content / images[] / category / topics[] / createdAt / likeCount / commentCount / likedByCurrentUser`。
- `state.comments[]`：`id / postId / userId / content / createdAt`。
- `state.communityTab`：当前社区分类。
- 运行时草稿：`postDraft`（发布草稿）、`commentDrafts`（各动态评论输入草稿），不持久化。
- 所有页面共用同一份 `state`，通过现有 `save()` 持久化到 `localStorage`；刷新后发布、点赞、评论结果保留。

## 未实现（按本轮要求排除）

关注/取消关注、粉丝列表、动态收藏、消息通知、私信、评论回复体系、用户搜索、推荐算法、内容审核、注册登录、真实后端与数据库、医生身份认证、运营后台。

## 与原始 Demo 的差异

- 仅修改本目录 `index.html` 中的 Community 相关样式、Mock 数据、状态迁移、路由分支和渲染/交互函数；其他模块逻辑未改动。
- 社区页与文章详情页移除了「V1.0 只读 / V2.0 开放」说明，改为原型演示说明。
- `localStorage` key 改为 `gall-companion-community-p0-v1`。
- 新增一个空 data-URI favicon，避免本地打开时 favicon 404 控制台错误。

## UI UX Pro Max Skill

本机未安装 `ui-ux-pro-max` Skill。经用户确认，本轮**未使用该 Skill**，沿用现有 Gall Companion 设计规范与低保真规则实现。

## 已知限制

- 全部数据为模拟数据，仅用于演示交互闭环。
- 本地图片会被压缩为 JPEG dataURL 存入 `localStorage`；浏览器存储空间不足时可能保存失败（原型未做配额提示）。
- 无浏览器 history 集成，返回仍使用页面内返回箭头（与原 Demo 一致）。
- 参考图与内容不构成医疗建议。
