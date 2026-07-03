"use client"

import { motion } from "framer-motion"
import {
  Star,
  CheckCircle,
  XCircle,
  Clock,
  Filter,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { reviews, type Review } from "@/lib/data/admin-data"
import { cn } from "@/lib/utils"
import { useState } from "react"

const statusColors = {
  pending: "bg-yellow-100 text-yellow-700",
  approved: "bg-green-100 text-green-700",
  rejected: "bg-red-100 text-red-600",
}

const statusIcons = {
  pending: Clock,
  approved: CheckCircle,
  rejected: XCircle,
}

export default function ReviewsPage() {
  const [filter, setFilter] = useState("all")
  const [reviewsList, setReviewsList] = useState(reviews)

  const filteredReviews = reviewsList.filter((review) => {
    if (filter === "all") return true
    return review.status === filter
  })

  const updateReviewStatus = (id: string, status: "approved" | "rejected") => {
    setReviewsList((prev) =>
      prev.map((review) =>
        review.id === id ? { ...review, status } : review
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

  const renderStars = (rating: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star
        key={i}
        className={cn(
          "h-4 w-4",
          i < rating ? "fill-admin-gold text-admin-gold" : "text-admin-border"
        )}
      />
    ))
  }

  const pendingCount = reviewsList.filter((r) => r.status === "pending").length

  return (
    <div className="min-h-screen">
      <AdminHeader title="Reviews" subtitle="Moderate customer reviews" />

      <div className="p-4 lg:p-8">
        {/* Top Controls */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-6 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between"
        >
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 rounded-xl bg-yellow-100 px-4 py-2">
              <Clock className="h-4 w-4 text-yellow-700" />
              <span className="text-sm font-medium text-yellow-700">
                {pendingCount} pending review{pendingCount !== 1 ? "s" : ""}
              </span>
            </div>
          </div>

          {/* Filter */}
          <div className="flex items-center gap-2">
            <Filter className="h-4 w-4 text-admin-brown/40" />
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="rounded-xl border border-admin-border bg-white px-4 py-2.5 text-sm text-admin-brown focus:border-admin-gold focus:outline-none"
            >
              <option value="all">All Reviews</option>
              <option value="pending">Pending</option>
              <option value="approved">Approved</option>
              <option value="rejected">Rejected</option>
            </select>
          </div>
        </motion.div>

        {/* Reviews Grid */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredReviews.map((review, index) => {
            const StatusIcon = statusIcons[review.status]

            return (
              <motion.div
                key={review.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.05 }}
                className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm transition-all hover:border-admin-gold/30 hover:shadow-lg"
              >
                {/* Header */}
                <div className="mb-4 flex items-start justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={review.customer.avatar}
                      alt={review.customer.name}
                      className="h-10 w-10 rounded-full object-cover"
                    />
                    <div>
                      <p className="font-medium text-admin-brown">{review.customer.name}</p>
                      <p className="text-xs text-admin-brown/60">{formatDate(review.createdAt)}</p>
                    </div>
                  </div>
                  <span className={cn(
                    "flex items-center gap-1 rounded-full px-2 py-1 text-xs font-medium capitalize",
                    statusColors[review.status]
                  )}>
                    <StatusIcon className="h-3 w-3" />
                    {review.status}
                  </span>
                </div>

                {/* Product & Rating */}
                <div className="mb-4">
                  <p className="mb-2 text-sm font-medium text-admin-gold">{review.product}</p>
                  <div className="flex items-center gap-1">
                    {renderStars(review.rating)}
                  </div>
                </div>

                {/* Review Text */}
                <p className="mb-4 text-sm leading-relaxed text-admin-brown/80">
                  &quot;{review.review}&quot;
                </p>

                {/* Actions */}
                {review.status === "pending" && (
                  <div className="flex gap-2 border-t border-admin-border pt-4">
                    <button
                      onClick={() => updateReviewStatus(review.id, "approved")}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-green-100 py-2.5 text-sm font-medium text-green-700 transition-colors hover:bg-green-200"
                    >
                      <CheckCircle className="h-4 w-4" />
                      Approve
                    </button>
                    <button
                      onClick={() => updateReviewStatus(review.id, "rejected")}
                      className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-red-100 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-200"
                    >
                      <XCircle className="h-4 w-4" />
                      Reject
                    </button>
                  </div>
                )}
              </motion.div>
            )
          })}
        </div>

        {filteredReviews.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center rounded-2xl border border-admin-border bg-white py-16"
          >
            <Star className="mb-4 h-12 w-12 text-admin-brown/20" />
            <p className="text-lg font-medium text-admin-brown/60">No reviews found</p>
            <p className="text-sm text-admin-brown/40">
              {filter === "all" ? "No reviews yet" : `No ${filter} reviews`}
            </p>
          </motion.div>
        )}
      </div>
    </div>
  )
}
