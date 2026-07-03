"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Search,
  Filter,
  Download,
  Eye,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { orders, type Order, type OrderStatus } from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"
import Link from "next/link"

const statusColors: Record<OrderStatus, string> = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-500",
}

const statusFilters = ["All", "Pending", "Confirmed", "Shipped", "Delivered", "Cancelled"]

export default function OrdersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [currentPage, setCurrentPage] = useState(1)
  const ordersPerPage = 10

  const filteredOrders = orders.filter((order) => {
    const matchesSearch =
      order.orderNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      order.customer.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      statusFilter === "All" || order.status === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const totalPages = Math.ceil(filteredOrders.length / ordersPerPage)
  const paginatedOrders = filteredOrders.slice(
    (currentPage - 1) * ordersPerPage,
    currentPage * ordersPerPage
  )

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Orders" subtitle="Manage customer orders" />

      <div className="p-4 lg:p-8">
        {/* Top Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-admin-brown/40" />
              <input
                type="text"
                placeholder="Search orders..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-admin-border bg-white py-3 pl-10 pr-4 text-sm text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="rounded-xl border border-admin-border bg-white px-4 py-3 text-sm text-admin-brown focus:border-admin-gold focus:outline-none"
            >
              {statusFilters.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          {/* Export Button */}
          <button className="flex items-center justify-center gap-2 rounded-xl border border-admin-border bg-white px-4 py-3 text-sm font-medium text-admin-brown transition-all hover:border-admin-gold hover:text-admin-gold">
            <Download className="h-4 w-4" />
            Export
          </button>
        </motion.div>

        {/* Desktop Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="hidden overflow-hidden rounded-2xl border border-admin-border bg-white shadow-sm lg:block"
        >
          <table className="w-full">
            <thead>
              <tr className="border-b border-admin-border bg-admin-cream/50">
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Order ID</th>
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Customer</th>
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Products</th>
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Total</th>
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Payment</th>
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Status</th>
                <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Date</th>
                <th className="p-4 text-right text-sm font-medium text-admin-brown/60">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-admin-border">
              {paginatedOrders.map((order, index) => (
                <motion.tr
                  key={order.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="group transition-colors hover:bg-admin-cream/30"
                >
                  <td className="p-4">
                    <span className="font-medium text-admin-brown">{order.orderNumber}</span>
                  </td>
                  <td className="p-4">
                    <div className="flex items-center gap-3">
                      <img
                        src={order.customer.avatar}
                        alt={order.customer.name}
                        className="h-10 w-10 rounded-full object-cover"
                      />
                      <div>
                        <p className="font-medium text-admin-brown">{order.customer.name}</p>
                        <p className="text-xs text-admin-brown/60">{order.customer.email}</p>
                      </div>
                    </div>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-admin-brown">
                      {order.products.length} item{order.products.length > 1 ? "s" : ""}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="font-semibold text-admin-brown">
                      ₹{order.total.toLocaleString("en-IN")}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="rounded-lg bg-orange-100 px-2 py-1 text-xs font-medium text-orange-700">
                      COD
                    </span>
                  </td>
                  <td className="p-4">
                    <span className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium capitalize",
                      statusColors[order.status]
                    )}>
                      {order.status}
                    </span>
                  </td>
                  <td className="p-4">
                    <span className="text-sm text-admin-brown/60">
                      {formatDate(order.createdAt)}
                    </span>
                  </td>
                  <td className="p-4 text-right">
                    <Link
                      href={`/admin/orders/${order.id}`}
                      className="inline-flex items-center gap-1 rounded-lg bg-admin-gold/10 px-3 py-1.5 text-sm font-medium text-admin-gold transition-colors hover:bg-admin-gold hover:text-white"
                    >
                      <Eye className="h-4 w-4" />
                      View
                    </Link>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </motion.div>

        {/* Mobile Cards */}
        <div className="space-y-4 lg:hidden">
          {paginatedOrders.map((order, index) => (
            <motion.div
              key={order.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="rounded-2xl border border-admin-border bg-white p-4 shadow-sm"
            >
              <div className="mb-3 flex items-start justify-between">
                <div>
                  <span className="font-medium text-admin-brown">{order.orderNumber}</span>
                  <p className="text-xs text-admin-brown/60">{formatDate(order.createdAt)}</p>
                </div>
                <span className={cn(
                  "rounded-full px-3 py-1 text-xs font-medium capitalize",
                  statusColors[order.status]
                )}>
                  {order.status}
                </span>
              </div>
              
              <div className="mb-3 flex items-center gap-3">
                <img
                  src={order.customer.avatar}
                  alt={order.customer.name}
                  className="h-10 w-10 rounded-full object-cover"
                />
                <div>
                  <p className="font-medium text-admin-brown">{order.customer.name}</p>
                  <p className="text-xs text-admin-brown/60">{order.customer.phone}</p>
                </div>
              </div>

              <div className="mb-3 flex items-center justify-between border-t border-admin-border pt-3">
                <div className="flex items-center gap-2">
                  <span className="text-sm text-admin-brown/60">
                    {order.products.length} items
                  </span>
                  <span className="rounded-lg bg-orange-100 px-2 py-0.5 text-xs font-medium text-orange-700">
                    COD
                  </span>
                </div>
                <span className="font-semibold text-admin-brown">
                  ₹{order.total.toLocaleString("en-IN")}
                </span>
              </div>

              <Link
                href={`/admin/orders/${order.id}`}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-admin-gold/10 py-2.5 text-sm font-medium text-admin-gold transition-colors hover:bg-admin-gold hover:text-white"
              >
                <Eye className="h-4 w-4" />
                View Details
              </Link>
            </motion.div>
          ))}
        </div>

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex items-center justify-between"
          >
            <p className="text-sm text-admin-brown/60">
              Showing {(currentPage - 1) * ordersPerPage + 1} to{" "}
              {Math.min(currentPage * ordersPerPage, filteredOrders.length)} of {filteredOrders.length} orders
            </p>
            <div className="flex items-center gap-2">
              <button
                onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                disabled={currentPage === 1}
                className="rounded-lg border border-admin-border bg-white p-2 text-admin-brown/60 transition-colors hover:border-admin-gold hover:text-admin-gold disabled:opacity-50"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
                <button
                  key={page}
                  onClick={() => setCurrentPage(page)}
                  className={cn(
                    "h-10 w-10 rounded-lg text-sm font-medium transition-colors",
                    currentPage === page
                      ? "bg-admin-gold text-white"
                      : "border border-admin-border bg-white text-admin-brown hover:border-admin-gold"
                  )}
                >
                  {page}
                </button>
              ))}
              <button
                onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                disabled={currentPage === totalPages}
                className="rounded-lg border border-admin-border bg-white p-2 text-admin-brown/60 transition-colors hover:border-admin-gold hover:text-admin-gold disabled:opacity-50"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  )
}
