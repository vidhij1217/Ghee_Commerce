'use client'

import { useState } from 'react'
import Link from 'next/link'
import Image from 'next/image'
import { motion } from 'framer-motion'
import { ShoppingCart, Heart, Eye, Star } from 'lucide-react'
import { useCart } from '@/context'
import { TiltCard } from '@/components/shared/tilt-card'
import type { Product } from '@/types/product'

interface ProductCardProps {
  product: Product
  index?: number
}

export function ProductCard({ product, index = 0 }: ProductCardProps) {
  const { addToCart, isInCart } = useCart()
  const [isWishlisted, setIsWishlisted] = useState(false)
  const [isHovered, setIsHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      viewport={{ once: true }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      whileHover={{ y: -6 }}
      style={{ transformStyle: 'preserve-3d' }}
      className="group bg-warm-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:shadow-brown/10 transition-shadow duration-300 border border-transparent hover:border-gold/20"
    >
      <div className="relative aspect-square overflow-hidden bg-gradient-to-br from-beige-light to-beige">
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-2">
          {product.discount > 0 && (
            <span className="bg-gold text-brown text-xs font-bold px-3 py-1 rounded-full">
              {product.discount}% OFF
            </span>
          )}
          {product.bestSeller && (
            <span className="bg-brown text-cream text-xs font-bold px-3 py-1 rounded-full">
              Best Seller
            </span>
          )}
          {!product.inStock && (
            <span className="bg-red-500 text-white text-xs font-bold px-3 py-1 rounded-full">
              Out of Stock
            </span>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          className="absolute top-4 right-4 z-10 flex flex-col gap-2"
        >
          <button
            onClick={() => setIsWishlisted(!isWishlisted)}
            className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
              isWishlisted
                ? 'bg-red-500 text-white'
                : 'bg-warm-white text-brown hover:bg-gold hover:text-brown'
            }`}
            aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
          >
            <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <Link
            href={`/products/${product.slug}`}
            className="w-10 h-10 rounded-full bg-warm-white text-brown flex items-center justify-center hover:bg-gold hover:text-brown transition-all duration-300"
          >
            <Eye className="w-5 h-5" />
          </Link>
        </motion.div>

        <Link href={`/products/${product.slug}`} className="relative block w-full h-full">
          <TiltCard intensity={6} scale={1} glare={false} className="w-full h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              className="object-cover group-hover:scale-110 transition-transform duration-500"
            />
          </TiltCard>
        </Link>
      </div>

      <div className="p-5">
        <span className="text-xs text-gold font-medium uppercase tracking-wider">
          {product.category}
        </span>

        <Link href={`/products/${product.slug}`}>
          <h3 className="font-serif text-lg font-semibold text-brown mt-1 mb-2 hover:text-gold transition-colors line-clamp-1">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center gap-2 mb-3">
          <div className="flex items-center gap-0.5">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                className={`w-4 h-4 ${
                  i < Math.floor(product.rating)
                    ? 'text-gold fill-gold'
                    : 'text-beige fill-beige'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-brown-light">({product.reviewCount})</span>
        </div>

        <div className="flex items-center gap-2 mb-4">
          <span className="font-bold text-xl text-brown">₹{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-brown-light line-through">
              ₹{product.originalPrice}
            </span>
          )}
        </div>

        <button
          onClick={() => addToCart(product)}
          disabled={!product.inStock}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-full font-semibold transition-all duration-300 ${
            product.inStock
              ? isInCart(product.id)
                ? 'bg-gold text-brown'
                : 'bg-brown text-cream hover:bg-brown-light'
              : 'bg-beige text-brown-light cursor-not-allowed'
          }`}
        >
          <ShoppingCart className="w-5 h-5" />
          {!product.inStock
            ? 'Out of Stock'
            : isInCart(product.id)
            ? 'Added to Cart'
            : 'Add to Cart'}
        </button>
      </div>
    </motion.div>
  )
}
