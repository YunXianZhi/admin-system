admin-system/
├── .vscode/                  # VSCode 工作区配置
│   ├── extensions.json       # 推荐扩展（Volar、ESLint、Vue 3 Snippets）
│   └── settings.json         # 格式化、路径别名配置
├── public/
│   ├── favicon.ico           # 系统图标
│   ├── index.html            # 入口 HTML
│   └── static/               # 无需编译的静态资源（图片/下载模板）
├── src/
│   ├── api/                  # 接口请求层
│   │   ├── request.js        # Axios 实例配置（拦截器、基础URL）
│   │   ├── order.js          # 订单管理接口（运营/工厂订单）
│   │   ├── product.js        # 产品管理接口（分类/规格/列表）
│   │   ├── inventory.js      # 库存管理接口（出入库/盘点）
│   │   ├── finance.js        # 财务管理接口（结算/充值）
│   │   └── system.js         # 系统管理接口（用户/权限）
│   ├── assets/               # 资源文件
│   │   ├── images/           # 业务图片（产品图/统计图表/状态图标）
│   │   ├── icons/            # 自定义图标（SVG组件）
│   │   └── styles/           # 全局样式
│   │       ├── index.scss    # 样式入口（引入变量、公共样式）
│   │       ├── variables.scss # 主题变量（颜色/尺寸/字体）
│   │       └── common.scss   # 公共样式（重置/工具类）
│   ├── components/           # 组件库
│   │   ├── layout/           # 布局组件
│   │   │   ├── MainLayout.vue # 主布局（侧边栏+顶部栏）
│   │   │   ├── Sidebar.vue   # 侧边导航（支持多级菜单/折叠）
│   │   │   ├── Header.vue    # 顶部栏（面包屑/用户信息/操作区）
│   │   │   └── PageContainer.vue # 页面容器（标题/操作按钮）
│   │   ├── common/           # 通用组件
│   │   │   ├── Table.vue     # 增强表格（筛选/排序/批量操作）
│   │   │   ├── SearchForm.vue # 搜索表单（动态生成查询条件）
│   │   │   ├── Pagination.vue # 分页组件
│   │   │   ├── StatusTag.vue # 状态标签（订单/库存状态）
│   │   │   └── Dialog.vue    # 弹窗组件（新增/编辑通用）
│   │   └── business/         # 业务组件
│   │       ├── ProductCategoryTree.vue # 产品分类树
│   │       ├── StockWarning.vue # 库存预警组件
│   │       └── OrderTrack.vue # 订单跟踪组件
│   ├── router/               # 路由配置
│   │   ├── index.js          # 路由入口（挂载路由/守卫）
│   │   ├── routes.js         # 路由表（按模块拆分）
│   │   └── guard.js          # 路由守卫（权限控制/登录验证）
│   ├── store/                # 状态管理（Pinia）
│   │   ├── index.js          # Pinia 初始化
│   │   ├── modules/          # 模块状态
│   │   │   ├── user.js       # 用户信息（登录/权限）
│   │   │   ├── order.js      # 订单相关状态（筛选条件/选中项）
│   │   │   └── app.js        # 应用状态（侧边栏折叠/主题）
│   ├── utils/                # 工具函数
│   │   ├── format.js         # 格式化工具（日期/金额/状态文本）
│   │   ├── auth.js           # 权限工具（Token存储/验证）
│   │   ├── validator.js      # 表单验证规则
│   │   └── export.js         # 导出工具（表格数据转Excel）
│   ├── views/                # 页面视图（与路由一一对应）
│   │   ├── dashboard/        # 数据概览
│   │   │   └── Dashboard.vue # 核心数据统计（订单/库存/财务）
│   │   ├── order/            # 订单管理
│   │   │   ├── operation/    # 运营订单
│   │   │   │   ├── OrderList.vue # 运营订单列表（筛选/详情）
│   │   │   │   ├── AfterSales.vue # 售后管理
│   │   │   │   └── Logistics.vue # 物流跟踪
│   │   │   └── factory/      # 工厂订单
│   │   │       ├── FactoryOrderList.vue # 工厂订单列表
│   │   │       ├── ProductionPlan.vue # 生产计划
│   │   │       └── ShipmentRecord.vue # 出厂记录
│   │   ├── product/          # 产品管理
│   │   │   ├── ProductList.vue # 产品列表（新增/编辑/删除）
│   │   │   ├── Category.vue  # 产品分类管理
│   │   │   ├── ColorSpec.vue # 颜色规格管理
│   │   │   └── Allocation.vue # 产品分配
│   │   ├── inventory/        # 库存管理
│   │   │   ├── FinishedStock.vue # 成品库存
│   │   │   ├── MaterialStock.vue # 物料库存
│   │   │   ├── StockInOut.vue # 出入库单管理
│   │   │   └── StockCheck.vue # 库存盘点
│   │   ├── finance/          # 财务管理
│   │   │   ├── Settlement.vue # 工厂结算
│   │   │   ├── Recharge.vue  # 在线充值
│   │   │   └── AccountRecord.vue # 账变记录
│   │   └── system/           # 系统设置
│   │       ├── UserManage.vue # 用户管理
│   │       ├── RolePermission.vue # 角色权限
│   │       └── OperationLog.vue # 操作日志
│   ├── App.vue               # 根组件
│   └── main.js               # 入口文件（挂载实例/全局配置）
├── .env.development          # 开发环境变量（API地址/调试开关）
├── .env.production           # 生产环境变量
├── .eslintrc.js              # ESLint 配置（代码规范）
├── .prettierrc               # Prettier 配置（格式化规则）
├── package.json              # 项目依赖（Vue 3、Element Plus等）
├── vite.config.js            # Vite 配置（打包/开发服务器）
└── README.md                 # 项目说明（启动/部署/目录说明）