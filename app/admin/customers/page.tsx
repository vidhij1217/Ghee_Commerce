"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Filter,
  Eye,
  Mail,
  Phone,
  ShoppingBag,
  IndianRupee,
  Calendar,
  X,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { customers, type Customer } from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"

export default function CustomersPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("All")
  const [selectedCustomer, setSelectedCustomer] = useState<Customer | null>(null)

  const filteredCustomers = customers.filter((customer) => {
    const matchesSearch =
      customer.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus =
      statusFilter === "All" || customer.status === statusFilter.toLowerCase()
    return matchesSearch && matchesStatus
  })

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Customers" subtitle="Manage your customer base" />

      <div className="p-4 lg:p-8">
        {/* Top Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex flex-1 flex-col gap-4 sm:flex-row">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-admin-brown/40" />
              <input
                type="text"
                placeholder="Search customers..."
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
              <option value="All">All Status</option>
              <option value="Active">Active</option>
              <option value="Inactive">Inactive</option>
            </select>
          </div>
        </motion.div>

        {/* Customers Table */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="overflow-hidden rounded-2xl border border-admin-border bg-white shadow-sm"
        >
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-admin-border bg-admin-cream/50">
                  <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Customer</th>
                  <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Contact</th>
                  <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Orders</th>
                  <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Total Spent</th>
                  <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Last Order</th>
                  <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Status</th>
                  <th className="p-4 text-right text-sm font-medium text-admin-brown/60">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-admin-border">
                {filteredCustomers.map((customer, index) => (
                  <motion.tr
                    key={customer.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="group transition-colors hover:bg-admin-cream/30"
                  >
                    <td className="p-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={customer.avatar}
                          alt={customer.name}
                          className="h-10 w-10 rounded-full object-cover"
                        />
                        <span className="font-medium text-admin-brown">{customer.name}</span>
                      </div>
                    </td>
                    <td className="p-4">
                      <div className="space-y-1">
                        <p className="text-sm text-admin-brown">{customer.email}</p>
                        <p className="text-xs text-admin-brown/60">{customer.phone}</p>
                      </div>
                    </td>
                    <td className="p-4">
                      <span className="font-medium text-admin-brown">{customer.ordersCount}</span>
                    </td>
                    <td className="p-4">
                      <span className="font-semibold text-admin-brown">
                        ₹{customer.totalSpent.toLocaleString("en-IN")}
                      </span>
                    </td>
                    <td className="p-4">
                      <span className="text-sm text-admin-brown/60">
                        {formatDate(customer.lastOrderDate)}
                      </span>
                    </td>
                    <td className="p-4">
                      <span
                        className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium capitalize",
                          customer.status === "active"
                            ? "bg-green-100 text-green-700"
                            : "bg-gray-100 text-gray-600"
                        )}
                      >
                        {customer.status}
                      </span>
                    </td>
                    <td className="p-4 text-right">
                      <button
                        onClick={() => setSelectedCustomer(customer)}
                        className="inline-flex items-center gap-1 rounded-lg bg-admin-gold/10 px-3 py-1.5 text-sm font-medium text-admin-gold transition-colors hover:bg-admin-gold hover:text-white"
                      >
                        <Eye className="h-4 w-4" />
                        View
                      </button>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Customer Details Modal */}
        <AnimatePresence>
          {selectedCustomer && (
            <>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={() => setSelectedCustomer(null)}
                className="fixed inset-0 z-50 bg-black/50"
              />
              <motion.div
                initial={{ opacity: 0, x: "100%" }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: "100%" }}
                transition={{ type: "spring", damping: 25, stiffness: 200 }}
                className="fixed bottom-0 right-0 top-0 z-50 w-full max-w-md overflow-y-auto bg-white p-6 shadow-2xl"
              >
                <div className="mb-6 flex items-center justify-between">
                  <h2 className="text-lg font-semibold text-admin-brown">Customer Details</h2>
                  <button
                    onClick={() => setSelectedCustomer(null)}
                    className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-admin-cream hover:text-admin-brown"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                {/* Customer Profile */}
                <div className="mb-6 text-center">
                  <img
                    src={selectedCustomer.avatar}
                    alt={selectedCustomer.name}
                    className="mx-auto mb-4 h-20 w-20 rounded-full object-cover"
                  />
                  <h3 className="text-xl font-semibold text-admin-brown">{selectedCustomer.name}</h3>
                  <span
                    className={cn(
                      "mt-2 inline-block rounded-full px-3 py-1 text-xs font-medium capitalize",
                      selectedCustomer.status === "active"
                        ? "bg-green-100 text-green-700"
                        : "bg-gray-100 text-gray-600"
                    )}
                  >
                    {selectedCustomer.status}
                  </span>
                </div>

                {/* Contact Info */}
                <div className="mb-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl bg-admin-cream/50 p-3">
                    <Mail className="h-5 w-5 text-admin-brown/40" />
                    <span className="text-sm text-admin-brown">{selectedCustomer.email}</span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-admin-cream/50 p-3">
                    <Phone className="h-5 w-5 text-admin-brown/40" />
                    <span className="text-sm text-admin-brown">{selectedCustomer.phone}</span>
                  </div>
                </div>

                {/* Stats */}
                <div className="mb-6 grid grid-cols-2 gap-4">
                  <div className="rounded-xl border border-admin-border p-4 text-center">
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-admin-gold/10">
                      <ShoppingBag className="h-5 w-5 text-admin-gold" />
                    </div>
                    <p className="text-2xl font-bold text-admin-brown">{selectedCustomer.ordersCount}</p>
                    <p className="text-xs text-admin-brown/60">Total Orders</p>
                  </div>
                  <div className="rounded-xl border border-admin-border p-4 text-center">
                    <div className="mx-auto mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-admin-gold/10">
                      <IndianRupee className="h-5 w-5 text-admin-gold" />
                    </div>
                    <p className="text-2xl font-bold text-admin-brown">
                      ₹{(selectedCustomer.totalSpent / 1000).toFixed(1)}k
                    </p>
                    <p className="text-xs text-admin-brown/60">Total Spent</p>
                  </div>
                </div>

                {/* Dates */}
                <div className="space-y-3">
                  <div className="flex items-center justify-between rounded-xl bg-admin-cream/50 p-3">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-admin-brown/40" />
                      <span className="text-sm text-admin-brown/60">Member Since</span>
                    </div>
                    <span className="text-sm font-medium text-admin-brown">
                      {formatDate(selectedCustomer.joinedAt)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded-xl bg-admin-cream/50 p-3">
                    <div className="flex items-center gap-2">
                      <ShoppingBag className="h-4 w-4 text-admin-brown/40" />
                      <span className="text-sm text-admin-brown/60">Last Order</span>
                    </div>
                    <span className="text-sm font-medium text-admin-brown">
                      {formatDate(selectedCustomer.lastOrderDate)}
                    </span>
                  </div>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>
    </div>
  )
}
