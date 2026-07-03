"use client"

import { motion } from "framer-motion"
import {
  TrendingUp,
  Users,
  ShoppingCart,
  IndianRupee,
  Package,
  ArrowUpRight,
  ArrowDownRight,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  Legend,
} from "recharts"

const monthlyData = [
  { month: "Jan", revenue: 45000, orders: 89, customers: 156 },
  { month: "Feb", revenue: 52000, orders: 102, customers: 178 },
  { month: "Mar", revenue: 48000, orders: 95, customers: 165 },
  { month: "Apr", revenue: 61000, orders: 118, customers: 198 },
  { month: "May", revenue: 55000, orders: 108, customers: 187 },
  { month: "Jun", revenue: 67000, orders: 125, customers: 215 },
  { month: "Jul", revenue: 72000, orders: 142, customers: 245 },
  { month: "Aug", revenue: 69000, orders: 138, customers: 238 },
  { month: "Sep", revenue: 78000, orders: 156, customers: 267 },
  { month: "Oct", revenue: 85000, orders: 168, customers: 289 },
  { month: "Nov", revenue: 92000, orders: 185, customers: 312 },
  { month: "Dec", revenue: 123500, orders: 222, customers: 356 },
]

const categoryData = [
  { name: "A2 Gir Cow Ghee", value: 40, color: "#d4a017" },
  { name: "Pure Desi Ghee", value: 30, color: "#3b2f2f" },
  { name: "Wellness Ghee", value: 18, color: "#f5e6cc" },
  { name: "Flavoured Ghee", value: 12, color: "#8b7355" },
]

const trafficData = [
  { source: "Direct", visits: 4500, color: "#d4a017" },
  { source: "Organic Search", visits: 3200, color: "#3b2f2f" },
  { source: "Social Media", visits: 2100, color: "#f5e6cc" },
  { source: "Referral", visits: 1200, color: "#8b7355" },
]

const topProducts = [
  { name: "A2 Gir Cow Ghee", sales: 342, revenue: 307458, growth: 12.5 },
  { name: "Pure Desi Ghee", sales: 256, revenue: 409344, growth: 8.3 },
  { name: "Ghee with Haldi", sales: 198, revenue: 257202, growth: -2.1 },
  { name: "Ghee with Ashwagandha", sales: 178, revenue: 97722, growth: 15.7 },
  { name: "Pure Desi Ghee - Family Pack", sales: 145, revenue: 159455, growth: 5.2 },
]

