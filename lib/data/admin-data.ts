// Admin Dashboard Dummy Data

export const dashboardStats = {
  totalOrders: 1248,
  ordersTrend: 12.5,
  revenue: 847500,
  revenueTrend: 8.3,
  products: 24,
  productsTrend: 4.2,
  customers: 3256,
  customersTrend: 15.7,
}

export const revenueData = [
  { month: "Jan", revenue: 45000 },
  { month: "Feb", revenue: 52000 },
  { month: "Mar", revenue: 48000 },
  { month: "Apr", revenue: 61000 },
  { month: "May", revenue: 55000 },
  { month: "Jun", revenue: 67000 },
  { month: "Jul", revenue: 72000 },
  { month: "Aug", revenue: 69000 },
  { month: "Sep", revenue: 78000 },
  { month: "Oct", revenue: 85000 },
  { month: "Nov", revenue: 92000 },
  { month: "Dec", revenue: 123500 },
]

export const salesData = [
  { month: "Jan", orders: 89 },
  { month: "Feb", orders: 102 },
  { month: "Mar", orders: 95 },
  { month: "Apr", orders: 118 },
  { month: "May", orders: 108 },
  { month: "Jun", orders: 125 },
  { month: "Jul", orders: 142 },
  { month: "Aug", orders: 138 },
  { month: "Sep", orders: 156 },
  { month: "Oct", orders: 168 },
  { month: "Nov", orders: 185 },
  { month: "Dec", orders: 222 },
]

export type OrderStatus = "pending" | "confirmed" | "shipped" | "delivered" | "cancelled"

export interface Order {
  id: string
  orderNumber: string
  customer: {
    name: string
    email: string
    phone: string
    avatar: string
  }
  products: {
    name: string
    quantity: number
    price: number
    image: string
  }[]
  total: number
  status: OrderStatus
  paymentMethod: "COD"
  shippingAddress: {
    street: string
    city: string
    state: string
    pincode: string
  }
  createdAt: string
  updatedAt: string
}

