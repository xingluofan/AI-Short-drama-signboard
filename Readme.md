# AI 短剧制作工作台 (AI Short Drama Signboard)

一个基于 Vue 3 + Vite 构建的纯前端静态单机版工作台，专为 AI 短剧创作者设计。它采用了极致奢华的暗金科技风 (Luxury Dark Gold Theme) UI，提供多项目管理、资产可视化画廊、分镜剧本库和进度追踪等核心功能，帮助导演和创作者更高效地管理 AI 短剧的生产全流程。

## 短剧、漫剧创作爱好者vx群分享

<img src="./public/vxcode.jpg">

## ✨ 核心特性

- 📁 **多项目无缝切换**：通过纯静态 JS 配置文件驱动，支持在左侧导航栏一键切换不同短剧项目（如：天眼赌石、赛博短剧等），页面数据即时响应。
- 📊 **智能进度控制台 (Dashboard)**：自动读取项目配置与分镜剧本文件，实时计算出当前剧本集数完成度、总分镜数、已生成视频时长和资产储备量。
- 🖼️ **奢华资产画廊 (Assets)**：
  - 自动将角色基础卡、换装卡 (A1-A9)、场景卡 (S1-S13) 分类展示。
  - 支持 9:16 和 16:9 多种比例网格流排版，并带有精致的悬浮光效与水印底纹。
  - 带有大图沉浸式预览弹窗。
  - **Fallback 机制**：如果本地未放置对应的图片文件，系统会自动调用大模型接口生成对应风格的赛博朋克占位图，避免页面“开天窗”。
- 🎬 **分镜剧本库 (Storyboard)**：
  - 支持按集数（Episode 1, 2...）分页加载，避免单文件过大导致 AI 润色时超出上下文限制。
  - 移动端友好的抽屉式交互体验。
  - 优先展示 **AI 生成提示词 (Prompt)** 并支持一键复制，极大加速从剧本到 AI 视频的生成工作流。
- 📖 **内置使用手册 (Manual)**：提供详尽的计算规则说明、目录命名规范以及向大语言模型 (LLM) 提问的 Prompt 模板。

## 🛠️ 技术栈

- **框架**: Vue 3 (Composition API, `<script setup>`)
- **构建工具**: Vite 5
- **路由**: Vue Router 4
- **样式**: Tailwind CSS (自定义奢华暗金主题色)
- **图标**: Lucide Vue Next

## 📂 目录结构与数据驱动

系统**完全没有后端数据库**，所有项目数据均由 `src/data/` 目录下的静态 JS 配置文件驱动。

```text
src/
├── assets/                  # 样式文件、全局 CSS (Tailwind 等)
├── components/              # 抽离的复用组件
├── data/                    # 核心静态数据管理目录
│   ├── current-project.js   # 记录当前工作台激活的项目文件夹名称
│   └── projects/            # 存放多个短剧项目配置的目录
│       ├── {项目名A}/
│       │   ├── config.js    # 项目基础配置 (如预计总集数 expectedEpisodes)
│       │   ├── characters.js# 图片资产配置 (角色卡、换装卡、场景卡)
│       │   └── storyboards/ # 分集剧本库 (每一集一个 JS 文件)
│       │       ├── ep1.js
│       │       └── ep2.js
│       └── {项目名B}/
├── pages/                   # 各个核心功能页面 (Dashboard, Assets 等)
├── router/                  # Vue Router 实例配置
├── App.vue                  # 根组件 (侧边栏及布局)
└── main.ts                  # 入口文件

public/
├── image/{项目名}/           # 存放角色与场景原画图片 (例如: A0.png, S1.png)
└── video/{项目名}/           # 存放生成的短剧视频资产 (例如: S1E01_01.mp4)
```

## 🚀 快速开始

### 1. 安装依赖

确保您的环境中已安装 Node.js (推荐 v18+) 和 pnpm。

```bash
pnpm install
```

### 2. 启动开发服务器

```bash
pnpm run dev
```

打开浏览器访问终端中输出的地址 (通常是 `http://localhost:5173/`)。

### 3. 构建生产版本

```bash
pnpm run build
```

打包后的静态文件将输出至 `dist/` 目录。您可以将该目录部署到 Vercel、Netlify 或任何静态文件服务器上（由于是纯静态架构，部署至 Vercel 体验最佳，实现零配置托管）。

## 📝 如何新增和配置一个新短剧项目？

1. 在 `src/data/projects/` 目录下新建一个以项目名命名的文件夹（推荐使用英文或拼音，例如 `my-new-drama`）。
2. 在该文件夹下创建 `config.js`、`characters.js` 和 `storyboards/` 目录。
3. 参考内置项目（如 `tianyan-dushi`）的数据结构，填入您的角色设定和剧本信息。
4. 将对应的图片放置在 `public/image/my-new-drama/` 下，视频放置在 `public/video/my-new-drama/` 下。
5. （可选）修改 `src/data/current-project.js` 的默认指向，或者在页面左上角下拉菜单中直接点击切换即可。

详细的数据字段定义与向 AI 提问的最佳实践，请启动项目后查阅左侧菜单中的 **[使用手册]** 页面。

## 🎨 UI 风格设计规范

项目抛弃了常见的极简白或纯赛博朋克风，采用独具质感的 **Luxury Dark Gold Theme**：

- 背景：纯黑 `#000000`
- 主题色/点缀：奢华暗金 `#D4AF37`
- 文本与高亮：铂金白 `#E5E4E2`
- 组件质感：高对比度毛玻璃 (Glassmorphism) 与极其克制的细微亮边勾勒。
- 交互：全页面平滑淡入/上浮动效。

---

_Developed by Trae AI Agent._
