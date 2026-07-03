"use client"

import { useState } from "react"
import { useParams } from "next/navigation"
import { motion } from "framer-motion"
import {
  ArrowLeft,
  Package,
  Truck,
  CheckCircle2,
  XCircle,
  Clock,
  MapPin,
  Phone,
  Mail,
  CreditCard,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { orders, type OrderStatus } from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"
import Link from "next/link"
import Image from "next/image"

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-100 text-yellow-700 border-yellow-200",
  confirmed: "bg-blue-100 text-blue-700 border-blue-200",
  shipped: "bg-purple-100 text-purple-700 border-purple-200",
  delivered: "bg-green-100 text-green-700 border-green-200",
  cancelled: "bg-red-100 text-red-500 border-red-200",
}

const statusOptions: OrderStatus[] = ["pending", "confirmed", "shipped", "delivered", "cancelled"]

const timelineSteps = [
  { status: "pending", label: "Order Placed", icon: Clock },
  { status: "confirmed", label: "Order Confirmed", icon: CheckCircle2 },
  { status: "shipped", label: "Shipped", icon: Truck },
  { status: "delivered", label: "Delivered", icon: Package },
]

export default function OrderDetailsPage() {
  const params = useParams()
  const order = orders.find((o) => o.id === params.id)
  const [currentStatus, setCurrentStatus] = useState(order?.status || "pending")

  if (!order) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <p className="text-admin-brown/60">Order not found</p>
      </div>
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "long",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusIndex = (status: OrderStatus) => {
    if (status === "cancelled") return -1
    return statusOptions.findIndex((s) => s === status)
  }

  const currentStatusIndex = getStatusIndex(currentStatus)

  return (
    <div className="min-h-screen">
      <AdminHeader title={`Order ${order.orderNumber}`} subtitle="Order details and management" />

      <div className="p-4 lg:p-8">
        {/* Back Button */}
        <Link
          href="/admin/orders"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-admin-brown/60 transition-colors hover:text-admin-gold"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Orders
        </Link>

        <div className="grid gap-6 lg:grid-cols-3">
          {/* Main Content */}
          <div className="space-y-6 lg:col-span-2">
            {/* Order Status */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <div className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <h2 className="text-lg font-semibold text-admin-brown">Order Status</h2>
                  <p className="text-sm text-admin-brown/60">Update the order status</p>
                </div>
                <select
                  value={currentStatus}
                  onChange={(e) => setCurrentStatus(e.target.value as OrderStatus)}
                  className={cn(
                    "rounded-xl border px-4 py-2 text-sm font-medium capitalize focus:outline-none",
                    statusColors[currentStatus]
                  )}
                >
                  {statusOptions.map((status) => (
                    <option key={status} value={status} className="capitalize">
                      {status}
                    </option>
                  ))}
                </select>
              </div>

              {/* Timeline */}
              {currentStatus !== "cancelled" && (
                <div className="relative">
                  <div className="absolute left-6 top-0 h-full w-0.5 bg-admin-border" />
                  <div className="space-y-6">
                    {timelineSteps.map((step, index) => {
                      const stepIndex = index
                      const isCompleted = stepIndex <= currentStatusIndex
                      const isCurrent = stepIndex === currentStatusIndex
                      const Icon = step.icon

                      return (
                        <div key={step.status} className="relative flex items-center gap-4">
                          <div
                            className={cn(
                              "relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 transition-all",
                              isCompleted
                                ? "border-admin-gold bg-admin-gold text-white"
                                : "border-admin-border bg-white text-admin-brown/40"
                            )}
                          >
                            <Icon className="h-5 w-5" />
                          </div>
                          <div>
                            <p className={cn(
                              "font-medium",
                              isCompleted ? "text-admin-brown" : "text-admin-brown/40"
                            )}>
                              {step.label}
                            </p>
                            {isCurrent && (
                              <p className="text-sm text-admin-gold">Current Status</p>
                            )}
                          </div>
                        </div>
                      )
                    })}
                  </div>
                </div>
              )}

              {currentStatus === "cancelled" && (
                <div className="flex items-center gap-4 rounded-xl bg-red-50 p-4">
                  <XCircle className="h-8 w-8 text-red-500" />
                  <div>
                    <p className="font-medium text-red-700">Order Cancelled</p>
                    <p className="text-sm text-red-600">This order has been cancelled</p>
                  </div>
                </div>
              )}
            </motion.div>

            {/* Ordered Products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <h2 className="mb-6 text-lg font-semibold text-admin-brown">Ordered Products</h2>
              <div className="space-y-4">
                {order.products.map((product, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-4 rounded-xl border border-admin-border p-4"
                  >
                    <div className="relative h-16 w-16 overflow-hidden rounded-xl bg-admin-cream">
                      <Image
                        src={product.image}
                        alt={product.name}
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div className="flex-1">
                      <p className="font-medium text-admin-brown">{product.name}</p>
                      <p className="text-sm text-admin-brown/60">Qty: {product.quantity}</p>
                    </div>
                    <p className="font-semibold text-admin-brown">
                      ₹{(product.price * product.quantity).toLocaleString("en-IN")}
                    </p>
                  </div>
                ))}
              </div>

              {/* Price Breakdown */}
              <div className="mt-6 space-y-3 border-t border-admin-border pt-6">
                <div className="flex justify-between text-sm">
                  <span className="text-admin-brown/60">Subtotal</span>
                  <span className="text-admin-brown">₹{(order.total - 99).toLocaleString("en-IN")}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-admin-brown/60">Delivery Charges</span>
                  <span className="text-admin-brown">₹99</span>
                </div>
                <div className="flex justify-between border-t border-admin-border pt-3 text-lg font-semibold">
                  <span className="text-admin-brown">Total</span>
                  <span className="text-admin-gold">₹{order.total.toLocaleString("en-IN")}</span>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Customer Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <h2 className="mb-4 text-lg font-semibold text-admin-brown">Customer Information</h2>
              <div className="mb-4 flex items-center gap-3">
                <img
                  src={order.customer.avatar}
                  alt={order.customer.name}
                  className="h-12 w-12 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-admin-brown">{order.customer.name}</p>
                  <p className="text-sm text-admin-brown/60">Customer</p>
                </div>
              </div>
              <div className="space-y-3">
                <div className="flex items-center gap-3 text-sm">
                  <Mail className="h-4 w-4 text-admin-brown/40" />
                  <span className="text-admin-brown">{order.customer.email}</span>
                </div>
                <div className="flex items-center gap-3 text-sm">
                  <Phone className="h-4 w-4 text-admin-brown/40" />
                  <span className="text-admin-brown">{order.customer.phone}</span>
                </div>
              </div>
            </motion.div>

            {/* Shipping Address */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <h2 className="mb-4 text-lg font-semibold text-admin-brown">Shipping Address</h2>
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-admin-brown/40" />
                <div className="text-sm text-admin-brown">
                  <p>{order.shippingAddress.street}</p>
                  <p>{order.shippingAddress.city}, {order.shippingAddress.state}</p>
                  <p>PIN: {order.shippingAddress.pincode}</p>
                </div>
              </div>
            </motion.div>

            {/* Payment Information */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <h2 className="mb-4 text-lg font-semibold text-admin-brown">Payment Information</h2>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-orange-100">
                  <CreditCard className="h-5 w-5 text-orange-600" />
                </div>
                <div>
                  <p className="font-medium text-admin-brown">Cash on Delivery</p>
                  <p className="text-sm text-admin-brown/60">Payment pending</p>
                </div>
              </div>
            </motion.div>

            {/* Order Timeline */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <h2 className="mb-4 text-lg font-semibold text-admin-brown">Order Timeline</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-admin-brown/60">Order Placed</span>
                  <span className="text-admin-brown">{formatDate(order.createdAt)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-admin-brown/60">Last Updated</span>
                  <span className="text-admin-brown">{formatDate(order.updatedAt)}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
