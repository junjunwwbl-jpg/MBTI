# MBTI 后端服务

基于 Express + Neon PostgreSQL 的后端服务，为 MBTI 人格测试应用提供数据持久化支持。

## 功能特性

- 保存用户 MBTI 测试结果到数据库
- 查询历史测试结果
- 统计数据展示

## 快速开始

### 1. 安装依赖

```bash
cd server
npm install
```

### 2. 配置环境变量

复制 `.env.example` 为 `.env`，并配置以下变量：

```bash
cp .env.example .env
```

编辑 `.env` 文件，设置 Neon 数据库连接字符串：

```env
DATABASE_URL="postgresql://username:password@your-neon-host.neon.tech/neondb?sslmode=require"
PORT=3001
CORS_ORIGIN="http://localhost:3000"
```

### 3. 初始化数据库

运行以下命令创建数据库表：

```bash
npm run db:init
```

### 4. 启动服务

开发模式（热重载）：
```bash
npm run dev
```

生产模式：
```bash
npm run build
npm start
```

## API 接口

### 健康检查
```
GET /api/health
```

### 保存测试结果
```
POST /api/results
Content-Type: application/json

{
  "mbti": "INTJ",
  "zodiac": "天蝎座",
  "title": "冷面卧龙",
  "description": "描述文本"
}
```

### 查询测试结果
```
GET /api/results
GET /api/results?mbti=INTJ
GET /api/results?zodiac=天蝎座
GET /api/results?mbti=INTJ&zodiac=天蝎座
```

### 获取统计
```
GET /api/stats
```

## Neon 数据库设置

1. 访问 [Neon Console](https://console.neon.tech)
2. 创建新项目
3. 复制连接字符串到 `.env` 文件的 `DATABASE_URL`
