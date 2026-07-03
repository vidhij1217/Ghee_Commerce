"use client"

import { useState, useCallback } from "react"
import { motion } from "framer-motion"
import { Upload, X, Image as ImageIcon, Save, Send } from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { cn } from "@/lib/utils"

const categories = ["A2 Gir Cow Ghee", "Pure Desi Ghee", "Wellness Ghee", "Flavoured Ghee"]

export default function AddProductPage() {
  const [formData, setFormData] = useState({
    name: "",
    description: "",
    category: "",
    price: "",
    discount: "",
    stock: "",
    weight: "",
    benefits: "",
    ingredients: "",
    status: "draft",
  })
  const [images, setImages] = useState<string[]>([])
  const [dragActive, setDragActive] = useState(false)

  const handleDrag = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    if (e.type === "dragenter" || e.type === "dragover") {
      setDragActive(true)
    } else if (e.type === "dragleave") {
      setDragActive(false)
    }
  }, [])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    e.stopPropagation()
    setDragActive(false)

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      // In a real app, you'd upload the file here
      const file = e.dataTransfer.files[0]
      const reader = new FileReader()
      reader.onload = (event) => {
        if (event.target?.result) {
          setImages((prev) => [...prev, event.target!.result as string])
        }
      }
      reader.readAsDataURL(file)
    }
  }, [])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }))
  }

  const removeImage = (index: number) => {
    setImages((prev) => prev.filter((_, i) => i !== index))
  }

  const handleSubmit = (action: "draft" | "publish") => {
    // In a real app, you'd submit the form here
    console.log("Submitting:", { ...formData, images, action })
    alert(`Product ${action === "draft" ? "saved as draft" : "published"}!`)
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Add Product" subtitle="Create a new product listing" />

      <div className="p-4 lg:p-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-auto max-w-4xl"
        >
          <div className="space-y-6">
            {/* Basic Information */}
            <div className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold text-admin-brown">Basic Information</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Product Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter product name"
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    placeholder="Enter product description"
                    rows={4}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-sm font-medium text-admin-brown">
                      Category <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="category"
                      value={formData.category}
                      onChange={handleChange}
                      className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                    >
                      <option value="">Select category</option>
                      {categories.map((cat) => (
                        <option key={cat} value={cat}>{cat}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="mb-2 block text-sm font-medium text-admin-brown">
                      Product Weight <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      placeholder="e.g., 500ml, 1L"
                      className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Pricing & Stock */}
            <div className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold text-admin-brown">Pricing & Stock</h2>
              
              <div className="grid gap-4 sm:grid-cols-3">
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Price (₹) <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Discount (%)
                  </label>
                  <input
                    type="number"
                    name="discount"
                    value={formData.discount}
                    onChange={handleChange}
                    placeholder="0"
                    max={100}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Stock Quantity <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    name="stock"
                    value={formData.stock}
                    onChange={handleChange}
                    placeholder="0"
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>
              </div>
            </div>

            {/* Product Details */}
            <div className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold text-admin-brown">Product Details</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Benefits
                  </label>
                  <textarea
                    name="benefits"
                    value={formData.benefits}
                    onChange={handleChange}
                    placeholder="Enter product benefits (one per line)"
                    rows={3}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Ingredients
                  </label>
                  <textarea
                    name="ingredients"
                    value={formData.ingredients}
                    onChange={handleChange}
                    placeholder="Enter ingredients"
                    rows={2}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>

                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">
                    Product Status
                  </label>
                  <div className="flex gap-4">
                    {["draft", "active"].map((status) => (
                      <label key={status} className="flex cursor-pointer items-center gap-2">
                        <input
                          type="radio"
                          name="status"
                          value={status}
                          checked={formData.status === status}
                          onChange={handleChange}
                          className="h-4 w-4 border-admin-border text-admin-gold focus:ring-admin-gold"
                        />
                        <span className="text-sm capitalize text-admin-brown">{status}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Product Images */}
            <div className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm">
              <h2 className="mb-6 text-lg font-semibold text-admin-brown">Product Images</h2>
              
              {/* Drag & Drop Zone */}
              <div
                onDragEnter={handleDrag}
                onDragLeave={handleDrag}
                onDragOver={handleDrag}
                onDrop={handleDrop}
                className={cn(
                  "relative rounded-xl border-2 border-dashed p-8 text-center transition-colors",
                  dragActive
                    ? "border-admin-gold bg-admin-gold/5"
                    : "border-admin-border hover:border-admin-gold/50"
                )}
              >
                <input
                  type="file"
                  accept="image/*"
                  multiple
                  onChange={(e) => {
                    const files = e.target.files
                    if (files) {
                      Array.from(files).forEach((file) => {
                        const reader = new FileReader()
                        reader.onload = (event) => {
                          if (event.target?.result) {
                            setImages((prev) => [...prev, event.target!.result as string])
                          }
                        }
                        reader.readAsDataURL(file)
                      })
                    }
                  }}
                  className="absolute inset-0 cursor-pointer opacity-0"
                />
                <Upload className="mx-auto h-12 w-12 text-admin-brown/40" />
                <p className="mt-4 text-sm font-medium text-admin-brown">
                  Drag and drop images here, or click to browse
                </p>
                <p className="mt-1 text-xs text-admin-brown/60">
                  PNG, JPG, GIF up to 5MB
                </p>
              </div>

              {/* Image Previews */}
              {images.length > 0 && (
                <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
                  {images.map((image, index) => (
                    <motion.div
                      key={index}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      className="group relative aspect-square overflow-hidden rounded-xl border border-admin-border bg-admin-cream"
                    >
                      <img
                        src={image}
                        alt={`Preview ${index + 1}`}
                        className="h-full w-full object-cover"
                      />
                      <button
                        onClick={() => removeImage(index)}
                        className="absolute right-2 top-2 rounded-full bg-red-500 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
                      >
                        <X className="h-3 w-3" />
                      </button>
                      {index === 0 && (
                        <span className="absolute bottom-2 left-2 rounded-lg bg-admin-gold px-2 py-1 text-xs font-medium text-white">
                          Primary
                        </span>
                      )}
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col gap-3 sm:flex-row sm:justify-end">
              <button
                onClick={() => handleSubmit("draft")}
                className="flex items-center justify-center gap-2 rounded-xl border border-admin-border bg-white px-6 py-3 text-sm font-medium text-admin-brown transition-all hover:border-admin-gold hover:text-admin-gold"
              >
                <Save className="h-4 w-4" />
                Save Draft
              </button>
              <button
                onClick={() => handleSubmit("publish")}
                className="flex items-center justify-center gap-2 rounded-xl bg-admin-gold px-6 py-3 text-sm font-medium text-white shadow-lg shadow-admin-gold/25 transition-all hover:bg-admin-brown"
              >
                <Send className="h-4 w-4" />
                Publish Product
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}
