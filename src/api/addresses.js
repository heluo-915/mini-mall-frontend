async function addressRequest(path = '', options = {}) {
  const response = await fetch('/api/addresses' + path, {
    credentials: 'same-origin',
    ...options
  })

  if (!response.ok) {
    const data = await response.json().catch(() => null)
    throw new Error(data?.message || (
      response.status === 401 ? '登录已失效，请重新登录' : '收货地址操作失败'
    ))
  }

  return response.status === 204 ? null : response.json()
}

export function getAddresses() {
  return addressRequest()
}

export function createAddress(form) {
  return addressRequest('', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  })
}

export function updateAddress(id, form) {
  return addressRequest('/' + id, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(form)
  })
}

export function setDefaultAddress(id) {
  return addressRequest('/' + id + '/default', { method: 'PATCH' })
}

export function deleteAddress(id) {
  return addressRequest('/' + id, { method: 'DELETE' })
}
