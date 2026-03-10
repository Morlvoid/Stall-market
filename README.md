# 摆摊网站

一个展示创意摊位的网站，使用 Next.js、Supabase 和 Vercel 构建。

## 技术栈

- **前端**：React + Next.js
- **部署**：Vercel（免费，自动 HTTPS，全球 CDN）
- **后端 API**：Next.js API Routes
- **数据库**：Supabase（PostgreSQL）
- **验证码**：Google reCAPTCHA v3 或 hCaptcha

## 项目结构

```
stall-market/
├── app/
│   ├── api/
│   │   └── stalls/       # API 路由
│   │       └── route.js
│   ├── submit/           # 投稿页面
│   │   └── page.js
│   ├── layout.js         # 布局文件
│   ├── page.js           # 首页
│   └── globals.css       # 全局样式
├── lib/                  # 工具库
├── .env.local            # 环境变量（本地开发）
├── next.config.js        # Next.js 配置
├── package.json          # 依赖管理
├── postcss.config.js     # PostCSS 配置
├── tailwind.config.js    # Tailwind CSS 配置
├── SUPABASE_SETUP.md     # Supabase 配置指南
└── README.md             # 项目说明
```

## 功能特性

1. **首页**：展示已发布的摊位，网格布局，每个卡片显示摊位名称、简介、标签和链接。
2. **投稿页面**：表单提交新摊位，包含邮箱、摊位名称、简介、链接和标签字段。
3. **API 路由**：
   - GET /api/stalls：获取已发布的摊位列表
   - POST /api/stalls：提交新摊位（需要验证码验证）
   - PUT /api/stalls：更新摊位状态（用于审核）
4. **安全性**：
   - 人机验证（reCAPTCHA）
   - 数据校验
   - Supabase RLS 策略保护

## 快速开始

### 1. 安装依赖

```bash
npm install
```

### 2. 配置 Supabase

按照 `SUPABASE_SETUP.md` 文件中的步骤创建 Supabase 项目和配置数据库。

### 3. 配置环境变量

在 `.env.local` 文件中填入你的 Supabase 项目信息：

```
SUPABASE_URL=你的 Supabase API URL
SUPABASE_SERVICE_KEY=你的 Supabase 服务端密钥
```

### 4. 本地开发

```bash
npm run dev
```

访问 http://localhost:3000 查看网站。

### 5. 部署到 Vercel

1. 登录 Vercel 账号
2. 点击 "New Project"
3. 选择你的 Git 仓库
4. 在环境变量设置中添加：
   - SUPABASE_URL
   - SUPABASE_SERVICE_KEY
5. 点击 "Deploy" 按钮

## 后续扩展

- 增加 GitHub 登录，让用户管理自己的摊位
- 添加用户投稿历史页面
- 增加审核通知（邮件通知审核结果）
- 实现管理员后台更完善（批量操作、数据统计）