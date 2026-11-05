<script>
import OrderPanel from './components/OrderPanel.vue'
import LoginPanel from './components/LoginPanel.vue'
import RegisterPanel from './components/RegisterPanel.vue'
import MyOrdersPanel from './components/MyOrdersPanel.vue'
import ProductTable from './components/ProductTable.vue'
import ProductEditPanel from './components/ProductEditPanel.vue'
import ProductCreatePanel from './components/ProductCreatePanel.vue'
import ProductPagination from './components/ProductPagination.vue'
import ProductSearch from './components/ProductSearch.vue'
import ProductDetailPanel from './components/ProductDetailPanel.vue'
import CategoryCreatePanel from './components/CategoryCreatePanel.vue'
import AddressPanel from './components/AddressPanel.vue'
import CartPanel from './components/CartPanel.vue'
import AdminRefundPanel from './components/AdminRefundPanel.vue'
import AdminOrdersPanel from './components/AdminOrdersPanel.vue'
import { addCartItem } from './api/cart.js'
import {
  getProduct,
  getProducts,
  createProduct as createProductApi,
  updateProduct,
  updateProductStatus,
  uploadProductImage as uploadProductImageApi
} from './api/products.js'
import { getCategories, createCategory as createCategoryApi } from './api/categories.js'
export default {
  components: {
    OrderPanel,
    LoginPanel,
    RegisterPanel,
    MyOrdersPanel,
    ProductTable,
    ProductEditPanel,
    ProductCreatePanel,
    ProductPagination,
    ProductSearch,
    ProductDetailPanel,
    CategoryCreatePanel,
    AddressPanel,
    CartPanel,
    AdminRefundPanel,
    AdminOrdersPanel
  },
  computed: {
    isAdmin() {
      return this.currentUser?.role === 'ADMIN'
    }
  },
  data() {
    return {
      pageTitle: '商品列表',
      message: "尚未加载商品 ",
      products: [],
      keyword: '',
      pageNum: 1,
      pageSize: 1,
      total: 0,
      loading: false,
      error: '',
      detailProduct: null,
      detailLoading: false,
      detailError: '',
      imageUploadLoading: false,
      imageUploadMessage: '',
      createLoading: false,
      createMessage: '',
      statusLoading: false,
      statusMessage: '',
      buyNum: 1,
      cartAdding: false,
      cartMessage: '',
      orderMessage: '',
      createdOrderNo: '',
      currentUser: null,
      editProduct: null,
      editLoading: false,
      editMessage: '',
      categories: [],
      categoryError: '',
      categoryCreateLoading: false,
      categoryCreateMessage: '',
      selectedCategoryId: null,
    }
  },
  mounted() {
    this.loadProducts()
    this.loadCategories()
  },

  methods: {
    async loadProducts() {
      this.message = '加载中…'
      this.loading = true
      this.error = ''
      try {
        const data = await getProducts({
          pageNum: this.pageNum,
          pageSize: this.pageSize,
          keyword: this.keyword,
          categoryId: this.selectedCategoryId
        })

        this.products = data.records
        this.total = data.total
        this.message = '加载成功，共有' + this.total + '件商品'
      } catch (error) {
        this.error = '商品加载失败，请稍后重试'
        this.message = ''
        console.error(error)
      } finally {
        this.loading = false
      }
    },
    prevPage() {
      if (this.pageNum > 1) {
        this.pageNum--
        this.loadProducts()
      }
    },

    nextPage() {
      if (this.pageNum * this.pageSize < this.total) {
        this.pageNum++
        this.loadProducts()
      }
    },
    async searchProducts() {
      this.pageNum = 1
      await this.loadProducts()
    },
    async showDetail(id) {
      this.buyNum = 1
      this.detailLoading = true
      this.detailError = ''
      this.imageUploadMessage = ''
      this.cartMessage = ''
      this.detailProduct = null

      try {
        this.detailProduct = await getProduct(id)
      } catch (error) {
        this.detailError = '商品详情加载失败'
        console.error(error)
      } finally {
        this.detailLoading = false
      }
    },
    closeDetail() {
      this.detailProduct = null
      this.detailError = ''
    },
    async uploadProductImage(productId, file) {
      if (!this.isAdmin || this.imageUploadLoading) return

      const userId = this.currentUser.id
      this.imageUploadLoading = true
      this.imageUploadMessage = ''

      try {
        const data = await uploadProductImageApi(productId, file)
        this.products = this.products.map(product =>
          product.id === productId ? { ...product, imageUrl: data.imageUrl } : product
        )
        await this.$refs.cartPanel?.refreshCart()

        if (this.detailProduct?.id === productId) {
          this.detailProduct = { ...this.detailProduct, imageUrl: data.imageUrl }
          if (this.currentUser?.id === userId) {
            this.imageUploadMessage = '商品图片上传成功'
          }
        }
      } catch (error) {
        if (this.currentUser?.id === userId && this.detailProduct?.id === productId) {
          this.imageUploadMessage = error.message || '图片上传失败'
        }
        console.error(error)
      } finally {
        this.imageUploadLoading = false
      }
    },
    async createProduct(form) {
      if (this.createLoading) return

      this.createLoading = true
      this.createMessage = ''

      try {
        await createProductApi(form)

        this.createMessage = '商品新增成功'
        this.$refs.productCreatePanel?.resetForm()

        await this.searchProducts()
      } catch (error) {
        this.createMessage = error.message || '新增商品失败'
        console.error(error)
      } finally {
        this.createLoading = false
      }
    },
    async changeStatus(product) {
      if (this.statusLoading) return

      const targetStatus = product.status === 1 ? 0 : 1
      this.statusLoading = true
      this.statusMessage = ''

      try {
        await updateProductStatus(product.id, targetStatus)
        await this.$refs.cartPanel?.refreshCart()

        this.statusMessage = targetStatus === 1
          ? '上架成功'
          : '下架成功'

        await this.loadProducts()

        if (this.detailProduct?.id === product.id) {
          await this.showDetail(product.id)
        }
      } catch (error) {
        this.statusMessage = error.message || '状态修改失败'
        console.error(error)
      } finally {
        this.statusLoading = false
      }
    },
    async addToCart() {
      if (!this.currentUser) {
        this.cartMessage = '请先登录后加入购物车'
        return
      }
      if (this.cartAdding || !this.detailProduct) return
      if (!Number.isInteger(this.buyNum) || this.buyNum < 1 || this.buyNum > 999) {
        this.cartMessage = '购物车数量须为1到999的整数'
        return
      }

      const userId = this.currentUser.id
      const productId = this.detailProduct.id
      this.cartAdding = true
      this.cartMessage = ''
      try {
        await addCartItem(productId, this.buyNum)
        if (this.currentUser?.id !== userId) return
        if (this.detailProduct?.id === productId) this.cartMessage = '已加入购物车'
        await this.$refs.cartPanel?.refreshCart()
      } catch (error) {
        if (this.currentUser?.id === userId && this.detailProduct?.id === productId) {
          this.cartMessage = error.message || '加入购物车失败'
        }
      } finally {
        this.cartAdding = false
      }
    },
    async handleCartOrderCreated(orderNo) {
      this.createdOrderNo = orderNo
      this.orderMessage = '下单成功'
      await this.$refs.myOrdersPanel?.refreshOrders()
      await this.loadProducts()
      if (this.detailProduct) await this.showDetail(this.detailProduct.id)
    },

    async handleRefundChanged() {
      await this.loadProducts()
      await this.$refs.myOrdersPanel?.refreshOrders()
      await this.$refs.cartPanel?.refreshCart()
      if (this.detailProduct) await this.showDetail(this.detailProduct.id)
    },
    async handleRefundReviewed() {
      await this.handleRefundChanged()
      await this.$refs.adminOrdersPanel?.refreshOrders()
      if (this.$refs.orderPanel?.orderDetail) await this.$refs.orderPanel.queryOrder()
    },
    async handlePaymentChanged() {
      await this.$refs.myOrdersPanel?.refreshOrders()
    },
    async handleOrderCancelled(productId) {
      await this.loadProducts()

      if (
        this.detailProduct &&
        (Array.isArray(productId) ? productId.includes(this.detailProduct.id) : this.detailProduct.id === productId)
      ) {
        await this.showDetail(this.detailProduct.id)
      }
      await this.$refs.myOrdersPanel?.refreshOrders()
      await this.$refs.cartPanel?.refreshCart()
    },
    changePageSize(size) {
      this.pageSize = size
      this.pageNum = 1
      this.loadProducts()
    },
    handleUserChanged(user) {
      const oldUserId = this.currentUser?.id ?? null
      const newUserId = user?.id ?? null

      if (oldUserId !== newUserId) {
        this.statusMessage = ''
        this.createdOrderNo = ''
        this.orderMessage = ''
        this.buyNum = 1
        this.editProduct = null
        this.editMessage = ''
        this.createMessage = ''
        this.categoryCreateMessage = ''
        this.imageUploadMessage = ''
        this.cartMessage = ''
      }

      this.currentUser = user
    },
    async handleOrderSelected(orderNo) {
      await this.$refs.orderPanel?.showOrder(orderNo)
    },
    startEdit(product) {
      if (this.editLoading) return

      this.editProduct = {
        id: product.id,
        name: product.name,
        price: product.price,
        categoryId: product.categoryId
      }
      this.editMessage = ''
    },
    closeEdit() {
      if (this.editLoading) return

      this.editProduct = null
      this.editMessage = ''
    },
    async saveEdit(form) {
      if (this.editLoading || !this.editProduct) return

      this.editLoading = true
      this.editMessage = ''

      const productId = this.editProduct.id

      try {
        await updateProduct(productId, form)
        await this.$refs.cartPanel?.refreshCart()

        this.editMessage = '商品修改成功'

        await this.loadProducts()

        if (this.detailProduct?.id === productId) {
          await this.showDetail(productId)
        }
      } catch (error) {
        this.editMessage = error.message || '修改失败，请查询商品确认结果'
        console.error(error)
      } finally {
        this.editLoading = false
      }
    },
    async createCategory(name) {
      if (this.categoryCreateLoading || !this.isAdmin) return

      const userId = this.currentUser.id
      this.categoryCreateLoading = true
      this.categoryCreateMessage = ''

      try {
        await createCategoryApi(name)

        if (this.currentUser?.id !== userId) return

        this.categoryCreateMessage = '分类新增成功'
        this.$refs.categoryCreatePanel?.resetForm()
        await this.loadCategories()

        if (this.currentUser?.id === userId && this.categoryError) {
          this.categoryCreateMessage = '分类新增成功，但分类列表刷新失败，请刷新页面'
        }
      } catch (error) {
        if (this.currentUser?.id === userId) {
          this.categoryCreateMessage = error.message || '新增分类失败'
        }
        console.error(error)
      } finally {
        this.categoryCreateLoading = false
      }
    },
    async loadCategories() {
      this.categoryError = ''

      try {
        this.categories = await getCategories()
      } catch (error) {
        this.categoryError = error.message || '分类加载失败'
        console.error(error)
      }
    },
    changeCategory(categoryId) {
      this.selectedCategoryId = categoryId
      this.pageNum = 1
      this.loadProducts()
    },
  }
}
</script>



