# 美容院管理系统 - 数据库同步配置说明

## 1. 数据库架构

当前系统使用 Supabase (基于 PostgreSQL) 作为后端数据库，包含以下两个主要表：

### 1.1 客户表 (customers)
```sql
CREATE TABLE IF NOT EXISTS customers (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  phone TEXT,
  customerId TEXT NOT NULL,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

### 1.2 预约表 (reservations)
```sql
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
```

## 2. 实时同步机制

### 2.1 Supabase 实时功能
系统已配置 Supabase 实时监听功能，确保所有设备上的数据同步：

- 监听 `reservations` 表的变更（增、删、改）
- 监听 `customers` 表的变更（增、删、改）
- 当数据库发生变更时，所有连接的客户端会自动更新数据

### 2.2 同步实现
在 `ReservationContext.tsx` 中实现了以下同步机制：

```typescript
// 监听预约表的实时更新
const reservationsChannel = supabase
  .channel('reservations-changes')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'reservations',
    },
    (payload) => {
      console.log('Reservation change received:', payload);
      // 重新加载数据以反映更改
      fetchData();
    }
  )
  .subscribe();

// 监听客户表的实时更新
const customersChannel = supabase
  .channel('customers-changes')
  .on(
    'postgres_changes',
    {
      event: '*',
      schema: 'public',
      table: 'customers',
    },
    (payload) => {
      console.log('Customer change received:', payload);
      // 重新加载数据以反映更改
      fetchData();
    }
  )
  .subscribe();
```

## 3. Excel 文件同步

### 3.1 Excel 上传同步
当用户通过 `ExcelUpload` 组件上传 Excel 文件时：

1. 文件被解析为 `Customer[]` 数组
2. 每个客户记录通过 `addCustomer()` 方法添加到系统
3. 如果配置了 Supabase，数据会自动同步到数据库
4. 数据库的变更会触发实时同步，确保所有设备上的数据一致

### 3.2 数据验证
- 系统会检查 Excel 文件是否包含必需的 "姓名" 和 "客人编号" 列
- 支持中英文标题（如：姓名/Name、客人编号/Customer ID）
- 防止重复客户数据的添加

## 4. 访问控制

### 4.1 访问密码
- 系统要求用户输入密码才能访问
- 默认密码：`beauty123`
- 用户可以在登录页面通过安全问题更改密码

### 4.2 安全问题
- 问题：我的童年伙伴是谁？
- 答案：林湧钦
- 更改密码时需要验证当前密码和安全问题答案

## 5. 移动端和桌面端同步

由于系统使用 Supabase 作为后端，移动端和桌面端通过以下方式实现数据同步：

1. 所有数据存储在云端 Supabase 数据库
2. 实时监听功能确保所有设备上的数据即时更新
3. 无论用户使用手机还是电脑，访问的都是同一数据源
4. Excel 文件上传后，数据立即同步到所有设备

## 6. 部署说明

### 6.1 环境变量配置
确保在部署环境中正确配置以下环境变量：

```
VITE_SUPABASE_URL=your_supabase_url
VITE_SUPABASE_KEY=your_supabase_key
```

### 6.2 数据库迁移
如果需要在新的 Supabase 项目中部署，请运行以下 SQL 语句创建表结构：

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

## 7. 故障排除

### 7.1 数据不同步
- 检查 Supabase 连接配置是否正确
- 确认实时监听功能是否正常工作
- 检查网络连接是否稳定

### 7.2 Excel 上传失败
- 确认文件格式为 .xlsx 或 .xls
- 检查文件是否包含必需的 "姓名" 和 "客人编号" 列
- 确认文件未损坏

### 7.3 访问密码问题
- 默认密码为 `beauty123`
- 如需重置密码，可清除浏览器本地存储中的认证信息
