# Dragon Cloud Homepage

> Dragon Cloud 企业级云计算服务官网，基于 Next.js 构建，面向中文市场展示云产品、行业解决方案与合作伙伴生态。

## 技术栈

| 类别 | 技术 |
|------|------|
| 框架 | Next.js (App Router) |
| 语言 | TypeScript (strict) |
| 图标 | lucide-react |
| 样式 | 原生 CSS（CSS 变量驱动） |
| 代码规范 | ESLint + Next.js Core Web Vitals |

## 项目结构

```
project1/
├── app/
│   ├── globals.css        # 全局样式（配色、布局、动画、响应式）
│   ├── layout.tsx         # 根布局（metadata + HTML 结构）
│   └── page.tsx           # 首页（所有页面模块）
├── public/
│   └── assets/
│       └── hero-dragon-cloud.png   # Hero 区背景图
├── package.json
├── next.config.mjs
├── tsconfig.json
└── eslint.config.mjs
```

## 页面模块

首页由以下区块组成：

1. **导航栏** — 品牌 Logo（SVG 龙形图标）、8 个导航链接、搜索/语言/登录/注册操作、移动端汉堡菜单
2. **Hero 区** — 3 张轮播幻灯片（云服务器 / AI 智算 / 安全边缘），6.5 秒自动切换；SVG 龙飞行动画层、标题逐字浮现动画、核心能力标签、CTA 按钮、右侧控制台面板
3. **产品矩阵** — 10 类产品（热门/计算/容器/存储/网络/数据库/大数据/安全/CDN/AI），5 列网格布局
4. **免费试用** — 4 款产品试用卡（ECS / OSS / RDS / Serverless）
5. **定价** — 3 种计费模式（按量付费 / 包年包月 / 企业合约）
6. **行业解决方案** — 7 个行业方案（AI/制造/企业/互联网/游戏/视频/政企），Tab 切换展示详情与指标
7. **客户案例** — 3 家客户评价与业务成果
8. **基础设施与合规** — 全球节点地图 + 4 项合规认证（ISO 27001 / 等保三级 / 可信云 / 隐私保护）
9. **资源中心** — 3 条动态、文档与指南
10. **合作伙伴** — 3 类生态合作（渠道/技术/服务）
11. **CTA 行动条** — 免费试用 + 联系架构师
12. **页脚** — 品牌 + 4 列链接（产品/方案/支持/信任）

## 设计特点

- **配色体系**：CSS 变量驱动（墨色主色、蔚蓝品牌色、青色/翡翠色/火焰色点缀）
- **动画效果**：Hero 图片漂移、龙身流光、龙眼脉冲、能量点轨迹、标题逐字浮现
- **响应式断点**：1180px / 1080px / 820px / 560px 四级适配
- **无障碍**：尊重 `prefers-reduced-motion`，自动关闭所有动画；完整的 ARIA 标注

## 快速开始

### 环境要求

- Node.js 18+
- npm 9+

### 安装与运行

```bash
# 克隆仓库
git clone https://github.com/SimonWu555/Dragon-Cloud.git
cd Dragon-Cloud

# 安装依赖
npm install

# 启动开发服务器
npm run dev
```

浏览器访问 http://localhost:3000 查看页面。

### 其他命令

```bash
# 生产构建
npm run build

# 启动生产服务
npm start

# 代码检查
npm run lint
```

## License

Private
