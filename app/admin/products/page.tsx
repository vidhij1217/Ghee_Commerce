"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
  Search,
  Filter,
  Plus,
  Edit2,
  Trash2,
  ChevronLeft,
  ChevronRight,
  MoreVertical,
  Grid3X3,
  List,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { adminProducts, type AdminProduct } from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"
import Link from "next/link"
import Image from "next/image"

const categories = ["All", "A2 Gir Cow Ghee", "Pure Desi Ghee", "Wellness Ghee", "Flavoured Ghee"]
const statuses = ["All", "Active", "Draft", "Out of Stock"]

const statusStyles = {
  active: "bg-green-100 text-green-700",
  draft: "bg-gray-100 text-gray-600",
  out_of_stock: "bg-red-100 text-red-600",
}

export default function ProductsPage() {
  const [searchQuery, setSearchQuery] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("All")
  const [selectedStatus, setSelectedStatus] = useState("All")
  const [viewMode, setViewMode] = useState<"grid" | "list">("list")
  const [selectedProducts, setSelectedProducts] = useState<string[]>([])
  const [currentPage, setCurrentPage] = useState(1)
  const productsPerPage = 6

  const filteredProducts = adminProducts.filter((product) => {
    const matchesSearch = product.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesCategory = selectedCategory === "All" || product.category === selectedCategory
    const matchesStatus = selectedStatus === "All" || product.status === selectedStatus.toLowerCase().replace(" ", "_")
    return matchesSearch && matchesCategory && matchesStatus
  })

  const totalPages = Math.ceil(filteredProducts.length / productsPerPage)
  const paginatedProducts = filteredProducts.slice(
    (currentPage - 1) * productsPerPage,
    currentPage * productsPerPage
  )

  const toggleSelectAll = () => {
    if (selectedProducts.length === paginatedProducts.length) {
      setSelectedProducts([])
    } else {
      setSelectedProducts(paginatedProducts.map((p) => p.id))
    }
  }

  const toggleSelectProduct = (id: string) => {
    setSelectedProducts((prev) =>
      prev.includes(id) ? prev.filter((p) => p !== id) : [...prev, id]
    )
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Products" subtitle="Manage your product inventory" />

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
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full rounded-xl border border-admin-border bg-white py-3 pl-10 pr-4 text-sm text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
              />
            </div>

            {/* Category Filter */}
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="rounded-xl border border-admin-border bg-white px-4 py-3 text-sm text-admin-brown focus:border-admin-gold focus:outline-none"
            >
              {categories.map((cat) => (
                <option key={cat} value={cat}>{cat}</option>
              ))}
            </select>

            {/* Status Filter */}
            <select
              value={selectedStatus}
              onChange={(e) => setSelectedStatus(e.target.value)}
              className="rounded-xl border border-admin-border bg-white px-4 py-3 text-sm text-admin-brown focus:border-admin-gold focus:outline-none"
            >
              {statuses.map((status) => (
                <option key={status} value={status}>{status}</option>
              ))}
            </select>
          </div>

          <div className="flex items-center gap-3">
            {/* View Toggle */}
            <div className="flex items-center rounded-xl border border-admin-border bg-white p-1">
              <button
                onClick={() => setViewMode("list")}
                className={cn(
                  "rounded-lg p-2 transition-colors",
                  viewMode === "list" ? "bg-admin-gold text-white" : "text-admin-brown/60 hover:text-admin-brown"
                )}
              >
                <List className="h-4 w-4" />
              </button>
              <button
                onClick={() => setViewMode("grid")}
                className={cn(
                  "rounded-lg p-2 transition-colors",
                  viewMode === "grid" ? "bg-admin-gold text-white" : "text-admin-brown/60 hover:text-admin-brown"
                )}
              >
                <Grid3X3 className="h-4 w-4" />
              </button>
            </div>

            {/* Add Product Button */}
            <Link
              href="/admin/products/new"
              className="flex items-center gap-2 rounded-xl bg-admin-gold px-4 py-3 text-sm font-medium text-white shadow-lg shadow-admin-gold/25 transition-all hover:bg-admin-brown"
            >
              <Plus className="h-4 w-4" />
              <span>Add Product</span>
            </Link>
          </div>
        </motion.div>

        {/* Bulk Actions */}
        <AnimatePresence>
          {selectedProducts.length > 0 && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="mb-4 overflow-hidden"
            >
              <div className="flex items-center gap-4 rounded-xl bg-admin-gold/10 p-4">
                <span className="text-sm font-medium text-admin-brown">
                  {selectedProducts.length} products selected
                </span>
                <button className="rounded-lg bg-red-500 px-3 py-1.5 text-sm font-medium text-white transition-colors hover:bg-red-600">
                  Delete Selected
                </button>
                <button className="rounded-lg bg-white px-3 py-1.5 text-sm font-medium text-admin-brown transition-colors hover:bg-admin-cream">
                  Update Status
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Products List/Grid */}
        {viewMode === "list" ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="overflow-hidden rounded-2xl border border-admin-border bg-white shadow-sm"
          >
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-admin-border bg-admin-cream/50">
                    <th className="p-4 text-left">
                      <input
                        type="checkbox"
                        checked={selectedProducts.length === paginatedProducts.length && paginatedProducts.length > 0}
                        onChange={toggleSelectAll}
                        className="h-4 w-4 rounded border-admin-border text-admin-gold focus:ring-admin-gold"
                      />
                    </th>
                    <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Product</th>
                    <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Category</th>
                    <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Price</th>
                    <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Stock</th>
                    <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Status</th>
                    <th className="p-4 text-left text-sm font-medium text-admin-brown/60">Discount</th>
                    <th className="p-4 text-right text-sm font-medium text-admin-brown/60">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-admin-border">
                  {paginatedProducts.map((product, index) => (
                    <motion.tr
                      key={product.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: index * 0.05 }}
                      className="group transition-colors hover:bg-admin-cream/30"
                    >
                      <td className="p-4">
                        <input
                          type="checkbox"
                          checked={selectedProducts.includes(product.id)}
                          onChange={() => toggleSelectProduct(product.id)}
                          className="h-4 w-4 rounded border-admin-border text-admin-gold focus:ring-admin-gold"
                        />
                      </td>
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="relative h-12 w-12 overflow-hidden rounded-xl bg-admin-cream">
                            <Image
                              src={product.image}
                              alt={product.name}
                              fill
                              className="object-cover"
                            />
                          </div>
                          <div>
                            <p className="font-medium text-admin-brown">{product.name}</p>
                            <p className="text-xs text-admin-brown/60">{product.weight}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-4">
                        <span className="rounded-lg bg-admin-cream px-2 py-1 text-sm text-admin-brown">
                          {product.category}
                        </span>
                      </td>
                      <td className="p-4">
                        <div>
                          <span className="font-semibold text-admin-brown">₹{product.price}</span>
                          {product.originalPrice > product.price && (
                            <span className="ml-2 text-sm text-admin-brown/50 line-through">
                              ₹{product.originalPrice}
                            </span>
                          )}
                        </div>
                      </td>
                      <td className="p-4">
                        <span className={cn(
                          "font-medium",
                          product.stock === 0 ? "text-red-500" : product.stock < 50 ? "text-yellow-600" : "text-admin-brown"
                        )}>
                          {product.stock}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className={cn(
                          "rounded-full px-3 py-1 text-xs font-medium capitalize",
                          statusStyles[product.status]
                        )}>
                          {product.status.replace("_", " ")}
                        </span>
                      </td>
                      <td className="p-4">
                        <span className="rounded-lg bg-green-100 px-2 py-1 text-sm font-medium text-green-700">
                          {product.discount}% OFF
                        </span>
                      </td>
                      <td className="p-4">
                        <div className="flex items-center justify-end gap-2">
                          <Link
                            href={`/admin/products/${product.id}/edit`}
                            className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-admin-cream hover:text-admin-gold"
                          >
                            <Edit2 className="h-4 w-4" />
                          </Link>
                          <button className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-red-50 hover:text-red-500">
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
          >
            {paginatedProducts.map((product, index) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="group overflow-hidden rounded-2xl border border-admin-border bg-white shadow-sm transition-all hover:border-admin-gold/30 hover:shadow-lg"
              >
                <div className="relative aspect-square overflow-hidden bg-admin-cream">
                  <Image
                    src={product.image}
                    alt={product.name}
                    fill
                    className="object-cover transition-transform group-hover:scale-105"
                  />
                  <div className="absolute right-2 top-2 flex gap-1">
                    <span className={cn(
                      "rounded-full px-2 py-1 text-xs font-medium capitalize",
                      statusStyles[product.status]
                    )}>
                      {product.status.replace("_", " ")}
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={selectedProducts.includes(product.id)}
                    onChange={() => toggleSelectProduct(product.id)}
                    className="absolute left-3 top-3 h-4 w-4 rounded border-admin-border text-admin-gold focus:ring-admin-gold"
                  />
                </div>
                <div className="p-4">
                  <div className="mb-2 flex items-start justify-between">
                    <div>
                      <h3 className="font-semibold text-admin-brown">{product.name}</h3>
                      <p className="text-sm text-admin-brown/60">{product.category}</p>
                    </div>
                    <span className="rounded-lg bg-green-100 px-2 py-1 text-xs font-medium text-green-700">
                      {product.discount}% OFF
                    </span>
                  </div>
                  <div className="mb-4 flex items-center gap-2">
                    <span className="text-lg font-bold text-admin-brown">₹{product.price}</span>
                    {product.originalPrice > product.price && (
                      <span className="text-sm text-admin-brown/50 line-through">₹{product.originalPrice}</span>
                    )}
                  </div>
                  <div className="flex items-center justify-between">
                    <span className={cn(
                      "text-sm font-medium",
                      product.stock === 0 ? "text-red-500" : product.stock < 50 ? "text-yellow-600" : "text-admin-brown/60"
                    )}>
                      Stock: {product.stock}
                    </span>
                    <div className="flex gap-2">
                      <Link
                        href={`/admin/products/${product.id}/edit`}
                        className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-admin-cream hover:text-admin-gold"
                      >
                        <Edit2 className="h-4 w-4" />
                      </Link>
                      <button className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-red-50 hover:text-red-500">
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="mt-6 flex items-center justify-between"
          >
            <p className="text-sm text-admin-brown/60">
              Showing {(currentPage - 1) * productsPerPage + 1} to{" "}
              {Math.min(currentPage * productsPerPage, filteredProducts.length)} of {filteredProducts.length} products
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
