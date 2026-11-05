<script>
export default {
  props: {
    imageUrl: {
      type: String,
      default: null
    },
    name: {
      type: String,
      default: '商品'
    },
    large: Boolean
  },
  data() {
    return {
      failed: false
    }
  },
  computed: {
    src() {
      if (!this.imageUrl?.startsWith('/uploads/products/')) return ''
      return '/api' + this.imageUrl
    }
  },
  watch: {
    imageUrl() {
      this.failed = false
    }
  }
}
</script>

<template>
  <div class="product-image" :class="{ 'product-image-large': large }">
    <img
      v-if="src && !failed"
      :src="src"
      :alt="name"
      loading="lazy"
      @error="failed = true"
    />
    <span v-else>{{ failed ? '图片加载失败' : '暂无图片' }}</span>
  </div>
</template>

<style scoped>
.product-image {
  display: grid;
  place-items: center;
  width: 72px;
  height: 72px;
  max-width: 100%;
}

.product-image-large {
  width: 240px;
  height: 240px;
  margin: 12px 0;
}

.product-image img {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.product-image span {
  font-size: 13px;
}
</style>
