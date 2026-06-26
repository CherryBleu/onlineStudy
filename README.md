此目录存放本周课后作业，可以在此文件添加作业设计思路和流程图等
# 在线学习管理平台前端

## 项目基本信息

- **项目名称**：在线学习管理平台（前端）
- **技术栈**：Vite + React + TypeScript + Ant Design + Tailwind CSS
- **开发者**：高振昌
- **学号**：1023004452
- **学校**：武汉理工大学

## 功能实现清单

### 1. 登录认证 
- [x] 实现用户登录表单（用户名 + 密码）
- [x] 调用后端接口进行认证
- [x] 未登录状态下自动跳转到登录页
- [x] Token存储和自动管理

### 2. 工作台（Dashboard） 
- [x] 展示4个统计卡片：课程总数、学生总数、发布率、活跃率
- [x] 展示4个图表：
  - [x] 柱状图：课程选课人数排行
  - [x] 折线图：近7天学习活跃度（学习人数 + 学习时长）
  - [x] 饼图：学生状态分布（活跃/非活跃）
  - [x] 饼图：课程分类分布

### 3. 课程管理 
- [x] 展示课程列表，支持分页（默认10条每页，可调整）
- [x] 按课程名/讲师搜索
- [x] 按状态和分类筛选
- [x] 支持选课人数列的服务端排序
- [x] 新增课程
- [x] 编辑课程
- [x] 删除课程（带确认框）
- [x] 课程发布/下架状态切换

### 4. 学生管理 
- [x] 展示学生列表，支持分页（默认10条每页，可调整）
- [x] 按姓名/学号搜索
- [x] 按班级和状态筛选
- [x] 新增学生
- [x] 编辑学生
- [x] 删除学生（带确认框）
- [x] 多选课程功能

### 5. 学习总结 
- [x] 从服务端获取Markdown格式的学习总结内容
- [x] 前端解析并渲染Markdown
- [x] 支持代码块、表格、列表等Markdown元素

## 核心技术实现

### 前端架构
- **Vite**：快速的构建工具，提供开发热更新
- **React 19**：现代UI库，hooks操作状态
- **React Router v6**：客户端路由管理
- **Zustand**：轻量级状态管理（用于认证状态）
- **Axios**：HTTP请求库，包含请求/响应拦截器
- **Ant Design v5**：UI组件库（表格、表单、模态框等）
- **Recharts**：数据可视化图表库
- **Tailwind CSS**：原子化CSS框架
- **markdown-it**：Markdown解析库

### 关键设计

1. **认证管理**
   - 使用Zustand管理用户登录状态
   - LocalStorage存储JWT token
   - Axios拦截器自动添加Authorization header
   - 401错误自动重定向到登录页

2. **路由保护**
   - ProtectedRoute组件包装需要认证的路由
   - 未登录用户自动跳转到登录页面

3. **API服务**
   - 统一的API服务层（api.js）
   - 所有接口按功能模块分组
   - 自动处理错误和token过期

4. **布局管理**
   - MainLayout包含侧边栏菜单和顶部导航
   - 响应式设计，支持菜单收缩
   - 用户信息和退出登录功能

5. **数据表格**
   - 支持分页、搜索、筛选、排序
   - 模态框编辑操作
   - Popconfirm气泡确认删除

## 项目结构

```
client/
├── src/
│   ├── pages/              # 页面组件
│   │   ├── LoginPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── CoursesPage.jsx
│   │   ├── StudentsPage.jsx
│   │   └── SummaryPage.jsx
│   ├── components/         # 通用组件
│   │   ├── ProtectedRoute.jsx
│   │   ├── CourseModal.jsx
│   │   └── StudentModal.jsx
│   ├── layout/            # 布局组件
│   │   └── MainLayout.jsx
│   ├── services/          # API服务
│   │   └── api.js
│   ├── store/             # 状态管理
│   │   └── authStore.js
│   ├── utils/             # 工具函数
│   ├── App.jsx           # 路由配置
│   ├── main.jsx          # 入口文件
│   └── index.css         # 全局样式
├── index.html            # HTML模板
├── vite.config.js        # Vite配置
├── tailwind.config.js    # Tailwind配置
├── postcss.config.js     # PostCSS配置
├── tsconfig.json         # TypeScript配置
└── package.json          # 项目配置
```

## 开发命令

```bash
# 安装依赖
npm install

# 开发服务器（端口5173）
npm run dev

# 生产构建
npm run build

# 预览构建结果
npm run preview
```

## 后端接口代理

Vite开发服务器将`/api`路径的请求代理到`http://localhost:3000`，确保后端服务运行在3000端口。

## 其他优化思考

1. **性能优化**
   - 使用React.memo()优化组件重渲染
   - 路由懒加载（后续可添加）
   - 虚拟列表处理大数据表格（后续可添加）

2. **用户体验**
   - 表格加载状态提示
   - 操作结果（成功/失败）提示
   - 确认框删除操作，防止误删
   - 响应式设计支持移动端

3. **代码质量**
   - 统一的API服务层
   - 模块化组件设计
   - 错误边界处理（后续可添加）
   - 单元测试（后续可添加）

## 打包说明

运行`npm run build`后，静态资源会生成在`dist`目录，然后由后端Koa服务器托管这些静态文件。

## 使用说明

1. 启动后端服务：`npm start`（在server目录）
2. 启动前端开发服务：`npm run dev`
3. 打开浏览器访问：`http://localhost:5173`
