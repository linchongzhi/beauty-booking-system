# Supabase 配置和部署详细指南

## 1. Supabase 项目设置

### 1.1 创建 Supabase 项目
1. 访问 [Supabase 官网](https://supabase.com/)
2. 点击 "Start your project"
3. 创建新账户或登录现有账户
4. 填写项目信息：
   - 项目名称：美容院管理系统
   - 数据库密码：设置安全密码
   - 区域：选择靠近用户的区域
5. 点击 "Create new project"

### 1.2 获取项目凭证
1. 登录 Supabase 仪表板
2. 选择您的项目
3. 在左侧导航栏中点击 "Settings" → "API"
4. 记录以下信息：
   - **Project URL**: 以 `https://...supabase.co` 格式
   - **Public API Key**: 以 `eyJhbGciOi...` 开头的密钥

## 2. 数据库表结构设置

### 2.1 创建客户表
在 Supabase 仪表板中：
1. 点击左侧导航栏的 "Table Editor"
2. 点击 "New table"
3. 创建 `customers` 表，包含以下列：

| Column Name | Type | Default | Constraints |
|-------------|------|---------|-------------|
| id | text | | Primary Key |
| name | text | | Not null |
| phone | text | null | |
| customerId | text | | Not null |
| created_at | timestamp with time zone | `now()` | |

### 2.2 创建预约表
1. 点击 "New table"
2. 创建 `reservations` 表，包含以下列：

| Column Name | Type | Default | Constraints |
|-------------|------|---------|-------------|
| id | text | | Primary Key |
| customerName | text | | Not null |
| customerId | text | | Not null |
| customerPhone | text | null | |
| registrar | text | | Not null |
| reservationDate | date | | Not null |
| reservationTime | time | | Not null |
| notes | text | null | |
| createdAt | timestamp with time zone | `now()` | |

### 2.3 创建数据库索引
在 SQL 编辑器中执行以下命令以提高查询性能：

```sql
-- 为预约表创建索引
CREATE INDEX idx_reservations_date ON reservations(reservationDate);
CREATE INDEX idx_reservations_customer ON reservations(customerId);
```

## 3. 实时功能配置

### 3.1 启用实时功能
1. 在 Supabase 仪表板中，点击左侧导航栏的 "Database" → "Replication"
2. 确保 "Realtime" 功能已启用
3. 在 "Publications" 部分，确保 `supabase_realtime` 包含您需要监听的表

### 3.2 配置行级安全 (RLS)
对于基本应用，您可以暂时禁用RLS或设置宽松的策略：

```sql
-- 为 customers 表禁用 RLS（开发阶段）
ALTER TABLE customers DISABLE ROW LEVEL SECURITY;

-- 为 reservations 表禁用 RLS（开发阶段）
ALTER TABLE reservations DISABLE ROW LEVEL SECURITY;
```

## 4. 项目部署步骤

### 4.1 环境配置
1. 克隆或下载项目代码
2. 在项目根目录创建 `.env` 文件：

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_public_key
```

### 4.2 安装依赖
```bash
npm install
```

### 4.3 构建项目
```bash
npm run build
```

### 4.4 运行开发服务器
```bash
npm run dev
```

## 5. 生产环境部署

### 5.1 部署到 Vercel (推荐)
1. 访问 [Vercel 官网](https://vercel.com/)
2. 登录并连接您的 GitHub 账户
3. 选择包含项目代码的仓库
4. 在部署设置中添加环境变量：
   - `VITE_SUPABASE_URL`: 您的 Supabase 项目 URL
   - `VITE_SUPABASE_KEY`: 您的 Supabase 公钥
5. 点击 "Deploy"

### 5.2 部署到其他平台
对于其他平台（如 Netlify、Firebase Hosting 等）：
1. 确保在平台设置中配置了正确的环境变量
2. 构建项目：`npm run build`
3. 上传 `dist` 目录中的文件到您的托管服务

## 6. 安全配置

### 6.1 CORS 设置
在 Supabase 仪表板中：
1. 转到 "Settings" → "API"
2. 在 "CORS Settings" 部分添加您的应用 URL
3. 例如：`http://localhost:5173`（开发）或 `https://yourdomain.com`（生产）

### 6.2 API 策略
1. 在 "Authentication" → "URL Configuration" 中设置正确的重定向 URL
2. 如果需要用户认证，配置相应的提供商

## 7. 故障排除

### 7.1 连接问题
- 确认 `VITE_SUPABASE_URL` 和 `VITE_SUPABASE_KEY` 配置正确
- 检查 CORS 设置是否包含您的应用域名
- 确认数据库表结构与应用期望的结构匹配

### 7.2 实时功能问题
- 确认 Supabase 项目中的实时功能已启用
- 检查表名是否与应用代码中的表名匹配
- 确认网络连接稳定

### 7.3 权限问题
- 检查 RLS 策略设置
- 确认 API 密钥具有适当的权限
- 验证数据库角色和权限设置

## 8. 维护和监控

### 8.1 监控数据库性能
- 定期检查 Supabase 仪表板中的性能指标
- 监控查询执行时间
- 根据需要添加更多索引

### 8.2 数据备份
- Supabase 自动提供数据库备份
- 定期导出重要数据作为额外保护

### 8.3 安全更新
- 定期更新 Supabase 客户端库
- 检查并应用安全补丁
- 定期轮换 API 密钥

## 9. 扩展功能

### 9.1 添加更多表
如果需要扩展功能，可以创建额外的表：
- `services` 表：存储美容服务项目
- `staff` 表：存储员工信息
- `payments` 表：存储支付信息

### 9.2 高级实时功能
- 使用 Supabase Functions 创建自定义服务器端逻辑
- 实现更复杂的实时通知系统
- 添加数据验证和业务逻辑

这个配置将确保您的美容院管理系统具有安全、可靠的数据库后端，并支持实时数据同步功能。
