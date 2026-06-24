# OpenSpec - 仿B站视频网站前端项目

## 1. 产品概述

仿B站视频分享平台前端，提供视频浏览、播放、互动、上传等核心功能，采用Vue3+Vite技术栈，视觉风格完全对标B站PC网页。

## 2. 技术架构

### 2.1 技术栈
| 层级 | 技术 | 版本 |
|------|------|------|
| 框架 | Vue | 3.x |
| 构建工具 | Vite | 6.x |
| 状态管理 | Pinia | 2.x |
| UI组件 | Element Plus | 2.x |
| 路由 | Vue Router | 4.x |
| CSS预处理器 | SCSS | - |
| 图标 | Element Plus Icons | - |

### 2.2 架构设计

```mermaid
graph TD
    A[用户] --> B[Vue Router]
    B --> C[Layout组件]
    C --> D[页面组件]
    D --> E[业务组件]
    D --> F[UI组件]
    D --> G[Pinia Store]
    G --> H[Mock API]
    E --> I[VideoPlayer]
    E --> J[Danmaku]
    E --> K[Comment]
```

### 2.3 目录结构

```
src/
├── components/          # 通用组件
│   ├── VideoCard.vue
│   ├── VideoPlayer.vue
│   ├── Danmaku.vue
│   ├── Comment.vue
│   └── Uploader.vue
├── views/               # 页面视图
│   ├── Home.vue
│   ├── VideoPlay.vue
│   ├── Upload.vue
│   ├── Profile.vue
│   ├── Search.vue
│   ├── Login.vue
│   └── Register.vue
├── stores/              # Pinia状态管理
│   ├── user.ts
│   ├── video.ts
│   └── comment.ts
├── router/              # 路由配置
│   └── index.ts
├── mock/                # Mock数据
│   ├── videos.ts
│   ├── users.ts
│   └── comments.ts
├── utils/               # 工具函数
│   └── index.ts
├── styles/              # 全局样式
│   └── index.scss
├── App.vue
└── main.ts
```

## 3. 页面与功能定义

### 3.1 页面列表

| 页面路径 | 页面名称 | 核心模块 |
|----------|----------|----------|
| `/` | 首页 | 分区导航、信息流、视频卡片 |
| `/video/:id` | 视频播放页 | 播放器、弹幕、评论、互动按钮 |
| `/upload` | 上传发布页 | 视频上传、表单填写、预览 |
| `/profile/:id` | 个人空间 | 用户信息、投稿视频、收藏夹 |
| `/search` | 搜索页 | 搜索框、结果列表、筛选 |
| `/login` | 登录页 | 账号密码登录、扫码登录 |
| `/register` | 注册页 | 账号注册、验证码验证 |

### 3.2 首页

| 模块 | 功能描述 |
|------|----------|
| 顶部导航 | Logo、搜索框、分区菜单、登录入口 |
| 分区导航 | 热门、番剧、国创、音乐、游戏等分区标签 |
| 视频信息流 | 瀑布流视频卡片，包含封面、标题、UP主、播放量、时间 |
| 右侧推荐 | 热门视频排行、直播入口 |

### 3.3 视频播放页

| 模块 | 功能描述 |
|------|----------|
| 播放器 | 视频播放、进度条、音量、全屏、画质切换 |
| 弹幕层 | 弹幕显示、弹幕开关、弹幕设置 |
| 视频信息 | 标题、UP主信息、播放量、发布时间 |
| 互动区 | 点赞、投币、收藏、转发按钮及数量 |
| 评论区 | 评论列表、评论输入、回复、点赞 |

### 3.4 上传发布页

| 模块 | 功能描述 |
|------|----------|
| 视频上传 | 拖拽上传、文件选择、上传进度 |
| 封面上传 | 封面图片上传、裁剪 |
| 表单填写 | 标题、分区选择、标签、简介 |
| 预览提交 | 视频预览、发布按钮 |

### 3.5 个人空间

| 模块 | 功能描述 |
|------|----------|
| 用户信息 | 头像、昵称、简介、粉丝数、关注数 |
| 投稿视频 | 用户发布的视频列表 |
| 收藏夹 | 用户收藏的视频 |
| 设置 | 账号设置入口 |

### 3.6 搜索页

| 模块 | 功能描述 |
|------|----------|
| 搜索框 | 关键词输入、搜索历史 |
| 筛选条件 | 分区、排序方式筛选 |
| 结果列表 | 视频卡片列表展示 |

