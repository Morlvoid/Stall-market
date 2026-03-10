# Supabase 配置指南

## 1. 创建 Supabase 项目

1. 访问 [Supabase 官网](https://supabase.com/) 并注册/登录账号
2. 点击 "New Project" 创建新项目
3. 填写项目名称（例如：stall-market）
4. 选择一个地区（建议选择离你最近的地区）
5. 设置数据库密码（请设置一个强密码）
6. 点击 "Create Project" 按钮

## 2. 创建 stalls 表

项目创建完成后，按照以下步骤创建 stalls 表：

1. 在左侧导航栏中点击 "Database"
2. 点击 "New Table" 按钮
3. 填写表名：`stalls`
4. 添加以下字段：

| 字段名 | 类型 | 说明 | 默认值 |
|-------|------|------|--------|
| id | int8 | 主键，自增 | 自动生成 |
| created_at | timestamp | 投稿时间 | `now()` |
| email | text | 投稿人邮箱 | - |
| name | text | 摊位名称 | - |
| description | text | 摊位介绍 | - |
| link | text | 网站链接 | - |
| tags | text[] | 标签数组 | `'{}'` |
| is_published | boolean | 是否已发布 | `false` |
| reviewed_at | timestamp | 审核时间 | - |

5. 点击 "Save" 按钮创建表

## 3. 启用 Row Level Security (RLS)

1. 在 stalls 表的设置页面，找到 "Row Level Security" 部分
2. 点击 "Enable RLS" 按钮

## 4. 设置 RLS 策略

1. 点击 "New Policy" 按钮
2. 为 "所有人可读 is_published = true 的记录" 创建策略：
   - 策略名称：`Enable read access for published stalls`
   - 允许的操作：`SELECT`
   - 目标角色：`authenticated` 和 `anon`
   - 条件：`(is_published = true)`

3. 为 "仅服务端 API 可插入和更新记录" 创建策略：
   - 策略名称：`Enable write access for service role`
   - 允许的操作：`INSERT`, `UPDATE`, `DELETE`
   - 目标角色：`service_role`
   - 条件：`true`

## 5. 获取环境变量

在 Supabase 项目设置中，找到 "API" 部分，获取以下环境变量：

- `SUPABASE_URL`：你的 Supabase API URL
- `SUPABASE_SERVICE_KEY`：你的 Supabase 服务端密钥

## 6. 配置 Vercel 环境变量

在 Vercel 项目的设置页面，添加以下环境变量：

- `SUPABASE_URL`：从 Supabase 获取的 API URL
- `SUPABASE_SERVICE_KEY`：从 Supabase 获取的服务端密钥

## 7. 测试数据库连接

部署项目后，可以通过访问首页和投稿页面来测试数据库连接是否正常。