export const orders: Order[] = [
  {
    id: "1",
    orderNumber: "ORD-2024-001",
    customer: {
      name: "Priya Sharma",
      email: "priya.sharma@email.com",
      phone: "+91 98765 43210",
      avatar: "/images/avatars/priya-sharma.svg",
    },
    products: [
      { name: "A2 Gir Cow Ghee - 500ml", quantity: 2, price: 899, image: "/images/products/real/ghee-a2-gir-cow-500ml.png" },
      { name: "Pure Desi Ghee - 1L", quantity: 1, price: 1299, image: "/images/products/real/ghee-pure-desi-1l.png" },
    ],
    total: 3397,
    status: "delivered",
    paymentMethod: "COD",
    shippingAddress: {
      street: "42, Lotus Apartments, MG Road",
      city: "Mumbai",
      state: "Maharashtra",
      pincode: "400001",
    },
    createdAt: "2024-01-15T10:30:00Z",
    updatedAt: "2024-01-18T14:00:00Z",
  },
  {
    id: "2",
    orderNumber: "ORD-2024-002",
    customer: {
      name: "Rajesh Kumar",
      email: "rajesh.kumar@email.com",
      phone: "+91 87654 32109",
      avatar: "/images/avatars/rajesh-kumar.svg",
    },
    products: [
      { name: "Ghee with Haldi - 500ml", quantity: 3, price: 929, image: "/images/products/real/ghee-haldi-500ml.png" },
    ],
    total: 3897,
    status: "shipped",
    paymentMethod: "COD",
    shippingAddress: {
      street: "15, Green Valley Colony",
      city: "Delhi",
      state: "Delhi",
      pincode: "110001",
    },
    createdAt: "2024-01-16T09:15:00Z",
    updatedAt: "2024-01-17T11:30:00Z",
  },
  {
    id: "3",
    orderNumber: "ORD-2024-003",
    customer: {
      name: "Anita Desai",
      email: "anita.desai@email.com",
      phone: "+91 76543 21098",
      avatar: "/images/avatars/anita-desai.svg",
    },
    products: [
      { name: "Vanilla Flavoured Ghee - 250ml", quantity: 4, price: 799, image: "/images/products/real/ghee-vanilla-250ml.png" },
    ],
    total: 2196,
    status: "confirmed",
    paymentMethod: "COD",
    shippingAddress: {
      street: "88, Sunrise Apartments",
      city: "Bangalore",
      state: "Karnataka",
      pincode: "560001",
    },
    createdAt: "2024-01-17T14:45:00Z",
    updatedAt: "2024-01-17T15:00:00Z",
  },
  {
    id: "4",
    orderNumber: "ORD-2024-004",
    customer: {
      name: "Vikram Singh",
      email: "vikram.singh@email.com",
      phone: "+91 65432 10987",
      avatar: "/images/avatars/vikram-singh.svg",
    },
    products: [
      { name: "Ghee with Ashwagandha - 500ml", quantity: 1, price: 949, image: "/images/products/real/ghee-ashwagandha-500ml.png" },
      { name: "Pure Desi Ghee - 500ml", quantity: 2, price: 699, image: "/images/products/real/ghee-pure-desi-500ml.png" },
    ],
    total: 2047,
    status: "pending",
    paymentMethod: "COD",
    shippingAddress: {
      street: "23, Royal Enclave",
      city: "Jaipur",
      state: "Rajasthan",
      pincode: "302001",
    },
    createdAt: "2024-01-18T08:00:00Z",
    updatedAt: "2024-01-18T08:00:00Z",
  },
  {
    id: "5",
    orderNumber: "ORD-2024-005",
    customer: {
      name: "Meera Patel",
      email: "meera.patel@email.com",
      phone: "+91 54321 09876",
      avatar: "/images/avatars/meera-patel.svg",
    },
    products: [
      { name: "Pure Desi Ghee - 500ml", quantity: 2, price: 699, image: "/images/products/real/ghee-pure-desi-500ml.png" },
    ],
    total: 2198,
    status: "cancelled",
    paymentMethod: "COD",
    shippingAddress: {
      street: "56, Shanti Nagar",
      city: "Ahmedabad",
      state: "Gujarat",
      pincode: "380001",
    },
    createdAt: "2024-01-14T16:20:00Z",
    updatedAt: "2024-01-15T10:00:00Z",
  },
  {
    id: "6",
    orderNumber: "ORD-2024-006",
    customer: {
      name: "Arjun Reddy",
      email: "arjun.reddy@email.com",
      phone: "+91 43210 98765",
      avatar: "/images/avatars/arjun-reddy.svg",
    },
    products: [
      { name: "A2 Gir Cow Ghee - 1L", quantity: 2, price: 1649, image: "/images/products/real/ghee-a2-gir-cow-1l.png" },
      { name: "Ghee with Jaggery - 500ml", quantity: 1, price: 899, image: "/images/products/real/ghee-jaggery-500ml.png" },
    ],
    total: 4147,
    status: "delivered",
    paymentMethod: "COD",
    shippingAddress: {
      street: "112, Lake View Colony",
      city: "Hyderabad",
      state: "Telangana",
      pincode: "500001",
    },
    createdAt: "2024-01-12T11:30:00Z",
    updatedAt: "2024-01-16T09:00:00Z",
  },
]

export interface AdminProduct {
  id: string
  name: string
  slug: string
  category: string
  price: number
  originalPrice: number
  discount: number
  stock: number
  status: "active" | "draft" | "out_of_stock"
  image: string
  description: string
  benefits: string[]
  ingredients: string[]
  weight: string
  createdAt: string
}

