export async function checkoutCart(addressId) {
  const response = await fetch('/api/orders/checkout', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ addressId })
  })
  const data = await response.json().catch(() => null)
  if (!response.ok) throw new Error(data?.message || '下单失败')
  return data
}
export async function getOrder(orderNo) {
  const response = await fetch(
    `/api/orders/${encodeURIComponent(orderNo)}`
  )

  const data = await response.json()

  if (!response.ok) {
    throw new Error(data.message || '订单查询失败')
  }

  return data
}
export async function cancelOrder(orderNo) {
  const response = await fetch(
    `/api/orders/${encodeURIComponent(orderNo)}/cancel`,
    { method: 'POST' }
  )

  if (!response.ok) {
    const data = await response.json()
    throw new Error(data.message || '取消订单失败')
  }
}
export async function getMyOrders({ pageNum, pageSize }) {
  const params = new URLSearchParams({
    pageNum: String(pageNum),
    pageSize: String(pageSize)
  })

  const response = await fetch(`/api/orders/my?${params}`)

  if (!response.ok) {
    if (response.status === 401) {
      throw new Error('登录已失效，请重新登录')
    }

    const data = await response.json()
    throw new Error(data.message || '加载订单失败')
  }

  return response.json()
}
export async function mockPayOrder(orderNo, outcome = 'SUCCESS') {
  const response = await fetch(`/api/orders/${encodeURIComponent(orderNo)}/payments/mock`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ outcome })
  })
  const data = await response.json().catch(() => null)
  if (!response.ok) throw new Error(data?.message || '支付请求失败')
  return data
}

export async function getOrderPayments(orderNo) {
  const response = await fetch(`/api/orders/${encodeURIComponent(orderNo)}/payments`)
  const data = await response.json().catch(() => null)
  if (!response.ok) throw new Error(data?.message || '支付记录加载失败')
  return data
}
