# 美容院管理系统 - 部署指南

## 1. 系统概述

美容院管理系统是一个全栈Web应用程序，具有以下功能：
- 访问密码保护
- 安全问题验证（童年伙伴是谁？答案：林湧钦）
- Excel客户数据导入
- 实时数据同步
- 预约管理功能
- 响应式设计（支持手机和电脑端）

## 2. 技术栈

- **前端**: React 18 + TypeScript + Vite
- **UI组件库**: Radix UI + Tailwind CSS
- **状态管理**: React Context API
- **后端**: Supabase (PostgreSQL)
- **实时功能**: Supabase Realtime
- **Excel处理**: xlsx库

## 3. 部署前准备

### 3.1 系统要求
- Node.js 18+ 
- npm 或 yarn
- Supabase 账户

### 3.2 获取代码
```bash
# 下载代码包
unzip beauty-salon-system-updated.zip
cd my-project-master
```

## 4. 本地开发环境部署

### 4.1 安装依赖
```bash
npm install
```

### 4.2 配置环境变量
创建 `.env` 文件：
```env
# Supabase 配置
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_public_key

# 示例（请替换为您的实际值）
# VITE_SUPABASE_URL=https://your-project.supabase.co
# VITE_SUPABASE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

### 4.3 启动开发服务器
```bash
npm run dev
```
应用将在 `http://localhost:5173` 上运行

### 4.4 构建生产版本
```bash
npm run build
```
构建后的文件将位于 `dist` 目录

## 5. Supabase 数据库配置

### 5.1 创建 Supabase 项目
1. 访问 [Supabase 官网](https://supabase.com/)
2. 创建新项目
3. 记录 Project URL 和 Public API Key

### 5.2 创建数据库表
在 Supabase SQL 编辑器中执行以下 SQL 语句：

```sql
-- 创建客户表
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  customerId TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 创建预约表
CREATE TABLE IF NOT EXISTS reservations (
  id TEXT PRIMARY KEY,
  customerName TEXT NOT NULL,
  customerId TEXT NOT NULL,
  customerPhone TEXT,
  registrar TEXT NOT NULL,
  reservationDate DATE NOT NULL,
  reservationTime TIME NOT NULL,
  notes TEXT,
  createdAt TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- 为预约表创建索引以提高查询性能
CREATE INDEX IF NOT EXISTS idx_reservations_date ON reservations(reservationDate);
CREATE INDEX IF NOT EXISTS idx_reservations_customer ON reservations(customerId);
```

### 5.3 配置实时功能
确保在 Supabase 仪表板中启用了 Realtime 功能。

## 6. 生产环境部署

### 6.1 部署到 Vercel（推荐）

#### 6.1.1 准备工作
1. 创建 Vercel 账户
2. 安装 Vercel CLI（可选）：`npm i -g vercel`

#### 6.1.2 部署步骤
1. 访问 [Vercel 仪表板](https://vercel.com/dashboard)
2. 点击 "New Project"
3. 连接您的 GitHub/GitLab/Bitbucket 账户
4. 选择包含项目代码的仓库
5. 在项目设置中添加环境变量：
   - `VITE_SUPABASE_URL`: 您的 Supabase 项目 URL
   - `VITE_SUPABASE_KEY`: 您的 Supabase 公钥
6. 点击 "Deploy"

#### 6.1.3 自定义配置
在项目根目录创建 `vercel.json` 文件：
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/"
    }
  ]
}
```

### 6.2 部署到 Netlify

#### 6.2.1 部署步骤
1. 访问 [Netlify 仪表板](https://app.netlify.com/)
2. 点击 "New site from Git"
3. 选择您的 Git 提供商并授权
4. 选择您的仓库
5. 在构建设置中：
   - 构建命令：`npm run build`
   - 发布目录：`dist`
6. 在环境变量部分添加：
   - `VITE_SUPABASE_URL`: 您的 Supabase 项目 URL
   - `VITE_SUPABASE_KEY`: 您的 Supabase 公钥
7. 点击 "Deploy site"

### 6.3 部署到其他平台

对于其他静态托管服务：
1. 运行 `npm run build` 生成生产构建
2. 上传 `dist` 目录中的文件到您的托管服务
3. 配置环境变量或在构建时注入 Supabase 凭证
4. 确保配置了适当的重写规则以支持客户端路由

## 7. 环境变量配置

### 7.1 必需的环境变量
- `VITE_SUPABASE_URL`: Supabase 项目 URL
- `VITE_SUPABASE_KEY`: Supabase 公钥

### 7.2 环境变量示例
```env
# 开发环境
VITE_SUPABASE_URL=https://your-dev-project.supabase.co
VITE_SUPABASE_KEY=your_dev_public_key

# 生产环境
VITE_SUPABASE_URL=https://your-prod-project.supabase.co
VITE_SUPABASE_KEY=your_prod_public_key
```

## 8. 安全配置

### 8.1 访问控制
- 系统默认密码：`beauty123`
- 安全问题：我的童年伙伴是谁？
- 安全答案：林湧钦

### 8.2 CORS 配置
在 Supabase 仪表板中配置 CORS：
- 允许的来源：您的应用 URL（如 `https://yourdomain.com`）
- 允许的 Headers：`Content-Type`, `Authorization`, `apikey`
- 允许的 Methods：`GET`, `POST`, `PUT`, `DELETE`, `PATCH`, `HEAD`

### 8.3 API 密钥安全
- 不要在客户端代码中硬编码 API 密钥
- 使用环境变量管理敏感信息
- 定期轮换 API 密钥

## 9. 数据同步机制

### 9.1 实时同步
系统使用 Supabase Realtime 功能实现数据同步：
- 所有客户端连接到相同的 Supabase 项目
- 数据库变更通过 WebSocket 实时推送到所有连接的客户端
- 确保移动端和桌面端数据一致性

### 9.2 Excel 上传同步
- Excel 文件上传后，数据通过 `addCustomersBatch` 函数批量同步到数据库
- 使用 `upsert` 操作避免重复数据
- 所有设备立即收到数据更新

## 10. 故障排除

### 10.1 常见问题

#### 问题：无法连接到 Supabase
**解决方案**：
1. 检查 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_KEY` 是否正确
2. 确认 CORS 设置包含您的应用域名
3. 验证网络连接

#### 问题：数据不同步
**解决方案**：
1. 确认所有客户端使用相同的 Supabase 项目
2. 检查实时功能是否在 Supabase 仪表板中启用
3. 验证数据库表名与代码中的表名匹配

#### 问题：Excel 上传失败
**解决方案**：
1. 确认文件格式为 .xlsx 或 .xls
2. 检查文件是否包含必需的 "姓名" 和 "客人编号" 列
3. 验证文件未损坏

### 10.2 日志和监控
- 检查浏览器控制台以获取错误信息
- 在 Supabase 仪表板中查看数据库日志
- 监控 API 请求和响应

## 11. 维护和更新

### 11.1 定期维护
- 监控数据库性能
- 检查并更新依赖包
- 备份重要数据
- 轮换 API 密钥

### 11.2 功能扩展
系统架构支持以下扩展：
- 添加新的数据表
- 集成支付功能
- 添加员工管理功能
- 实现更复杂的预约规则

## 12. 支持和文档

如需进一步支持，请参考以下资源：
- 本部署指南
- Supabase 官方文档
- React 官方文档
- 项目中的 README.md 文件

---

**注意**：在生产环境中部署前，请确保已正确配置安全设置，并测试所有功能。
