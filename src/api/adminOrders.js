async function request(path) {
  const response = await fetch('/api/admin/orders' + path)
  const data = await response.json().catch(() => null)
  if (!response.ok) {
    const error = new Error(data?.message || '管理员订单查询失败')
    error.status = response.status
    throw error
  }
  return data
}
export function getAdminOrders({ pageNum, pageSize, orderNo, userId, username, status }) {
  const params = new URLSearchParams({ pageNum: String(pageNum), pageSize: String(pageSize), orderNo, username })
  if (userId !== '') params.set('userId', userId)
  if (status !== '') params.set('status', status)
  return request('?' + params)
}
export function getAdminOrder(orderNo) {
  return request('/' + encodeURIComponent(orderNo))
}
