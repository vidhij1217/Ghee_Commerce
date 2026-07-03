export interface NutritionFacts {
  servingSize: string
  calories: number
  totalFat: string
  saturatedFat: string
  cholesterol: string
  sodium: string
  protein: string
}

export interface Product {
  id: string
  name: string
  slug: string
  description: string
  shortDescription: string
  price: number
  originalPrice: number
  discount: number
  image: string
  images: string[]
  category: string
  categorySlug: string
  weight: string
  inStock: boolean
  stockCount: number
  rating: number
  reviewCount: number
  tags: string[]
  benefits: string[]
  ingredients: string[]
  nutritionFacts: NutritionFacts
  featured: boolean
  bestSeller: boolean
}

export interface Category {
  id: string
  name: string
  slug: string
  description: string
  image: string
  productCount: number
}

export interface Review {
  id: string
  productId: string
  customerName: string
  customerImage: string
  rating: number
  comment: string
  date: string
  helpful: number
  verified: boolean
}
