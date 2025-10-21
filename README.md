# 美容院客户管理系统

一个功能完整的美容院预约管理系统，支持访问密码保护、Excel数据导入和实时数据同步。

## 功能特性

### 1. 访问密码保护
- 系统需要输入密码才能访问
- 默认密码：`beauty123`
- 支持通过安全问题更改密码
- 安全问题：我的童年伙伴是谁？答案：林湧钦

### 2. 预约管理
- 创建、编辑和删除预约
- 日历视图查看预约安排
- 客户信息管理

### 3. Excel数据导入
- 支持上传Excel文件批量导入客户数据
- 支持.xlsx和.xls格式
- 自动识别"姓名"和"客人编号"字段
- 支持中英文标题（如：姓名/Name、客人编号/Customer ID）

### 4. 实时数据同步
- 使用Supabase作为后端数据库
- 支持移动端和桌面端数据同步
- 实时监听数据库变更，确保所有设备数据一致
- Excel上传后数据立即同步到所有设备

## 技术架构

- **前端**: React + TypeScript + Vite
- **UI组件库**: Radix UI + Tailwind CSS
- **状态管理**: React Context API
- **数据持久化**: Supabase (PostgreSQL)
- **实时同步**: Supabase Realtime
- **Excel处理**: xlsx库

## 数据库结构

### 客户表 (customers)
```sql
- id: TEXT (主键)
- name: TEXT (客户姓名)
- phone: TEXT (客户电话)
- customerId: TEXT (客户编号)
- created_at: TIMESTAMP WITH TIME ZONE (创建时间)
```

### 预约表 (reservations)
```sql
- id: TEXT (主键)
- customerName: TEXT (客户姓名)
- customerId: TEXT (客户编号)
- customerPhone: TEXT (客户电话)
- registrar: TEXT (登记人)
- reservationDate: DATE (预约日期)
- reservationTime: TIME (预约时间)
- notes: TEXT (备注)
- createdAt: TIMESTAMP WITH TIME ZONE (创建时间)
```

## 安装和部署

### 1. 环境要求
- Node.js 18+
- npm 或 yarn

### 2. 安装步骤
```bash
# 克隆项目
npm install

# 配置环境变量
cp .env.example .env
# 编辑 .env 文件，添加 Supabase 配置
```

### 3. 环境变量配置
```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_KEY=your_supabase_key
```

### 4. 启动开发服务器
```bash
npm run dev
```

### 5. 构建生产版本
```bash
npm run build
```

## 数据库同步机制

### 实时同步
- 系统使用Supabase Realtime功能实现数据的实时同步
- 当数据库中的预约或客户数据发生变化时，所有连接的客户端会自动更新
- 确保移动端和桌面端数据始终保持一致

### Excel上传同步
- 上传Excel文件后，数据会立即同步到Supabase数据库
- 通过`addCustomersBatch`函数实现高效的批量数据插入
- 使用`upsert`操作避免重复数据插入

## 安全特性

### 访问控制
- 基于会话的认证系统
- 密码保护访问
- 安全问题验证密码更改

### 数据安全
- 所有数据通过HTTPS传输
- 使用Supabase的安全规则保护数据访问
- 防止重复客户数据插入

## 使用说明

### 访问系统
1. 访问系统时需要输入密码
2. 默认密码为 `beauty123`
3. 如需更改密码，点击登录页面的"忘记密码"链接
4. 输入当前密码和安全问题答案（我的童年伙伴是谁？答案：林湧钦）来更改密码

### Excel数据导入
1. 准备Excel文件，确保包含"姓名"和"客人编号"列
2. 访问"Excel客戶資料上傳"页面
3. 选择Excel文件并点击"上传并导入"
4. 系统会自动解析文件并导入客户数据

### 预约管理
1. 在主页创建新的预约
2. 在"所有預約"页面查看和管理所有预约
3. 在"日曆"页面以日历形式查看预约安排

## 故障排除

### 数据不同步
- 检查Supabase连接配置是否正确
- 确认实时监听功能是否正常工作
- 检查网络连接是否稳定

### Excel上传失败
- 确认文件格式为.xlsx或.xls
- 检查文件是否包含必需的"姓名"和"客人编号"列
- 确认文件未损坏

### 访问密码问题
- 默认密码为`beauty123`
- 如需重置密码，可清除浏览器本地存储中的认证信息

## 维护和扩展

### 数据库迁移
如果需要在新的Supabase项目中部署，请运行以下SQL语句创建表结构：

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

## 许可证

本项目仅供学习和参考使用。
