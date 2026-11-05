async function cartRequest(path = '', options = {}) {
  const response = await fetch('/api/cart' + path, {
    credentials: 'same-origin',
    ...options
  })
  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(data?.message || (
      response.status === 401 ? '登录已失效，请重新登录' : '购物车操作失败'
    ))
  }
  return response.status === 204 ? null : response.json()
}

export function getCart() {
  return cartRequest()
}

export function addCartItem(productId, quantity) {
  return cartRequest('/items', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productId, quantity })
  })
}

export function updateCartQuantity(id, quantity) {
  return cartRequest('/items/' + id + '/quantity', {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ quantity })
  })
}

export function updateCartChecked(id, checked) {
  return cartRequest('/items/' + id + '/checked', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ checked })
  })
}

export function updateAllCartChecked(checked) {
  return cartRequest('/checked', {
    method: 'PATCH',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ checked })
  })
}

export function deleteCartItem(id) {
  return cartRequest('/items/' + id, { method: 'DELETE' })
}
