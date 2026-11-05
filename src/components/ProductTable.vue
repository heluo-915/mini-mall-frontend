<script>
import ProductImage from './ProductImage.vue'

export default {
    components: { ProductImage },
    props: {
        products: {
            type: Array,
            default: () => []
        },
        error: {
            type: String,
            default: ''
        },
        categories: {
            type: Array,
            default: () => []
        },
        isAdmin: Boolean,
        loading: Boolean,
        detailLoading: Boolean,
        editLoading: Boolean,
        statusLoading: Boolean
    },
    emits: [
        'view-detail',
        'edit-product',
        'change-status'
    ],
    methods: {
        formatPrice(price) {
            return Number(price).toFixed(2)
        },
        getCategoryName(categoryId) {
            if (categoryId == null) return '未分类'

            const category = this.categories.find(
                item => item.id === categoryId
            )

            return category ? category.name : '未知分类'
        }
    }
}
</script>

<template>
    <table v-if="!loading && !error && products.length > 0">
        <thead>
            <tr>
                <th>ID</th>
                <th>图片</th>
                <th>商品名称</th>
                <th>分类</th>
                <th>价格</th>
                <th>库存</th>
                <th>状态</th>
                <th>操作</th>
            </tr>
        </thead>

        <tbody>
            <tr v-for="product in products" :key="product.id">
                <td>{{ product.id }}</td>
                <td><ProductImage :image-url="product.imageUrl" :name="product.name" /></td>
                <td>{{ product.name }}</td>
                <td>{{ getCategoryName(product.categoryId) }}</td>
                <td>¥{{ formatPrice(product.price) }}</td>
                <td>{{ product.stock }}</td>
                <td>{{ product.status === 1 ? '上架' : '下架' }}</td>
                <td>
                    <button @click="$emit('view-detail', product.id)" :disabled="detailLoading">
                        查看详情
                    </button>
                    <button v-if="isAdmin" @click="$emit('edit-product', product)" :disabled="editLoading">
                        编辑
                    </button>
                    <button v-if="isAdmin" @click="$emit('change-status', product)"
                        :disabled="statusLoading || loading || detailLoading">
                        {{ product.status === 1 ? '下架' : '上架' }}
                    </button>
                </td>
            </tr>
        </tbody>
    </table>
</template>