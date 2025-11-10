# 熠辉的花店 - React + Vite 前端应用

一个美丽的植物展示应用，基于React、Vite、TypeScript和Tailwind CSS构建。

## 功能特性

- 🌱 植物展示页面
- 📱 响应式设计，适配移动端和桌面端
- 🎨 现代化UI设计，使用Tailwind CSS
- 🔗 植物详情页面
- 📞 一键拨打订购电话
- 🌐 API数据集成

## 技术栈

- **前端框架**: React 19
- **构建工具**: Vite
- **语言**: TypeScript
- **样式**: Tailwind CSS
- **UI组件**: Shadcn/ui
- **路由**: React Router DOM
- **图标**: Lucide React

## 安装和运行

### 1. 安装依赖
```bash
npm install
# 或者
yarn install
# 或者
pnpm install
```

### 2. 环境变量配置
创建 `.env` 文件并配置API地址：
```bash
cp .env.example .env
```

在 `.env` 文件中添加：
```env
# API配置
VITE_API_BASE_URL=http://localhost:5008
```

**注意**: 
- Vite中的环境变量必须以 `VITE_` 开头才能在客户端代码中访问
- `VITE_API_BASE_URL` 应该指向Flask后端API的地址

### 3. 启动开发服务器
```bash
npm run dev
# 或者
yarn dev
# 或者
pnpm dev
```

应用将在 [http://localhost:5173](http://localhost:5173) 启动

### 4. 构建生产版本
```bash
npm run build
# 或者
yarn build
# 或者
pnpm build
```

## 项目结构

```
src/
├── components/          # 可复用组件
│   ├── ui/             # Shadcn UI组件
│   ├── PlantCard.tsx   # 植物卡片组件
│   └── PlantList.tsx   # 植物列表组件
├── pages/              # 页面组件
│   ├── Index.tsx       # 首页
│   ├── PlantDetail.tsx # 植物详情页
│   └── NotFound.tsx    # 404页面
├── services/           # API服务
│   └── api.ts          # API请求封装
├── types/              # TypeScript类型定义
│   └── plant.ts        # 植物类型定义
├── data/               # 静态数据
│   └── plants.ts       # 模拟植物数据
└── App.tsx             # 应用根组件
```

## API集成

应用支持两种数据模式：

### 1. API模式（推荐）
当配置了 `VITE_API_BASE_URL` 时，应用会从Flask后端API获取数据：
- `GET /plants` - 获取植物列表
- `GET /plants/{id}` - 获取植物详情

### 2. Mock数据模式
当API不可用时，应用会自动降级到使用本地mock数据作为回退。

## 环境变量说明

| 变量名 | 描述 | 默认值 | 示例 |
|--------|------|---------|------|
| VITE_API_BASE_URL | Flask后端API地址 | 无 | http://localhost:5008 |

## 开发注意事项

1. **环境变量**: 确保设置了正确的 `VITE_API_BASE_URL`
2. **后端API**: 确保Flask后端服务正在运行
3. **CORS**: 后端需要配置正确的CORS设置
4. **数据回退**: 当API不可用时，应用会使用mock数据

## 部署

### 生产环境配置
```env
# 生产环境API地址
VITE_API_BASE_URL=https://your-api-domain.com
```

### 构建和部署
```bash
# 构建
npm run build

# 预览构建结果
npm run preview
```

## 联系方式

如需购买植物，请拨打：**188-8888-8888**
