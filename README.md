# 2027保研信息平台

汇聚全国高校保研信息，夏令营、预推免、正式推免一站掌握。

## 快速开始

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 生产构建
npm run build
```

启动后浏览器访问 http://localhost:5173

## 页面功能

### 首页 `/`

- 统计概览：覆盖高校数量、保研阶段、最新年份
- 热门学校：展示 6 所关注度最高的高校，可直接点爱心加入心愿单
- 点击"开始浏览学校"或"立即探索"进入学校列表

### 学校列表 `/schools`

- **搜索框**：输入学校名称、简称、省份或城市，自动弹出匹配建议
- **筛选面板**（左侧）：
  - 阶段状态：全部 / 报名中 / 即将开始 / 已截止
  - 学校层次：985、211、双一流、C9、华东五校、国防七子等
  - 学校类型：综合类、理工类、师范类、医药类等
  - 省份：多选筛选
- **排序**：默认 / 按名称 A-Z / 按截止日期
- 每张卡片右上角心形图标，点击即可加入/移出心愿单
- 点击卡片进入学校详情

### 学校详情 `/schools/:id`

- 学校基本信息、标签、官网和研招网链接
- **保研时间线**：夏令营 → 预推免 → 正式推免
  - 绿色圆点 = 报名中，橙色 = 即将开始，灰色 = 已截止
  - 显示报名时间、活动时间、报名链接、通知公告链接
- **招生学院**：点击展开查看专业列表，支持搜索学院或专业名
- **往年录取数据**：历年推免录取人数参考
- 右上角大红心切换心愿单状态

### 心愿单 `/wishlist`

- 查看所有已收藏的学校
- **优先级**：点击星星 ☆ 设置 1-3 星优先级
- **目标阶段**：下拉选择关注的保研阶段
- **备注**：点击"添加备注..."为每所学校写个性化笔记
- **排序**：上下箭头调整学校顺序
- **导出**：下载心愿单为 JSON 文件，可用于备份
- **导入**：上传之前导出的 JSON 文件恢复心愿单

## 数据说明

- 覆盖 30 所中国重点高校（C9 + 985 + 211）的 2027 年保研信息
- 每所学校包含夏令营、预推免、正式推免三个阶段的时间节点和报名链接
- 数据仅供参考，具体信息请以各高校研究生院官方通知为准
- 修改或新增学校数据：编辑 `src/data/schools.ts`

## 技术栈

| 技术 | 说明 |
|------|------|
| React 18 + TypeScript | 前端框架 |
| Vite 8 | 构建与开发服务器 |
| Tailwind CSS 4 | 原子化 CSS |
| React Router v6 | 客户端路由 |
| Zustand | 状态管理（自动持久化到 localStorage） |
| Lucide React | 图标库 |
| dayjs | 日期处理 |

## 项目结构

```
src/
├── components/
│   ├── layout/          # Header, Footer, Layout
│   ├── school/          # SchoolCard, SchoolList, PhaseTimeline, DepartmentTable
│   ├── search/          # SearchBar, FilterPanel
│   └── wishlist/        # WishlistButton, WishlistBadge
├── pages/               # HomePage, SchoolListPage, SchoolDetailPage, WishlistPage
├── store/               # useWishlistStore, useFilterStore
├── hooks/               # useSchools, useDebounce
├── types/               # TypeScript 类型定义
└── data/                # 学校数据（30所高校）
```