<template>
  <main>
    <div class="top-panels">
      <LoginPanel @user-changed="handleUserChanged" />

      <RegisterPanel v-if="!currentUser" />

      <div v-if="isAdmin" class="admin-panels">
        <ProductCreatePanel :categories="categories" :key="currentUser.id" ref="productCreatePanel"
          :loading="createLoading" :message="createMessage" @create="createProduct" />

        <CategoryCreatePanel :key="currentUser.id" ref="categoryCreatePanel"
          :loading="categoryCreateLoading" :message="categoryCreateMessage" @create="createCategory" />
      </div>
    </div>

    <h1>{{ pageTitle }}</h1>
    <p v-if="categoryError">{{ categoryError }}</p>
    <p>已加载 {{ categories.length }} 个分类</p>

    <ProductSearch v-model:keyword="keyword" :categories="categories" :selected-category-id="selectedCategoryId"
      :loading="loading" @category-change="changeCategory" @search="searchProducts" />
    <p>{{ message }}</p>

    <p v-if="loading">正在加载商品…</p>

    <p v-else-if="error">{{ error }}</p>

    <p v-else-if="products.length === 0">暂无商品</p>
    <p v-if="statusMessage">{{ statusMessage }}</p>

    <ProductEditPanel v-if="isAdmin && editProduct" :categories="categories" :key="editProduct.id"
      :product="editProduct" :loading="editLoading" :message="editMessage" @save="saveEdit" @cancel="closeEdit" />

    <ProductTable :categories="categories" :products="products" :is-admin="isAdmin" :loading="loading" :error="error"
      :detail-loading="detailLoading" :edit-loading="editLoading" :status-loading="statusLoading"
      @view-detail="showDetail" @edit-product="startEdit" @change-status="changeStatus" />

    <ProductPagination v-if="!loading && !error && total > 0" :page-num="pageNum" :page-size="pageSize" :total="total"
      :loading="loading" @prev="prevPage" @next="nextPage" @page-size-change="changePageSize" />

    <ProductDetailPanel v-if="detailProduct || detailLoading || detailError" :product="detailProduct"
      :loading="detailLoading" :error="detailError" :is-logged-in="!!currentUser"
      :is-admin="isAdmin" :image-upload-loading="imageUploadLoading" :image-upload-message="imageUploadMessage"
      v-model:buy-num="buyNum" @close="closeDetail" 
      :cart-loading="cartAdding" :cart-message="cartMessage"
      @upload-image="uploadProductImage" @add-cart="addToCart" />

    <p v-if="orderMessage">{{ orderMessage }}</p>
    <p v-if="createdOrderNo">订单编号：{{ createdOrderNo }}</p>

    <CartPanel v-if="currentUser" :key="currentUser.id" ref="cartPanel" @order-created="handleCartOrderCreated" />

    <AddressPanel v-if="currentUser" :key="currentUser.id" />

    <OrderPanel v-if="currentUser" :key="currentUser.id" :latest-order-no="createdOrderNo"
      @order-cancelled="handleOrderCancelled" @payment-changed="handlePaymentChanged" @refund-changed="handleRefundChanged" ref="orderPanel" />
    <AdminOrdersPanel v-if="isAdmin" :key="currentUser.id" ref="adminOrdersPanel" />
    <AdminRefundPanel v-if="isAdmin" :key="currentUser.id" @refund-reviewed="handleRefundReviewed" />
    <MyOrdersPanel v-if="currentUser" :key="currentUser.id" ref="myOrdersPanel" @order-selected="handleOrderSelected" />
  </main>
</template>
