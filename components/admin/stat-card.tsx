"use client"

import { motion } from "framer-motion"
import { LucideIcon, TrendingUp, TrendingDown } from "lucide-react"
import { cn } from "@/lib/utils"

interface StatCardProps {
  title: string
  value: string | number
  trend?: number
  icon: LucideIcon
  prefix?: string
  delay?: number
}

export function StatCard({ title, value, trend, icon: Icon, prefix = "", delay = 0 }: StatCardProps) {
  const isPositive = trend && trend > 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.4 }}
      className="group rounded-2xl border border-admin-border bg-white p-6 shadow-sm transition-all duration-300 hover:border-admin-gold/30 hover:shadow-lg hover:shadow-admin-gold/5"
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-admin-brown/60">{title}</p>
          <p className="mt-2 text-3xl font-bold text-admin-brown">
            {prefix}{typeof value === "number" ? value.toLocaleString("en-IN") : value}
          </p>
          {trend !== undefined && (
            <div className={cn(
              "mt-2 flex items-center gap-1 text-sm font-medium",
              isPositive ? "text-green-600" : "text-red-500"
            )}>
              {isPositive ? (
                <TrendingUp className="h-4 w-4" />
              ) : (
                <TrendingDown className="h-4 w-4" />
              )}
              <span>{Math.abs(trend)}%</span>
              <span className="text-admin-brown/40">vs last month</span>
            </div>
          )}
        </div>
        <div className="rounded-xl bg-admin-gold/10 p-3 transition-colors group-hover:bg-admin-gold/20">
          <Icon className="h-6 w-6 text-admin-gold" />
        </div>
      </div>
    </motion.div>
  )
}
