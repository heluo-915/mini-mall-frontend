<script>
export default {
  props: {
    loading: Boolean,
    message: {
      type: String,
      default: ''
    }
  },
  emits: ['create'],
  data() {
    return {
      name: ''
    }
  },
  methods: {
    resetForm() {
      this.name = ''
    }
  }
}
</script>

<template>
  <section>
    <h2>新增分类</h2>

    <form @submit.prevent="$emit('create', name)">
      <label>
        分类名称：
        <input v-model="name" :disabled="loading" />
      </label>

      <button type="submit" :disabled="loading">
        {{ loading ? '提交中…' : '新增分类' }}
      </button>
    </form>

    <p v-if="message">{{ message }}</p>
  </section>
</template>