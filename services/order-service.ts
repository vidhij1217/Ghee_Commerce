'use server'

import { orders } from '@/lib/data/admin-data'
import type { Order } from '@/types/order'

export async function fetchOrders(): Promise<Order[]> {
  return orders
}

export async function fetchOrderById(orderId: string): Promise<Order | undefined> {
  return orders.find((order) => order.id === orderId)
}
