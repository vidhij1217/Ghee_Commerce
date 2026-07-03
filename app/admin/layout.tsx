import { AdminSidebar } from "@/components/admin/sidebar"
import { Poppins } from "next/font/google"

const poppins = Poppins({ 
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-poppins"
})

export const metadata = {
  title: "Admin Dashboard - Gaushala Pure",
  description: "Manage your premium ghee ecommerce store",
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div className={`${poppins.variable} min-h-screen bg-admin-cream/30 font-sans`}>
      <AdminSidebar />
      <main className="pt-16 lg:ml-64 lg:pt-0">
        {children}
      </main>
    </div>
  )
}