export default function AnalyticsPage() {
  return (
    <div className="min-h-screen">
      <AdminHeader title="Analytics" subtitle="Track your store performance" />

      <div className="p-4 lg:p-8">
        {/* Quick Stats */}
        <div className="mb-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { label: "Total Revenue", value: "₹8,47,500", change: 12.5, icon: IndianRupee },
            { label: "Total Orders", value: "1,248", change: 8.3, icon: ShoppingCart },
            { label: "Total Customers", value: "3,256", change: 15.7, icon: Users },
            { label: "Avg Order Value", value: "₹679", change: -2.1, icon: Package },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
            >
              <div className="mb-4 flex items-center justify-between">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-admin-gold/10">
                  <stat.icon className="h-5 w-5 text-admin-gold" />
                </div>
                <div className={`flex items-center gap-1 text-sm font-medium ${stat.change >= 0 ? "text-green-600" : "text-red-500"}`}>
                  {stat.change >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                  {Math.abs(stat.change)}%
                </div>
              </div>
              <p className="text-2xl font-bold text-admin-brown">{stat.value}</p>
              <p className="text-sm text-admin-brown/60">{stat.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Revenue Chart */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-admin-brown">Revenue Overview</h3>
              <p className="text-sm text-admin-brown/60">Monthly revenue trends</p>
            </div>
            <select className="rounded-lg border border-admin-border bg-admin-cream/50 px-3 py-2 text-sm text-admin-brown focus:border-admin-gold focus:outline-none">
              <option>This Year</option>
              <option>Last Year</option>
            </select>
          </div>
          <div className="h-80">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={monthlyData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#d4a017" stopOpacity={0.3} />
                    <stop offset="95%" stopColor="#d4a017" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#f5e6cc" />
                <XAxis dataKey="month" stroke="#3b2f2f" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis stroke="#3b2f2f" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(value) => `₹${value / 1000}k`} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "#fff",
                    border: "1px solid #f5e6cc",
                    borderRadius: "12px",
                    boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
                  }}
                  formatter={(value: number) => [`₹${value.toLocaleString("en-IN")}`, "Revenue"]}
                />
                <Area
                  type="monotone"
                  dataKey="revenue"
                  stroke="#d4a017"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#colorRevenue)"
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </motion.div>

        {/* Two Column Grid */}
        <div className="mb-8 grid gap-6 lg:grid-cols-2">
          {/* Category Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-admin-brown">Sales by Category</h3>
              <p className="text-sm text-admin-brown/60">Product category distribution</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={90}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #f5e6cc",
                      borderRadius: "12px",
                    }}
                    formatter={(value: number) => [`${value}%`, "Share"]}
                  />
                </PieChart>
              </ResponsiveContainer>
            </div>
            <div className="mt-4 grid grid-cols-2 gap-2">
              {categoryData.map((category) => (
                <div key={category.name} className="flex items-center gap-2">
                  <div
                    className="h-3 w-3 rounded-full"
                    style={{ backgroundColor: category.color }}
                  />
                  <span className="text-sm text-admin-brown/60">{category.name}</span>
                  <span className="ml-auto text-sm font-medium text-admin-brown">{category.value}%</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Traffic Sources */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
          >
            <div className="mb-6">
              <h3 className="text-lg font-semibold text-admin-brown">Traffic Sources</h3>
              <p className="text-sm text-admin-brown/60">Where your customers come from</p>
            </div>
            <div className="h-64">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={trafficData} layout="vertical">
                  <CartesianGrid strokeDasharray="3 3" stroke="#f5e6cc" horizontal={false} />
                  <XAxis type="number" stroke="#3b2f2f" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis type="category" dataKey="source" stroke="#3b2f2f" fontSize={12} tickLine={false} axisLine={false} width={100} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "#fff",
                      border: "1px solid #f5e6cc",
                      borderRadius: "12px",
                    }}
                    formatter={(value: number) => [value.toLocaleString(), "Visits"]}
                  />
                  <Bar dataKey="visits" fill="#d4a017" radius={[0, 8, 8, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </motion.div>
        </div>

        {/* Top Products */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
        >
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-semibold text-admin-brown">Top Performing Products</h3>
              <p className="text-sm text-admin-brown/60">Best selling products this month</p>
            </div>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-admin-border">
                  <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Rank</th>
                  <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Product</th>
                  <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Sales</th>
                  <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Revenue</th>
                  <th className="pb-4 text-left text-sm font-medium text-admin-brown/60">Growth</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-admin-border">
                {topProducts.map((product, index) => (
                  <tr key={product.name} className="transition-colors hover:bg-admin-cream/30">
                    <td className="py-4">
                      <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin-gold/10 text-sm font-bold text-admin-gold">
                        {index + 1}
                      </span>
                    </td>
                    <td className="py-4">
                      <span className="font-medium text-admin-brown">{product.name}</span>
                    </td>
                    <td className="py-4">
                      <span className="text-admin-brown">{product.sales}</span>
                    </td>
                    <td className="py-4">
                      <span className="font-semibold text-admin-brown">₹{product.revenue.toLocaleString("en-IN")}</span>
                    </td>
                    <td className="py-4">
                      <div className={`flex items-center gap-1 text-sm font-medium ${product.growth >= 0 ? "text-green-600" : "text-red-500"}`}>
                        {product.growth >= 0 ? <ArrowUpRight className="h-4 w-4" /> : <ArrowDownRight className="h-4 w-4" />}
                        {Math.abs(product.growth)}%
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
