<script>
import { applyRefund, getRefunds, refundStatus } from '../api/refunds.js'
export default {
  props: { order: { type: Object, required: true }, disabled: Boolean },
  emits: ['busy-change', 'refund-changed'],
  data() { return { reason: '', requests: [], loading: false, error: '', active: true } },
  mounted() { this.loadHistory() },
  beforeUnmount() { this.active = false; this.$emit('busy-change', false) },
  methods: {
    refundStatus,
    price(value) { return Number(value).toFixed(2) },
    time(value) { return value ? String(value).replace('T', ' ').slice(0, 19) : '—' },
    async loadHistory() {
      this.loading = true
      this.error = ''
      try { this.requests = await getRefunds(this.order.orderNo) }
      catch (error) { this.error = error.message || '退款历史加载失败' }
      finally { this.loading = false }
    },
    async apply() {
      if (this.loading || this.disabled || this.order.orderStatus !== 2) return
      const reason = this.reason.trim()
      if (!reason || reason.length > 500) { this.error = '退款原因须为1到500字'; return }
      this.loading = true
      this.error = ''
      this.$emit('busy-change', true)
      let message
      try {
        await applyRefund(this.order.orderNo, reason)
        message = '退款申请已提交，等待管理员审核。'
      } catch (error) {
        message = (error.message || '退款申请异常') + '；请刷新订单和退款历史确认结果。'
      } finally {
        this.loading = false
        this.$emit('busy-change', false)
        if (this.active) this.$emit('refund-changed', message)
      }
    }
  }
}
</script>
<template>
  <section class="refund-panel">
    <h3>退款售后</h3>
    <form v-if="order.orderStatus === 2" @submit.prevent="apply">
      <p>本次申请整单退款 ¥{{ price(order.totalAmount) }}，审核同意并退款成功后返还全部商品库存。</p>
      <label>退款原因
        <textarea v-model="reason" required maxlength="500" rows="3" :disabled="disabled || loading" />
      </label>
      <button type="submit" :disabled="disabled || loading">{{ loading ? '处理中…' : '申请整单退款' }}</button>
    </form>
    <p v-if="order.orderStatus === 3">退款正在处理中，请查看下方审核和退款记录。</p>
    <p v-if="order.orderStatus === 4">整单退款已完成。</p>
    <p v-if="error" role="alert">{{ error }}</p>
    <button type="button" @click="loadHistory" :disabled="disabled || loading">刷新退款记录</button>
    <p v-if="loading">正在加载退款记录…</p>
    <p v-else-if="!error && requests.length === 0">暂无退款申请</p>
    <article v-for="request in requests" :key="request.id">
      <p>申请编号：{{ request.requestNo }}，{{ refundStatus(request.status) }}</p>
      <p>申请时间：{{ time(request.createTime) }}，金额：¥{{ price(request.amount) }}</p>
      <p>原因：{{ request.reason }}</p>
      <p v-if="request.reviewTime">审核时间：{{ time(request.reviewTime) }}</p>
      <p v-if="request.reviewRemark">审核说明：{{ request.reviewRemark }}</p>
      <p v-if="request.refundTime">退款时间：{{ time(request.refundTime) }}</p>
      <ul>
        <li v-for="attempt in request.attempts" :key="attempt.refundNo">
          {{ time(attempt.createTime) }}，退款流水：{{ attempt.refundNo }}，
          ¥{{ price(attempt.amount) }}，{{ attempt.status === 'SUCCEEDED' ? '模拟退款成功' : '模拟退款失败' }}
          <span v-if="attempt.channelRefundNo">，渠道退款号：{{ attempt.channelRefundNo }}</span>
          <span v-if="attempt.failureReason">，{{ attempt.failureReason }}</span>
        </li>
      </ul>
    </article>
  </section>
</template>
<style scoped>
.refund-panel { display: grid; gap: 12px; }
textarea { width: 100%; box-sizing: border-box; }
article { display: grid; gap: 6px; padding: 10px 0; }
p, li { overflow-wrap: anywhere; white-space: pre-wrap; }
</style>
