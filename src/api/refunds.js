async function request(path, options = {}) {
  const response = await fetch('/api' + path, options)
  const data = await response.json().catch(() => null)
  if (!response.ok) throw new Error(data?.message || '退款操作失败')
  return data
}
export function getRefunds(orderNo) {
  return request(`/orders/${encodeURIComponent(orderNo)}/refunds`)
}
export function applyRefund(orderNo, reason) {
  return request(`/orders/${encodeURIComponent(orderNo)}/refunds`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ reason })
  })
}
export function getAdminRefunds({ status, pageNum, pageSize }) {
  return request('/admin/refunds?' + new URLSearchParams({ status, pageNum: String(pageNum), pageSize: String(pageSize) }))
}
export function reviewRefund(id, approved, remark, outcome = 'SUCCESS') {
  return request(`/admin/refunds/${id}/review`, {
    method: 'POST', headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ approved, remark, outcome })
  })
}
export function refundStatus(value) {
  return ({ PENDING: '待审核', APPROVED: '已同意，退款待重试', REJECTED: '已拒绝', REFUNDED: '退款完成' })[value] || value
}