### 3.7 登录注册页

| 模块 | 功能描述 |
|------|----------|
| 登录 | 手机号/邮箱登录、密码登录 |
| 注册 | 账号注册、验证码、密码设置 |

## 4. 数据模型

### 4.1 用户模型

| 字段 | 类型 | 描述 |
|------|------|------|
| id | string | 用户ID |
| username | string | 用户名 |
| avatar | string | 头像URL |
| signature | string | 个人签名 |
| followers | number | 粉丝数 |
| following | number | 关注数 |
| likes | number | 获赞数 |

### 4.2 视频模型

| 字段 | 类型 | 描述 |
|------|------|------|
| id | string | 视频ID |
| title | string | 标题 |
| cover | string | 封面URL |
| duration | string | 时长 |
| uploader | object | UP主信息 |
| viewCount | number | 播放量 |
| likeCount | number | 点赞数 |
| coinCount | number | 投币数 |
| favoriteCount | number | 收藏数 |
| shareCount | number | 分享数 |
| pubDate | string | 发布时间 |
| tags | array | 标签列表 |
| category | string | 分区 |

### 4.3 评论模型

| 字段 | 类型 | 描述 |
|------|------|------|
| id | string | 评论ID |
| videoId | string | 视频ID |
| user | object | 用户信息 |
| content | string | 评论内容 |
| likeCount | number | 点赞数 |
| replyCount | number | 回复数 |
| pubDate | string | 发布时间 |
| replies | array | 回复列表 |

## 5. 路由定义

| 路由 | 组件 | 说明 |
|------|------|------|
| `/` | Home | 首页 |
| `/video/:id` | VideoPlay | 视频播放 |
| `/upload` | Upload | 上传发布 |
| `/profile/:id` | Profile | 个人空间 |
| `/search` | Search | 搜索页 |
| `/login` | Login | 登录 |
| `/register` | Register | 注册 |

## 6. 状态管理

### 6.1 User Store

| 状态 | 类型 | 描述 |
|------|------|------|
| user | object | 当前用户信息 |
| isLoggedIn | boolean | 登录状态 |
| token | string | 登录令牌 |

| 方法 | 描述 |
|------|------|
| login | 登录 |
| logout | 退出登录 |
| register | 注册 |

### 6.2 Video Store

| 状态 | 类型 | 描述 |
|------|------|------|
| videos | array | 视频列表 |
| currentVideo | object | 当前播放视频 |
| categories | array | 分区列表 |

| 方法 | 描述 |
|------|------|
| getVideos | 获取视频列表 |
| getVideoById | 根据ID获取视频 |
| likeVideo | 点赞视频 |
| coinVideo | 投币 |
| favoriteVideo | 收藏 |

### 6.3 Comment Store

| 状态 | 类型 | 描述 |
|------|------|------|
| comments | array | 评论列表 |

| 方法 | 描述 |
|------|------|
| getComments | 获取评论 |
| addComment | 添加评论 |
| likeComment | 点赞评论 |

## 7. UI设计规范

### 7.1 颜色方案

| 颜色 | 用途 |
|------|------|
| #FB7299 | 主色调（粉色） |
| #FFFFFF | 背景色 |
| #18191C | 深色背景 |
| #9499A0 | 文字辅助色 |
| #F4F4F4 | 卡片背景 |

### 7.2 字体规范

| 类型 | 字号 | 字重 |
|------|------|------|
| 标题 | 18px | 600 |
| 正文 | 14px | 400 |
| 辅助文字 | 12px | 400 |

### 7.3 布局规范

| 元素 | 规范 |
|------|------|
| 卡片 | 圆角8px，阴影 |
| 按钮 | 圆角4px，hover效果 |
| 间距 | 16px基准间距 |

## 8. 约束条件

1. 所有数据使用Mock模拟，无需后端
2. 视觉风格必须完全对标B站PC网页
3. 所有交互功能完整实现
4. 响应式设计适配不同屏幕
5. TypeScript类型定义完整

## 9. 验收标准

1. 页面路由配置正确，可正常跳转
2. 视频播放功能正常，弹幕显示正常
3. 评论系统完整，支持点赞回复
4. 登录注册功能正常，状态持久化
5. 上传发布流程完整
6. 个人空间展示正确
7. 搜索功能正常
8. 响应式布局适配
9. Lint检查通过
