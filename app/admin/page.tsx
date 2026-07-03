"use client"

import { motion } from "framer-motion"
import {
  ShoppingCart,
  IndianRupee,
  Package,
  Users,
  Clock,
  AlertTriangle,
  TrendingUp,
  Eye,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { StatCard } from "@/components/admin/stat-card"
import { RevenueChart, SalesChart } from "@/components/admin/charts"
import {
  dashboardStats,
  orders,
  recentActivities,
  inventoryAlerts,
  topSellingProducts,
} from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"
import Link from "next/link"

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  confirmed: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-500",
}

export default function AdminDashboard() {
  return (
    <div className="min-h-screen">
      <AdminHeader title="Dashboard" subtitle="Welcome back! Here&apos;s what&apos;s happening with your store." />
      
      <div className="p-4 lg:p-8">
        {/* Stats Grid */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            title="Total Orders"
            value={dashboardStats.totalOrders}
            trend={dashboardStats.ordersTrend}
            icon={ShoppingCart}
            delay={0}
          />
          <StatCard
            title="Revenue"
            value={dashboardStats.revenue}
            trend={dashboardStats.revenueTrend}
            icon={IndianRupee}
            prefix="₹"
            delay={0.1}
          />
          <StatCard
            title="Products"
            value={dashboardStats.products}
            trend={dashboardStats.productsTrend}
            icon={Package}
            delay={0.2}
          />
          <StatCard
            title="Customers"
            value={dashboardStats.customers}
            trend={dashboardStats.customersTrend}
            icon={Users}
            delay={0.3}
          />
        </div>

        {/* Charts */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          <RevenueChart />
          <SalesChart />
        </div>

        {/* Three Column Grid */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Recent Orders */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm lg:col-span-2"
          >
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h3 className="text-lg font-semibold text-admin-brown">Recent Orders</h3>
                <p className="text-sm text-admin-brown/60">Latest customer orders</p>
              </div>
              <Link
                href="/admin/orders"
                className="text-sm font-medium text-admin-gold transition-colors hover:text-admin-brown"
              >
                View All
              </Link>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-admin-border">
                    <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Order</th>
                    <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Customer</th>
                    <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Total</th>
                    <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Status</th>
                    <th className="pb-4 text-right text-sm font-medium text-admin-brown/60">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-border">
                  {orders.slice(0, 5).map((order) => (
                    <tr key={order.id} className="group">
                      <td className="py-4">
                        <span className="font-medium text-admin-brown">{order.orderNumber}</span>
                      </td>
                      <td className="py-4">
                        <div className="flex items-center gap-3">
                          <img
                            src={order.customer.avatar}
                            alt={order.customer.name}
                            className="h-8 w-8 rounded-full object-cover"
                          />
                          <span className="text-sm text-admin-brown">{order.customer.name}</span>
                        </div>
                      </td>
                      <td className="py-4">
                        <span className="font-medium text-admin-brown">₹{order.total.toLocaleString("en-IN")}</span>
                      </td>
                      <td className="py-4">
                        <span className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium capitalize",
                          statusColors[order.status]
                        )}>
                          {order.status}
                        </span>
                      </td>
                      <td className="py-4 text-right">
                        <Link
                          href={`/admin/orders/${order.id}`}
                          className="inline-flex items-center gap-1 text-sm font-medium text-admin-gold opacity-0 transition-opacity group-hover:opacity-100"
                        >
                          <Eye className="h-4 w-4" />
                          View
                        </Link>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>

          {/* Sidebar Widgets */}
          <div className="space-y-6">
            {/* Inventory Alerts */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-orange-500" />
                <h3 className="text-lg font-semibold text-admin-brown">Inventory Alerts</h3>
              </div>
              <div className="space-y-3">
                {inventoryAlerts.map((alert) => (
                  <div
                    key={alert.id}
                    className={cn(
                      "flex items-center justify-between rounded-xl p-3",
                      alert.status === "out_of_stock" ? "bg-red-50" : "bg-yellow-50"
                    )}
                  >
                    <span className="text-sm font-medium text-admin-brown">{alert.product}</span>
                    <span className={cn(
                      "rounded-full px-2 py-0.5 text-xs font-medium",
                      alert.status === "out_of_stock" ? "bg-red-100 text-red-600" : "bg-yellow-100 text-yellow-700"
                    )}>
                      {alert.stock === 0 ? "Out of Stock" : `${alert.stock} left`}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Top Selling Products */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.6 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2">
                <TrendingUp className="h-5 w-5 text-green-500" />
                <h3 className="text-lg font-semibold text-admin-brown">Top Selling</h3>
              </div>
              <div className="space-y-4">
                {topSellingProducts.map((product, index) => (
                  <div key={product.id} className="flex items-center gap-3">
                    <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin-gold/10 text-sm font-bold text-admin-gold">
                      {index + 1}
                    </span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-admin-brown">{product.name}</p>
                      <p className="text-xs text-admin-brown/60">{product.sales} sold</p>
                    </div>
                    <span className="text-sm font-semibold text-admin-brown">
                      ₹{(product.revenue / 1000).toFixed(0)}k
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Recent Activity */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.7 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center gap-2">
                <Clock className="h-5 w-5 text-admin-gold" />
                <h3 className="text-lg font-semibold text-admin-brown">Recent Activity</h3>
              </div>
              <div className="space-y-4">
                {recentActivities.slice(0, 4).map((activity) => (
                  <div key={activity.id} className="flex gap-3">
                    <div className="mt-1 h-2 w-2 flex-shrink-0 rounded-full bg-admin-gold" />
                    <div>
                      <p className="text-sm font-medium text-admin-brown">{activity.action}</p>
                      <p className="text-xs text-admin-brown/60">{activity.details}</p>
                      <p className="mt-1 text-xs text-admin-brown/40">{activity.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  )
}
