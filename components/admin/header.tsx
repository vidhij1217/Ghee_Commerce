"use client"

import { Bell, Search, User } from "lucide-react"
import { motion } from "framer-motion"

interface AdminHeaderProps {
  title: string
  subtitle?: string
}

export function AdminHeader({ title, subtitle }: AdminHeaderProps) {
  return (
    <header className="sticky top-0 z-20 border-b border-admin-border bg-white/80 backdrop-blur-md lg:top-0">
      <div className="flex h-16 items-center justify-between px-4 lg:h-20 lg:px-8">
        <div className="pt-16 lg:pt-0">
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-xl font-bold text-admin-brown lg:text-2xl"
          >
            {title}
          </motion.h1>
          {subtitle && (
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.1 }}
              className="text-sm text-admin-brown/60"
            >
              {subtitle}
            </motion.p>
          )}
        </div>

        <div className="flex items-center gap-2 lg:gap-4">
          {/* Search */}
          <div className="relative hidden md:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-admin-brown/40" />
            <input
              type="text"
              placeholder="Search..."
              className="w-64 rounded-xl border border-admin-border bg-admin-cream/50 py-2.5 pl-10 pr-4 text-sm text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
            />
          </div>

          {/* Notifications */}
          <button className="relative rounded-xl border border-admin-border bg-white p-2.5 text-admin-brown/60 transition-all hover:border-admin-gold hover:text-admin-gold">
            <Bell className="h-5 w-5" />
            <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-admin-gold text-xs font-medium text-white">
              3
            </span>
          </button>

          {/* Profile */}
          <button className="flex items-center gap-3 rounded-xl border border-admin-border bg-white px-3 py-2 transition-all hover:border-admin-gold">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-admin-gold/10">
              <User className="h-4 w-4 text-admin-gold" />
            </div>
            <div className="hidden text-left lg:block">
              <p className="text-sm font-medium text-admin-brown">Admin</p>
              <p className="text-xs text-admin-brown/60">Super Admin</p>
            </div>
          </button>
        </div>
      </div>
    </header>
  )
}