export const adminProducts: AdminProduct[] = [
  {
    id: "1",
    name: "A2 Gir Cow Ghee",
    slug: "a2-gir-cow-ghee-500ml",
    category: "A2 Gir Cow Ghee",
    price: 899,
    originalPrice: 1099,
    discount: 18,
    stock: 45,
    status: "active",
    image: "/images/products/real/ghee-a2-gir-cow-500ml.png",
    description: "Premium A2 Gir Cow Ghee made using traditional Bilona method",
    benefits: ["Rich in A2 beta-casein", "Boosts immunity", "Improves digestion"],
    ingredients: ["100% Pure A2 Gir Cow Milk"],
    weight: "500ml",
    createdAt: "2024-01-01T00:00:00Z",
  },
  {
    id: "2",
    name: "A2 Gir Cow Ghee - Family Pack",
    slug: "a2-gir-cow-ghee-1l",
    category: "A2 Gir Cow Ghee",
    price: 1649,
    originalPrice: 1999,
    discount: 17,
    stock: 30,
    status: "active",
    image: "/images/products/real/ghee-a2-gir-cow-1l.png",
    description: "Family-size 1 Litre jar of our flagship A2 Gir Cow Ghee",
    benefits: ["Great value for daily cooking", "Rich in A2 beta-casein", "Ideal for large families"],
    ingredients: ["100% Pure A2 Gir Cow Milk"],
    weight: "1L",
    createdAt: "2024-01-02T00:00:00Z",
  },
  {
    id: "3",
    name: "Pure Desi Ghee",
    slug: "pure-desi-ghee-500ml",
    category: "Pure Desi Ghee",
    price: 699,
    originalPrice: 849,
    discount: 18,
    stock: 60,
    status: "active",
    image: "/images/products/real/ghee-pure-desi-500ml.png",
    description: "Everyday desi ghee, hand-churned using the traditional Bilona method",
    benefits: ["100% natural, no additives", "Rich grainy texture", "Naturally lactose-free"],
    ingredients: ["Pure Desi Cow Milk"],
    weight: "500ml",
    createdAt: "2024-01-03T00:00:00Z",
  },
  {
    id: "4",
    name: "Pure Desi Ghee - Family Pack",
    slug: "pure-desi-ghee-1l",
    category: "Pure Desi Ghee",
    price: 1299,
    originalPrice: 1599,
    discount: 19,
    stock: 38,
    status: "active",
    image: "/images/products/real/ghee-pure-desi-1l.png",
    description: "1 Litre jar of our everyday Bilona-method desi ghee",
    benefits: ["Best value per litre", "100% natural, no additives", "Naturally lactose-free"],
    ingredients: ["Pure Desi Cow Milk"],
    weight: "1L",
    createdAt: "2024-01-04T00:00:00Z",
  },
  {
    id: "5",
    name: "Ghee with Ashwagandha",
    slug: "ghee-with-ashwagandha",
    category: "Wellness Ghee",
    price: 949,
    originalPrice: 1149,
    discount: 17,
    stock: 25,
    status: "active",
    image: "/images/products/real/ghee-ashwagandha-500ml.png",
    description: "Bilona ghee infused with Ashwagandha for strength and vitality",
    benefits: ["Traditional Ayurvedic adaptogen", "Supports strength & vitality", "No artificial additives"],
    ingredients: ["Pure Desi Cow Milk Ghee", "Ashwagandha Root Extract"],
    weight: "500ml",
    createdAt: "2024-01-05T00:00:00Z",
  },
  {
    id: "6",
    name: "Ghee with Haldi",
    slug: "ghee-with-haldi",
    category: "Wellness Ghee",
    price: 929,
    originalPrice: 1099,
    discount: 15,
    stock: 28,
    status: "active",
    image: "/images/products/real/ghee-haldi-500ml.png",
    description: "Bilona ghee infused with turmeric for daily immunity support",
    benefits: ["Immunity-boosting turmeric", "Anti-inflammatory properties", "No artificial additives"],
    ingredients: ["Pure Desi Cow Milk Ghee", "Haldi (Turmeric)"],
    weight: "500ml",
    createdAt: "2024-01-06T00:00:00Z",
  },
  {
    id: "7",
    name: "Ghee with Jaggery",
    slug: "ghee-with-jaggery",
    category: "Flavoured Ghee",
    price: 899,
    originalPrice: 1049,
    discount: 14,
    stock: 32,
    status: "active",
    image: "/images/products/real/ghee-jaggery-500ml.png",
    description: "Bilona ghee blended with natural jaggery for an energy boost",
    benefits: ["Natural energy booster", "Made with unrefined jaggery", "No refined sugar"],
    ingredients: ["Pure Desi Cow Milk Ghee", "Natural Jaggery"],
    weight: "500ml",
    createdAt: "2024-01-07T00:00:00Z",
  },
  {
    id: "8",
    name: "Vanilla Flavoured Ghee",
    slug: "vanilla-flavoured-ghee",
    category: "Flavoured Ghee",
    price: 799,
    originalPrice: 949,
    discount: 16,
    stock: 20,
    status: "draft",
    image: "/images/products/real/ghee-vanilla-250ml.png",
    description: "Pure Bilona ghee gently infused with real vanilla",
    benefits: ["Real vanilla infusion", "Perfect for baking & desserts", "No artificial flavouring"],
    ingredients: ["Pure Desi Cow Milk Ghee", "Natural Vanilla"],
    weight: "250ml",
    createdAt: "2024-01-08T00:00:00Z",
  },
]

export interface Customer {
  id: string
  name: string
  email: string
  phone: string
  avatar: string
  ordersCount: number
  totalSpent: number
  lastOrderDate: string
  status: "active" | "inactive"
  joinedAt: string
}

