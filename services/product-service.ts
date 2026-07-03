'use server'

import { products, categories } from '@/lib/data'
import type { Product, Category } from '@/types/product'

export async function fetchProducts(): Promise<Product[]> {
  return products
}

export async function fetchProductBySlug(slug: string): Promise<Product | undefined> {
  return products.find((product) => product.slug === slug)
}

export async function fetchFeaturedProducts(): Promise<Product[]> {
  return products.filter((product) => product.featured || product.bestSeller)
}

export async function fetchCategories(): Promise<Category[]> {
  return categories
}

export async function searchProducts(query: string): Promise<Product[]> {
  const normalizedQuery = query.trim().toLowerCase()
  if (!normalizedQuery) {
    return products
  }

  return products.filter((product) => {
    return (
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery)
    )
  })
}
