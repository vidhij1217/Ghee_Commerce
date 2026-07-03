"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Plus,
  Edit2,
  Trash2,
  Calendar,
  Percent,
  Tag,
  Gift,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { offers, type Offer } from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"

const discountTypeIcons = {
  percentage: Percent,
  fixed: Tag,
  bogo: Gift,
}

export default function OffersPage() {
  const [offersList, setOffersList] = useState(offers)
  const [showModal, setShowModal] = useState(false)

  const toggleOffer = (id: string) => {
    setOffersList((prev) =>
      prev.map((offer) =>
        offer.id === id ? { ...offer, isActive: !offer.isActive } : offer
      )
    )
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    })
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Offers" subtitle="Manage promotional offers and discounts" />

      <div className="p-4 lg:p-8">
        {/* Top Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex items-center justify-between"
        >
          <div>
            <p className="text-sm text-admin-brown/60">
              {offersList.filter((o) => o.isActive).length} active offers
            </p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 rounded-xl bg-admin-gold px-4 py-3 text-sm font-medium text-white shadow-lg shadow-admin-gold/25 transition-all hover:bg-admin-brown"
          >
            <Plus className="h-4 w-4" />
            Create Offer
          </button>
        </motion.div>

        {/* Offers Grid */}
        <div className="grid gap-6 md:grid-cols-2">
          {offersList.map((offer, index) => {
            const Icon = discountTypeIcons[offer.discountType]
            const isExpired = new Date(offer.endDate) < new Date()

            return (
              <motion.div
                key={offer.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={cn(
                  "relative overflow-hidden rounded-2xl border bg-white p-6 shadow-sm transition-all",
                  offer.isActive && !isExpired
                    ? "border-admin-gold/30"
                    : "border-admin-border opacity-75"
                )}
              >
                {/* Status Badge */}
                <div className="absolute right-4 top-4">
                  <span
                    className={cn(
                      "rounded-full px-3 py-1 text-xs font-medium",
                      offer.isActive && !isExpired
                        ? "bg-green-100 text-green-700"
                        : isExpired
                        ? "bg-red-100 text-red-600"
                        : "bg-gray-100 text-gray-600"
                    )}
                  >
                    {isExpired ? "Expired" : offer.isActive ? "Active" : "Inactive"}
                  </span>
                </div>

                {/* Offer Icon & Title */}
                <div className="mb-4 flex items-start gap-4">
                  <div className={cn(
                    "flex h-14 w-14 items-center justify-center rounded-xl",
                    offer.discountType === "percentage" && "bg-blue-100",
                    offer.discountType === "fixed" && "bg-green-100",
                    offer.discountType === "bogo" && "bg-purple-100"
                  )}>
                    <Icon className={cn(
                      "h-6 w-6",
                      offer.discountType === "percentage" && "text-blue-600",
                      offer.discountType === "fixed" && "text-green-600",
                      offer.discountType === "bogo" && "text-purple-600"
                    )} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold text-admin-brown">{offer.title}</h3>
                    <p className="text-sm text-admin-brown/60">{offer.description}</p>
                  </div>
                </div>

                {/* Coupon Code */}
                <div className="mb-4 flex items-center gap-2 rounded-xl bg-admin-cream/50 p-3">
                  <span className="text-sm text-admin-brown/60">Code:</span>
                  <span className="font-mono font-semibold text-admin-gold">{offer.code}</span>
                </div>

                {/* Date Range */}
                <div className="mb-4 flex items-center gap-2 text-sm text-admin-brown/60">
                  <Calendar className="h-4 w-4" />
                  <span>{formatDate(offer.startDate)} - {formatDate(offer.endDate)}</span>
                </div>

                {/* Usage Stats */}
                <div className="mb-4">
                  <div className="mb-2 flex items-center justify-between text-sm">
                    <span className="text-admin-brown/60">Usage</span>
                    <span className="font-medium text-admin-brown">
                      {offer.usageCount} / {offer.maxUsage}
                    </span>
                  </div>
                  <div className="h-2 overflow-hidden rounded-full bg-admin-cream">
                    <div
                      className="h-full rounded-full bg-admin-gold transition-all"
                      style={{ width: `${(offer.usageCount / offer.maxUsage) * 100}%` }}
                    />
                  </div>
                </div>

                {/* Actions */}
                <div className="flex items-center justify-between border-t border-admin-border pt-4">
                  <label className="flex cursor-pointer items-center gap-2">
                    <div className="relative">
                      <input
                        type="checkbox"
                        checked={offer.isActive}
                        onChange={() => toggleOffer(offer.id)}
                        disabled={isExpired}
                        className="sr-only"
                      />
                      <div className={cn(
                        "h-6 w-11 rounded-full transition-colors",
                        offer.isActive && !isExpired ? "bg-admin-gold" : "bg-admin-border"
                      )}>
                        <div className={cn(
                          "absolute top-0.5 h-5 w-5 rounded-full bg-white shadow-sm transition-transform",
                          offer.isActive && !isExpired ? "translate-x-5" : "translate-x-0.5"
                        )} />
                      </div>
                    </div>
                    <span className="text-sm text-admin-brown/60">
                      {offer.isActive ? "Active" : "Inactive"}
                    </span>
                  </label>
                  <div className="flex gap-2">
                    <button className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-admin-cream hover:text-admin-gold">
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button className="rounded-lg p-2 text-admin-brown/60 transition-colors hover:bg-red-50 hover:text-red-500">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Create Offer Modal would go here */}
      </div>
    </div>
  )
}
