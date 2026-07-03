'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { products } from '@/lib/data';
import { ProductCard } from '@/components/shared/product-card';

export function FeaturedProducts() {
  const featuredProducts = products.filter((p) => p.featured || p.bestSeller).slice(0, 8);

  return (
    <section className="py-20 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-medium uppercase tracking-wider text-sm">
            Our Collection
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mt-2 mb-4">
            Featured Products
          </h2>
          <p className="text-brown-light max-w-2xl mx-auto">
            Discover our handpicked selection of premium ghee products, made with love
            using traditional methods passed down through generations.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mt-12"
        >
          <Link
            href="/products"
            className="inline-flex items-center gap-2 bg-brown text-cream px-8 py-4 rounded-full font-semibold hover:bg-brown-light transition-all duration-300 hover:shadow-lg"
          >
            View All Products
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
