<script>
export default {
  props: {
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
  emits: ['create'],
  data() {
    return {
      form: {
        name: '',
        price: 0.01,
        stock: 0,
        categoryId: null
      }
    }
  },
  methods: {
    resetForm() {
      this.form = {
        name: '',
        price: 0.01,
        stock: 0
      }
    }
  }
}
</script>

<template>
  <section>
    <h2>新增商品</h2>

    <form @submit.prevent="$emit('create', { ...form })">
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
          商品库存：
          <input v-model.number="form.stock" type="number" min="0" step="1" :disabled="loading" />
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
        {{ loading ? '提交中…' : '新增商品' }}
      </button>
    </form>

    <p v-if="message">{{ message }}</p>
  </section>
</template>