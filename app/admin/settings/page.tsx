"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import {
  Store,
  Upload,
  Phone,
  MapPin,
  Truck,
  CreditCard,
  Bell,
  Globe,
  Save,
} from "lucide-react"
import { AdminHeader } from "@/components/admin/header"
import { cn } from "@/lib/utils"

export default function SettingsPage() {
  const [settings, setSettings] = useState({
    storeName: "Gaushala Pure",
    storeEmail: "contact@gaudharaghee.com",
    storePhone: "+91 98765 43210",
    storeAddress: "123, Golden Lane, Anand, Gujarat - 388001",
    deliveryCharges: "99",
    freeDeliveryAbove: "999",
    codEnabled: true,
    lowStockAlert: "50",
    orderNotifications: true,
    reviewNotifications: true,
    stockNotifications: true,
    facebook: "https://facebook.com/gaudharaghee",
    instagram: "https://instagram.com/gaudharaghee",
    twitter: "https://twitter.com/gaudharaghee",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target
    setSettings((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? (e.target as HTMLInputElement).checked : value,
    }))
  }

  const handleSubmit = () => {
    console.log("Saving settings:", settings)
    alert("Settings saved successfully!")
  }

  return (
    <div className="min-h-screen">
      <AdminHeader title="Settings" subtitle="Manage your store settings" />

      <div className="p-4 lg:p-8">
        <div className="mx-auto max-w-4xl space-y-6">
          {/* Store Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-admin-gold/10">
                <Store className="h-5 w-5 text-admin-gold" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-admin-brown">Store Information</h2>
                <p className="text-sm text-admin-brown/60">Basic details about your store</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Store Name</label>
                <input
                  type="text"
                  name="storeName"
                  value={settings.storeName}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                />
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">Email</label>
                  <input
                    type="email"
                    name="storeEmail"
                    value={settings.storeEmail}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">Phone</label>
                  <input
                    type="tel"
                    name="storePhone"
                    value={settings.storePhone}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>
              </div>

              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Address</label>
                <textarea
                  name="storeAddress"
                  value={settings.storeAddress}
                  onChange={handleChange}
                  rows={2}
                  className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                />
              </div>

              {/* Logo Upload */}
              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Brand Logo</label>
                <div className="flex items-center gap-4">
                  <div className="flex h-20 w-20 items-center justify-center rounded-xl border border-admin-border bg-admin-cream">
                    <span className="font-serif text-2xl font-bold text-admin-gold">G</span>
                  </div>
                  <button className="flex items-center gap-2 rounded-xl border border-admin-border bg-white px-4 py-2.5 text-sm font-medium text-admin-brown transition-colors hover:border-admin-gold hover:text-admin-gold">
                    <Upload className="h-4 w-4" />
                    Change Logo
                  </button>
                </div>
              </div>
            </div>
          </motion.div>

          {/* Delivery & Payment */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-admin-gold/10">
                <Truck className="h-5 w-5 text-admin-gold" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-admin-brown">Delivery & Payment</h2>
                <p className="text-sm text-admin-brown/60">Configure delivery and payment options</p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">Delivery Charges (₹)</label>
                  <input
                    type="number"
                    name="deliveryCharges"
                    value={settings.deliveryCharges}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>
                <div>
                  <label className="mb-2 block text-sm font-medium text-admin-brown">Free Delivery Above (₹)</label>
                  <input
                    type="number"
                    name="freeDeliveryAbove"
                    value={settings.freeDeliveryAbove}
                    onChange={handleChange}
                    className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                  />
                </div>
              </div>

              <div className="flex items-center justify-between rounded-xl bg-admin-cream/50 p-4">
                <div className="flex items-center gap-3">
                  <CreditCard className="h-5 w-5 text-admin-brown/60" />
                  <div>
                    <p className="font-medium text-admin-brown">Cash on Delivery</p>
                    <p className="text-sm text-admin-brown/60">Allow customers to pay on delivery</p>
                  </div>
                </div>
                <label className="relative inline-flex cursor-pointer items-center">
                  <input
                    type="checkbox"
                    name="codEnabled"
                    checked={settings.codEnabled}
                    onChange={handleChange}
                    className="peer sr-only"
                  />
                  <div className="peer h-6 w-11 rounded-full bg-admin-border after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-admin-gold peer-checked:after:translate-x-full"></div>
                </label>
              </div>
            </div>
          </motion.div>

          {/* Notifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-admin-gold/10">
                <Bell className="h-5 w-5 text-admin-gold" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-admin-brown">Notifications</h2>
                <p className="text-sm text-admin-brown/60">Manage notification preferences</p>
              </div>
            </div>

            <div className="space-y-4">
              {[
                { name: "orderNotifications", label: "New Order Notifications", desc: "Get notified when a new order is placed" },
                { name: "reviewNotifications", label: "Review Notifications", desc: "Get notified when customers leave reviews" },
                { name: "stockNotifications", label: "Low Stock Alerts", desc: "Get notified when products are running low" },
              ].map((notification) => (
                <div key={notification.name} className="flex items-center justify-between rounded-xl bg-admin-cream/50 p-4">
                  <div>
                    <p className="font-medium text-admin-brown">{notification.label}</p>
                    <p className="text-sm text-admin-brown/60">{notification.desc}</p>
                  </div>
                  <label className="relative inline-flex cursor-pointer items-center">
                    <input
                      type="checkbox"
                      name={notification.name}
                      checked={settings[notification.name as keyof typeof settings] as boolean}
                      onChange={handleChange}
                      className="peer sr-only"
                    />
                    <div className="peer h-6 w-11 rounded-full bg-admin-border after:absolute after:left-[2px] after:top-[2px] after:h-5 after:w-5 after:rounded-full after:bg-white after:transition-all after:content-[''] peer-checked:bg-admin-gold peer-checked:after:translate-x-full"></div>
                  </label>
                </div>
              ))}

              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Low Stock Alert Threshold</label>
                <input
                  type="number"
                  name="lowStockAlert"
                  value={settings.lowStockAlert}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                />
              </div>
            </div>
          </motion.div>

          {/* Social Media */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="rounded-2xl border border-admin-border bg-white p-6 shadow-sm"
          >
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-admin-gold/10">
                <Globe className="h-5 w-5 text-admin-gold" />
              </div>
              <div>
                <h2 className="text-lg font-semibold text-admin-brown">Social Media Links</h2>
                <p className="text-sm text-admin-brown/60">Connect your social media accounts</p>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Facebook</label>
                <input
                  type="url"
                  name="facebook"
                  value={settings.facebook}
                  onChange={handleChange}
                  placeholder="https://facebook.com/yourbrand"
                  className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Instagram</label>
                <input
                  type="url"
                  name="instagram"
                  value={settings.instagram}
                  onChange={handleChange}
                  placeholder="https://instagram.com/yourbrand"
                  className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                />
              </div>
              <div>
                <label className="mb-2 block text-sm font-medium text-admin-brown">Twitter</label>
                <input
                  type="url"
                  name="twitter"
                  value={settings.twitter}
                  onChange={handleChange}
                  placeholder="https://twitter.com/yourbrand"
                  className="w-full rounded-xl border border-admin-border bg-white px-4 py-3 text-admin-brown placeholder:text-admin-brown/40 focus:border-admin-gold focus:outline-none focus:ring-2 focus:ring-admin-gold/20"
                />
              </div>
            </div>
          </motion.div>

          {/* Save Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex justify-end"
          >
            <button
              onClick={handleSubmit}
              className="flex items-center gap-2 rounded-xl bg-admin-gold px-6 py-3 text-sm font-medium text-white shadow-lg shadow-admin-gold/25 transition-all hover:bg-admin-brown"
            >
              <Save className="h-4 w-4" />
              Save Settings
            </button>
          </motion.div>
        </div>
      </div>
    </div>
  )
}
