import { STORAGE_KEYS } from './constants'
import { readStorage, writeStorage } from './storage'

const keyFor = (userId) => `${STORAGE_KEYS.orders}:${userId}`

export const getOrders = (userId) => readStorage(keyFor(userId), [])

export function saveOrder(userId, details) {
  const order = {
    ...details,
    id: `SS-${Date.now().toString(36).toUpperCase()}`,
    createdAt: new Date().toISOString(),
    status: 'Confirmed',
  }
  const saved = writeStorage(keyFor(userId), [order, ...getOrders(userId)])
  if (!saved) throw new Error('Your browser storage is full or blocked.')
  return order
}

export function cancelOrder(userId, orderId) {
  const orders = getOrders(userId).map((order) =>
    order.id === orderId ? { ...order, status: 'Cancelled' } : order,
  )
  writeStorage(keyFor(userId), orders)
  return orders
}

export const removeOrders = (userId) => localStorage.removeItem(keyFor(userId))
