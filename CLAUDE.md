# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

Bilibili (B站) PC端克隆 — 纯前端视频分享平台，无后端，所有数据为 mock 数据。视觉目标是复刻 Bilibili PC 网页端体验。

## Commands

- `npm run dev` — 启动 Vite 开发服务器 (默认 localhost:5173)
- `npm run build` — TypeScript 类型检查 + Vite 生产构建
- `npm run check` — 仅 TypeScript 类型检查 (vue-tsc)
- `npm run lint` — ESLint 检查
- `npm run lint:fix` — ESLint 自动修复

## Architecture

### Tech Stack
Vue 3.4 + TypeScript 5.3 + Vite 5 + Pinia 2 + Vue Router 4 + Element Plus 2 + SCSS + Tailwind CSS 3.4

### Data Layer (无后端)
所有数据在 `src/mock/` 中以静态数组管理，直接 mutation，无 API 调用：
- `mock/users.ts` — 6 个预设用户，密码统一为 `"123456"`
- `mock/videos.ts` — 12 个预设视频，含分类/搜索辅助函数
- `mock/comments.ts` — 评论/回复 CRUD 辅助函数

### State Management
三个 Pinia store，均使用 Composition API 风格 (`defineStore` + setup function)：
- `stores/user.ts` — 登录状态、localStorage 持久化
- `stores/video.ts` — 视频列表、分类筛选、互动操作 (点赞/投币/收藏/分享)
- `stores/comment.ts` — 评论列表、回复

### Routing
7 条路由，全部懒加载。无路由守卫。详见 `src/router/index.ts`。

### Styling
- 主要样式方案：**scoped SCSS**，BEM 风格嵌套选择器
- 全局样式变量/mixin/工具类在 `styles/index.scss`（`$primary-color: #FB7299` 等）
- Tailwind CSS 已配置但几乎未使用；`lib/utils.ts` 的 `cn()` 函数无人引用
- Element Plus 全量引入但未实际使用其组件

### Icons
使用 `lucide-vue-next`，`TopNav` 通过 `iconMap` 将 mock 数据中的图标名映射到实际组件。

### Path Alias
`@` → `./src`（vite.config.ts + tsconfig.json 双重配置）

## Code Conventions

- `<script setup lang="ts">` + Composition API
- Props 使用 TypeScript 泛型 `defineProps<{}>()`
- 每个页面独立引入 `TopNav`，无共享布局组件
- `VideoPlay.vue` 的 `<script>` 块为压缩单行代码（AI 生成）
- `pages/HomePage.vue` 是空壳，实际首页为 `views/Home.vue`

## Key Files

- `spec.md` — 完整产品规格说明（中文）
- `tasks.md` — 任务分解（T1-T12），全部 pending 状态
- `styles/index.scss` — SCSS 变量、mixin (`flex-center`, `flex-between`, `ellipsis`)、全局工具类 (`.bili-btn`, `.bili-card`, `.bili-avatar`)
- `utils/index.ts` — 数字格式化（万/亿）、相对时间、时长、防抖/节流

## Current Limitations

- TypeScript strict mode 关闭，多处使用 `any` 类型
- 视频播放器为模拟实现（显示封面图，无 `<video>` 元素）
- 弹幕为 CSS 动画实现，数据硬编码
- 上传/个人页无登录守卫
