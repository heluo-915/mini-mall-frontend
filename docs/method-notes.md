# 前端方法注释与阅读入口

为生产源码中实际声明的方法补充一行中文用途注释；不修改业务逻辑、请求地址或SQL。
包含构造方法、getter/setter，以及前端生命周期、计算属性、监听函数和API请求函数。
测试代码、依赖库、自动生成的方法和模板内匿名事件表达式不在本次范围。

本次覆盖 26 个源码文件、196 个方法。
修改前后已比较 Java 编译器 AST 与前端 Babel AST，忽略注释后结构一致。
后端 Maven compile、前端类型检查和生产构建均通过；未执行 Git 提交或推送。

## 建议先阅读

从 ProductController.create → ProductCreateRequest → ProductService.create → CategoryService.findById → ProductMapper.addProduct 开始。
前端对应 ProductCreatePanel → App.createProduct → api/products.createProduct。
Controller 接收请求，Service 处理业务，Mapper 读写数据库；DTO 接收允许提交的数据，实体对应业务/数据库数据。

`@RequestBody` 让 Spring 将 JSON 请求体转换为 DTO 对象；`@Valid` 触发 DTO 上的约束校验。
新增商品调用 `productMapper.addProduct(product)`，所以 SQL 的 `#{name}` 从传入 Product 实体的 name 属性读取。
`PATCH /products/{id}/status` 修改商品上下架状态，并非查询。

## 本次修改的源码文件

| 文件 | 方法注释数量 |
| --- | ---: |
| [src/api/addresses.js](../src/api/addresses.js) | 6 |
| [src/api/adminOrders.js](../src/api/adminOrders.js) | 3 |
| [src/api/cart.js](../src/api/cart.js) | 7 |
| [src/api/categories.js](../src/api/categories.js) | 2 |
| [src/api/orders.js](../src/api/orders.js) | 6 |
| [src/api/products.js](../src/api/products.js) | 6 |
| [src/api/refunds.js](../src/api/refunds.js) | 6 |
| [src/App.vue](../src/App.vue) | 36 |
| [src/components/AddressPanel.vue](../src/components/AddressPanel.vue) | 11 |
| [src/components/AdminOrdersPanel.vue](../src/components/AdminOrdersPanel.vue) | 14 |
| [src/components/AdminRefundPanel.vue](../src/components/AdminRefundPanel.vue) | 11 |
| [src/components/CartPanel.vue](../src/components/CartPanel.vue) | 14 |
| [src/components/CategoryCreatePanel.vue](../src/components/CategoryCreatePanel.vue) | 2 |
| [src/components/LoginPanel.vue](../src/components/LoginPanel.vue) | 6 |
| [src/components/ModalDialog.vue](../src/components/ModalDialog.vue) | 5 |
| [src/components/MyOrdersPanel.vue](../src/components/MyOrdersPanel.vue) | 10 |
| [src/components/OrderPanel.vue](../src/components/OrderPanel.vue) | 15 |
| [src/components/ProductCreatePanel.vue](../src/components/ProductCreatePanel.vue) | 10 |
| [src/components/ProductDetailPanel.vue](../src/components/ProductDetailPanel.vue) | 1 |
| [src/components/ProductEditPanel.vue](../src/components/ProductEditPanel.vue) | 1 |
| [src/components/ProductImage.vue](../src/components/ProductImage.vue) | 3 |
| [src/components/ProductImageUploadPanel.vue](../src/components/ProductImageUploadPanel.vue) | 8 |
| [src/components/ProductPagination.vue](../src/components/ProductPagination.vue) | 1 |
| [src/components/ProductTable.vue](../src/components/ProductTable.vue) | 2 |
| [src/components/RefundPanel.vue](../src/components/RefundPanel.vue) | 7 |
| [src/components/RegisterPanel.vue](../src/components/RegisterPanel.vue) | 3 |
