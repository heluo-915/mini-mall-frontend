<script>
export default {
    props: {
        product: {
            type: Object,
            required: true
        },
        loading: Boolean,
        message: {
            type: String,
            default: ''
        },
        categories: {
            type: Array,
            default: () => []
        }
    },
    emits: ['save', 'cancel'],
    data() {
        return {
            form: {
                name: this.product.name,
                price: this.product.price,
                categoryId: this.product.categoryId ?? null
            }
        }
    },
    watch: {
        product(value) {
            this.form = {
                name: value.name,
                price: value.price,
                categoryId: value.categoryId ?? null
            }
        }
    },
}
</script>

<template>
    <section>
        <h2>编辑商品：{{ product.id }}</h2>

        <form @submit.prevent="$emit('save', { ...form })">
            <div>
                <label>
                    商品名称：
                    <input v-model="form.name" :disabled="loading" />
                </label>
            </div>

            <div>
                <label>
                    商品价格：
                    <input v-model.number="form.price" type="number" min="0.01" step="0.01" :disabled="loading" />
                </label>
            </div>
            <div>
                <label>
                    商品分类：
                    <select v-model="form.categoryId" :disabled="loading">
                        <option :value="null">暂不分类</option>

                        <option v-for="category in categories" :key="category.id" :value="category.id">
                            {{ category.name }}
                        </option>
                    </select>
                </label>
            </div>
            <button type="submit" :disabled="loading">
                {{ loading ? '保存中...' : '保存修改' }}
            </button>

            <button type="button" @click="$emit('cancel')" :disabled="loading">
                取消编辑
            </button>
        </form>

        <p v-if="message">{{ message }}</p>
    </section>
</template>