export const customers: Customer[] = [
  {
    id: "1",
    name: "Priya Sharma",
    email: "priya.sharma@email.com",
    phone: "+91 98765 43210",
    avatar: "/images/avatars/priya-sharma.svg",
    ordersCount: 12,
    totalSpent: 24500,
    lastOrderDate: "2024-01-15T10:30:00Z",
    status: "active",
    joinedAt: "2023-06-15T00:00:00Z",
  },
  {
    id: "2",
    name: "Rajesh Kumar",
    email: "rajesh.kumar@email.com",
    phone: "+91 87654 32109",
    avatar: "/images/avatars/rajesh-kumar.svg",
    ordersCount: 8,
    totalSpent: 18200,
    lastOrderDate: "2024-01-16T09:15:00Z",
    status: "active",
    joinedAt: "2023-08-20T00:00:00Z",
  },
  {
    id: "3",
    name: "Anita Desai",
    email: "anita.desai@email.com",
    phone: "+91 76543 21098",
    avatar: "/images/avatars/anita-desai.svg",
    ordersCount: 5,
    totalSpent: 8900,
    lastOrderDate: "2024-01-17T14:45:00Z",
    status: "active",
    joinedAt: "2023-10-05T00:00:00Z",
  },
  {
    id: "4",
    name: "Vikram Singh",
    email: "vikram.singh@email.com",
    phone: "+91 65432 10987",
    avatar: "/images/avatars/vikram-singh.svg",
    ordersCount: 3,
    totalSpent: 5600,
    lastOrderDate: "2024-01-18T08:00:00Z",
    status: "active",
    joinedAt: "2023-11-12T00:00:00Z",
  },
  {
    id: "5",
    name: "Meera Patel",
    email: "meera.patel@email.com",
    phone: "+91 54321 09876",
    avatar: "/images/avatars/meera-patel.svg",
    ordersCount: 1,
    totalSpent: 2198,
    lastOrderDate: "2024-01-14T16:20:00Z",
    status: "inactive",
    joinedAt: "2024-01-10T00:00:00Z",
  },
  {
    id: "6",
    name: "Arjun Reddy",
    email: "arjun.reddy@email.com",
    phone: "+91 43210 98765",
    avatar: "/images/avatars/arjun-reddy.svg",
    ordersCount: 15,
    totalSpent: 42000,
    lastOrderDate: "2024-01-12T11:30:00Z",
    status: "active",
    joinedAt: "2023-03-25T00:00:00Z",
  },
  {
    id: "7",
    name: "Sneha Gupta",
    email: "sneha.gupta@email.com",
    phone: "+91 32109 87654",
    avatar: "/images/avatars/sneha-gupta.svg",
    ordersCount: 7,
    totalSpent: 15800,
    lastOrderDate: "2024-01-10T13:00:00Z",
    status: "active",
    joinedAt: "2023-07-18T00:00:00Z",
  },
  {
    id: "8",
    name: "Amit Joshi",
    email: "amit.joshi@email.com",
    phone: "+91 21098 76543",
    avatar: "/images/avatars/amit-joshi.svg",
    ordersCount: 2,
    totalSpent: 3200,
    lastOrderDate: "2024-01-08T09:30:00Z",
    status: "inactive",
    joinedAt: "2023-12-01T00:00:00Z",
  },
]

export interface Review {
  id: string
  customer: {
    name: string
    avatar: string
  }
  product: string
  rating: number
  review: string
  status: "pending" | "approved" | "rejected"
  createdAt: string
}

export const reviews: Review[] = [
  {
    id: "1",
    customer: {
      name: "Priya Sharma",
      avatar: "/images/avatars/priya-sharma.svg",
    },
    product: "A2 Gir Cow Ghee",
    rating: 5,
    review: "Absolutely amazing quality! The aroma is divine and it reminds me of my grandmother's homemade ghee. Will definitely order again.",
    status: "approved",
    createdAt: "2024-01-15T10:30:00Z",
  },
  {
    id: "2",
    customer: {
      name: "Rajesh Kumar",
      avatar: "/images/avatars/rajesh-kumar.svg",
    },
    product: "Buffalo Ghee",
    rating: 4,
    review: "Great taste and quality. Packaging could be improved but overall satisfied with the product.",
    status: "approved",
    createdAt: "2024-01-16T09:15:00Z",
  },
  {
    id: "3",
    customer: {
      name: "Anita Desai",
      avatar: "/images/avatars/anita-desai.svg",
    },
    product: "Premium A2 Cow Ghee",
    rating: 5,
    review: "Best ghee I have ever tasted! Pure and authentic. My whole family loves it.",
    status: "pending",
    createdAt: "2024-01-17T14:45:00Z",
  },
  {
    id: "4",
    customer: {
      name: "Vikram Singh",
      avatar: "/images/avatars/vikram-singh.svg",
    },
    product: "Bilona Churned Ghee",
    rating: 5,
    review: "The traditional bilona method really makes a difference. You can taste the authenticity!",
    status: "approved",
    createdAt: "2024-01-18T08:00:00Z",
  },
  {
    id: "5",
    customer: {
      name: "Meera Patel",
      avatar: "/images/avatars/meera-patel.svg",
    },
    product: "Traditional Bilona Ghee",
    rating: 3,
    review: "Good quality but delivery was delayed. The ghee itself is nice.",
    status: "pending",
    createdAt: "2024-01-14T16:20:00Z",
  },
  {
    id: "6",
    customer: {
      name: "Arjun Reddy",
      avatar: "/images/avatars/arjun-reddy.svg",
    },
    product: "A2 Gir Cow Ghee",
    rating: 5,
    review: "Outstanding product! Have been ordering for 6 months now. Consistent quality every time.",
    status: "approved",
    createdAt: "2024-01-12T11:30:00Z",
  },
]

