![仪表盘首页](image.png)
![管理页面](image-1.png)
![数据看板](image-2.png)

# HahaGinReactAdmin

> 一个纯 AI 驱动的现代管理系统前端，基于 React + TypeScript + Vite，采用「海洋青」玻璃拟态（Glassmorphism）主题。

项目定位为前后端分离架构中的前端部分（后端可由 Gin 等 Go 框架提供接口），当前前端使用 MockJS 生成模拟数据，可独立运行与预览。

## ✨ 功能特性

- **玻璃拟态 UI**：毛玻璃卡片、极光背景光球、噪点纹理、光标跟随光晕、卡片 3D 倾斜
- **海洋青主题**：以 `#0d9488`（teal）为主色，翡翠 / 青蓝渐变辅色
- **响应式布局**：自适应桌面与平板
- **8 个完整页面**，侧边栏菜单可切换：
  - 首页仪表盘（统计卡、趋势折线图、环形分布、系统监控、待办、通知、登录记录、操作动态）
  - 数据看板（迷你指标、柱状图、流量来源、全年转化率折线）
  - 用户管理（搜索 / 筛选 / 表格）
  - 角色管理（角色卡片 + 权限标签）
  - 菜单管理（可折叠递归菜单树）
  - 部门管理（组织架构树）
  - 操作日志（多条件筛选表格）
  - 系统设置（分区块表单 + 开关组件）
- **Mock 数据**：基于 MockJS，开箱即用无需后端

## 🛠 技术栈

| 分类 | 技术 |
|------|------|
| 框架 | React 19 + TypeScript |
| 构建 | Vite |
| 数据模拟 | MockJS |
| 样式 | 原生 CSS（CSS 变量 + 玻璃拟态） |
| 代码规范 | Oxlint |

## 📁 目录结构

```
src/
├── components/        # 通用组件（CountUp 数字滚动、CursorGlow 光标光晕）
├── hooks/             # 自定义 Hook（useTilt 卡片倾斜）
├── layouts/           # 布局（AdminLayout：Header + Sidebar）
├── pages/             # 页面
│   ├── Dashboard/     # 首页仪表盘
│   ├── Analytics/     # 数据看板
│   ├── Users/         # 用户管理
│   ├── Roles/         # 角色管理
│   ├── Menus/         # 菜单管理
│   ├── Departments/   # 部门管理
│   ├── Logs/          # 操作日志
│   └── Settings/      # 系统设置
├── mock/              # 模拟数据
├── styles/            # 共享样式（主题变量 / 玻璃卡 / 表格 / 表单 / 树）
└── utils/             # 工具函数（random 随机选择）
```

## 🚀 快速开始

### 环境要求

- Node.js 20.19+ 或 22.12+（Vite 8 要求）
- npm 10+

### 安装与运行

```bash
# 安装依赖
npm install

# 启动开发服务器（默认 http://localhost:5173）
npm run dev
```

### 可用脚本

| 命令 | 说明 |
|------|------|
| `npm run dev` | 启动开发服务器（HMR 热更新） |
| `npm run build` | 类型检查 + 生产构建，输出到 `dist/` |
| `npm run preview` | 本地预览生产构建产物 |
| `npm run lint` | Oxlint 代码检查 |

## 🎨 主题定制

主题色集中定义在 [`src/styles/shared.css`](src/styles/shared.css) 的 `:root` 中，修改以下变量即可全局换肤：

```css
:root {
  --primary: #0d9488;        /* 主色 */
  --primary-light: #2dd4bf;  /* 主色亮 */
  --primary-dark: #0f766e;   /* 主色暗 */
}
```

极光背景光球颜色位于 [`src/layouts/AdminLayout/index.css`](src/layouts/AdminLayout/index.css) 的 `.aurora-orb` 规则。

## 📝 备注

- 当前仓库仅含前端，数据由 MockJS 生成；接入真实后端时，将 `src/mock/` 下的数据替换为接口请求即可。
- 默认登录用户为「西柚」，员工姓名等均为虚构示例数据。

## 📄 License

MIT
