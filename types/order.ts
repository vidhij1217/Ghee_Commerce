import type { Customer, ShippingAddress } from '@/types/customer'

export type OrderStatus = 'pending' | 'confirmed' | 'shipped' | 'delivered' | 'cancelled'

export interface OrderProduct {
  name: string
  quantity: number
  price: number
  image: string
}

export interface Order {
  id: string
  orderNumber: string
  customer: Customer
  products: OrderProduct[]
  total: number
  status: OrderStatus
  paymentMethod: 'COD'
  shippingAddress: ShippingAddress
  createdAt: string
  updatedAt: string
}