export interface Offer {
  id: string
  title: string
  description: string
  discountType: "percentage" | "fixed" | "bogo"
  discountValue: number
  code: string
  startDate: string
  endDate: string
  isActive: boolean
  usageCount: number
  maxUsage: number
}

export const offers: Offer[] = [
  {
    id: "1",
    title: "Flat 10% OFF",
    description: "Get flat 10% off on all ghee products",
    discountType: "percentage",
    discountValue: 10,
    code: "GHEE10",
    startDate: "2024-01-01T00:00:00Z",
    endDate: "2024-01-31T23:59:59Z",
    isActive: true,
    usageCount: 156,
    maxUsage: 500,
  },
  {
    id: "2",
    title: "Buy 2 Get 1 Free",
    description: "Buy any 2 products and get 1 free",
    discountType: "bogo",
    discountValue: 0,
    code: "B2G1",
    startDate: "2024-01-15T00:00:00Z",
    endDate: "2024-02-15T23:59:59Z",
    isActive: true,
    usageCount: 89,
    maxUsage: 200,
  },
  {
    id: "3",
    title: "Free Delivery",
    description: "Free delivery on orders above Rs. 999",
    discountType: "fixed",
    discountValue: 99,
    code: "FREEDELIVERY",
    startDate: "2024-01-01T00:00:00Z",
    endDate: "2024-12-31T23:59:59Z",
    isActive: true,
    usageCount: 423,
    maxUsage: 1000,
  },
  {
    id: "4",
    title: "New Year Special",
    description: "Special 15% discount for new year",
    discountType: "percentage",
    discountValue: 15,
    code: "NEWYEAR15",
    startDate: "2024-01-01T00:00:00Z",
    endDate: "2024-01-07T23:59:59Z",
    isActive: false,
    usageCount: 234,
    maxUsage: 300,
  },
]

export const recentActivities = [
  { id: 1, action: "New order received", details: "Order #ORD-2024-004 from Vikram Singh", time: "2 minutes ago", type: "order" },
  { id: 2, action: "Product updated", details: "A2 Gir Cow Ghee stock updated to 150", time: "15 minutes ago", type: "product" },
  { id: 3, action: "New review", details: "5-star review for Bilona Churned Ghee", time: "1 hour ago", type: "review" },
  { id: 4, action: "Order shipped", details: "Order #ORD-2024-002 shipped via BlueDart", time: "2 hours ago", type: "order" },
  { id: 5, action: "New customer", details: "Sneha Gupta registered", time: "3 hours ago", type: "customer" },
  { id: 6, action: "Offer created", details: "Buy 2 Get 1 Free offer activated", time: "5 hours ago", type: "offer" },
]

export const inventoryAlerts = [
  { id: 1, product: "Organic Gir Cow Ghee", stock: 0, status: "out_of_stock" },
  { id: 2, product: "Family Pack Ghee", stock: 25, status: "low_stock" },
  { id: 3, product: "Traditional Bilona Ghee", stock: 45, status: "low_stock" },
]

export const topSellingProducts = [
  { id: 1, name: "A2 Gir Cow Ghee", sales: 342, revenue: 307458 },
  { id: 2, name: "Pure Desi Ghee", sales: 256, revenue: 409344 },
  { id: 3, name: "Ghee with Haldi", sales: 198, revenue: 257202 },
  { id: 4, name: "Ghee with Ashwagandha", sales: 178, revenue: 97722 },
]
