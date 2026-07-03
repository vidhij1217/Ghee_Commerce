'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { categories } from '@/lib/data';
import { TiltCard } from '@/components/shared/tilt-card';

export function ProductCategories() {
  return (
    <section className="py-20 bg-beige-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <span className="text-gold font-medium uppercase tracking-wider text-sm">
            Browse By
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mt-2 mb-4">
            Our Categories
          </h2>
          <p className="text-brown-light max-w-2xl mx-auto">
            Explore our diverse range of premium ghee varieties, each crafted with
            care to bring authentic taste to your kitchen.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, index) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
            >
              <Link
                href={`/products?category=${category.slug}`}
                className="group block"
              >
                <TiltCard
                  intensity={7}
                  scale={1.015}
                  className="relative aspect-[4/5] rounded-2xl overflow-hidden shadow-md"
                >
                  {/* Background Image */}
                  <Image
                    src={category.image}
                    alt={category.name}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-brown/85 via-brown/30 to-transparent" />

                  {/* Content */}
                  <div className="absolute bottom-0 left-0 right-0 p-6 text-center">
                    <h3 className="font-serif text-2xl font-bold text-cream mb-2">
                      {category.name}
                    </h3>
                    <p className="text-beige text-sm mb-3">{category.description}</p>
                    <span className="inline-block px-4 py-2 bg-gold text-brown text-sm font-medium rounded-full group-hover:bg-cream transition-colors duration-300">
                      {category.productCount} Products
                    </span>
                  </div>

                  {/* Hover Border */}
                  <div className="absolute inset-0 border-4 border-transparent group-hover:border-gold rounded-2xl transition-colors duration-300" />
                </TiltCard>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
