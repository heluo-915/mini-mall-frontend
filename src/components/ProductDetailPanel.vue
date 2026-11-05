<script>
import ProductImage from './ProductImage.vue'
import ProductImageUploadPanel from './ProductImageUploadPanel.vue'

export default {
    components: { ProductImage, ProductImageUploadPanel },
    props: {
        product: {
            type: Object,
            default: null
        },
        loading: Boolean,
        error: {
            type: String,
            default: ''
        },
        isLoggedIn: Boolean,
        isAdmin: Boolean,
        imageUploadLoading: Boolean,
        imageUploadMessage: {
            type: String,
            default: ''
        },
        cartLoading: Boolean,
        cartMessage: {
            type: String,
            default: ''
        },
        buyNum: Number
    },
    emits: ['close', 'update:buyNum', 'upload-image', 'add-cart'],
    methods: {
        formatPrice(value) {
            return Number(value).toFixed(2)
        }
    }
}
</script>

<template>
    <section>
        <h2>商品详情</h2>

        <button @click="$emit('close')" :disabled="loading">
            关闭详情
        </button>

        <p v-if="loading">详情加载中…</p>
        <p v-else-if="error">{{ error }}</p>

        <div v-else-if="product">
            <ProductImage :image-url="product.imageUrl" :name="product.name" large />
            <ProductImageUploadPanel
                v-if="isAdmin"
                :product="product"
                :loading="imageUploadLoading"
                :message="imageUploadMessage"
                @upload="(id, file) => $emit('upload-image', id, file)"
            />
            <p>编号：{{ product.id }}</p>
            <p>名称：{{ product.name }}</p>
            <p>价格：¥{{ formatPrice(product.price) }}</p>
            <p>库存：{{ product.stock }}</p>
            <p>状态：{{ product.status === 1 ? '上架' : '下架' }}</p>
            <div v-if="product.status === 1">
                <template v-if="isLoggedIn">
                    <label>
                        购买数量：
                        <input type="number" :value="buyNum"
                            @input="$emit('update:buyNum', Number($event.target.value))" min="1" step="1"
                            :disabled="cartLoading" />
                    </label>

                    <button @click="$emit('add-cart')" :disabled="cartLoading">
                        {{ cartLoading ? '加入中…' : '加入购物车' }}
                    </button>
                    <p>加入购物车后，可勾选多种商品并选择收货地址一起下单。</p>
                    <p v-if="cartMessage" role="status">{{ cartMessage }}</p>
                </template>

                <p v-else>请先登录后下单</p>
            </div>

            <p v-else>商品已下架，暂不能购买</p>
        </div>
    </section>
</template>