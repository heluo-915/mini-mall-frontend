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
  // 初始化当前组件的数据、表单或界面状态
  data() {
    return {
      name: ''
    }
  },
  methods: {
    // 清空新增分类输入框，供新增成功后继续填写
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