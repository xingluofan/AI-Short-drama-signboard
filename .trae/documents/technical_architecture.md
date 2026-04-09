## 1. 架构设计
```mermaid
graph TD
    A["Frontend (Vue3 + Vite)"] --> B["Vue Router (页面路由)"]
    A --> C["Data Layer (JS 配置文件)"]
    C --> D["src/data/current-project.js"]
    C --> E["src/data/projects/{项目名}/characters.js"]
    C --> F["src/data/projects/{项目名}/storyboard.js"]
    A --> G["Static Assets (public/)"]
    G --> H["public/image/{项目名}/"]
    G --> I["public/video/{项目名}/"]
```

## 2. 技术说明
- **前端框架**: Vue3 (Composition API, `<script setup>`)，极简且高性能。
- **构建工具**: Vite，提供极速的冷启动和热更新 (HMR)。
- **路由管理**: Vue Router 4，管理 Dashboard、Assets 和 Storyboard 的切换。
- **样式方案**: Tailwind CSS，高度定制化的原子 CSS 框架，支持暗黑模式和自定义科技风调色板。
- **图标库**: Lucide Vue，提供一致、现代的线框图标。
- **部署平台**: Vercel，纯前端静态托管，自动从 Git 仓库构建和部署。
- **状态与数据管理**: 采用原生的 ES Module 导出配置，通过响应式 `ref` 和 `computed` 在组件内流转数据，无需引入复杂的 Pinia。

## 3. 路由定义
| 路由 | 目的 |
|-------|---------|
| `/` | 默认重定向至 Dashboard。 |
| `/dashboard` | 控制台面板，通过解析数据展示当前项目的全局进度、资产统计和近期更新。 |
| `/assets` | 图片资产查看，包含角色库 (A0, B0) 及换装图 (A1-A9)、场景 (S1, S2) 等可视化。 |
| `/storyboard` | 分镜剧本查看，展示包含镜头编号、时间范围、时长、资产标签、AI提示词和剧本描述的完整列表。 |

## 4. API Definitions
此项目为纯静态应用，无需后端服务，所有“API”均由本地静态 JS 文件提供。
```typescript
// characters.js
export interface CharacterAsset {
  id: string; // 例如 'A', 'B' 或 'S'
  name: string; // 角色或场景名称
  base?: string; // 基础立绘编号 'A0'
  outfits?: string[]; // 换装图编号数组 ['A1', 'A2', 'A9']
  scenes?: string[]; // 场景图编号数组 ['S1', 'S2']
}

// storyboard.js
export interface StoryboardShot {
  shotId: string; // 镜头编号 "1-1"
  timeRange: string; // 时间范围 "0s-3s"
  duration: number; // 时长(秒) 3
  assets: string[]; // 涉及资产 ["A1", "B2", "S1"]
  aiPrompt: string; // AI 视频生成提示词
  description: string; // 当前分镜剧本描述
  status: 'pending' | 'completed'; // 镜头完成状态，便于 Dashboard 计算进度
  videoUrl?: string; // 视频路径 "/video/project-name/1-1.mp4"
}
```

## 5. 目录结构设计
```text
src/
├── assets/                  # 样式文件、全局 CSS (Tailwind 等)
├── components/              # 抽离的复用组件（如卡片、侧边栏、发光进度条等）
├── data/                    # 静态数据管理
│   ├── current-project.js   # 指定当前处于激活状态的项目
│   └── projects/{项目名}/   # 多项目独立配置
│       ├── characters.js    # 图片资产配置
│       └── storyboard.js    # 分镜剧本数据
├── pages/
│   ├── Dashboard.vue        # 控制台面板
│   ├── Assets.vue           # 图片资产查看
│   └── Storyboard.vue       # 分镜剧本查看
├── router/                  # Vue Router 实例配置
├── App.vue                  # 根组件
└── main.js                  # 入口文件
public/
├── image/{项目名}/           # 存放角色与场景图片 (如 A0.png, A1.png, S1.png)
└── video/{项目名}/           # 存放生成的视频资产 (如 1-1.mp4)
```

## 6. 数据模型设计 (静态示例)
```javascript
// src/data/current-project.js
export const currentProject = "cyber-drama-01";

// src/data/projects/cyber-drama-01/characters.js
export const characters = [
  { id: 'A', name: '男主 (Kael)', base: 'A0', outfits: ['A1', 'A2', 'A3'] },
  { id: 'B', name: '女主 (Lyra)', base: 'B0', outfits: ['B1', 'B2'] },
  { id: 'S', name: '场景环境', scenes: ['S1', 'S2', 'S3'] }
];

// src/data/projects/cyber-drama-01/storyboard.js
export const storyboard = [
  {
    shotId: "1-1",
    timeRange: "0s-3s",
    duration: 3,
    assets: ["A1", "S1"],
    aiPrompt: "A futuristic city street, raining, neon lights, 4k, cinematic lighting",
    description: "男主在雨中走过赛博朋克街道，环顾四周的霓虹灯牌",
    status: "completed",
    videoUrl: "/video/cyber-drama-01/1-1.mp4"
  }
];
```