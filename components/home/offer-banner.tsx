'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { Gift, ArrowRight } from 'lucide-react';

export function OfferBanner() {
  return (
    <section className="py-20 bg-brown relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
          }}
        />
      </div>

      {/* Decorative Elements */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: 'linear' }}
        className="absolute -top-20 -right-20 w-80 h-80 border border-gold/20 rounded-full"
      />
      <motion.div
        animate={{ rotate: -360 }}
        transition={{ duration: 80, repeat: Infinity, ease: 'linear' }}
        className="absolute -bottom-32 -left-32 w-96 h-96 border border-gold/10 rounded-full"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center lg:text-left"
          >
            <div className="inline-flex items-center gap-2 bg-gold/20 border border-gold/30 rounded-full px-4 py-2 mb-6">
              <Gift className="w-5 h-5 text-gold" />
              <span className="text-sm font-medium text-gold">Special Offer</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-cream mb-4">
              Buy 2, Get <span className="text-gold">10% OFF</span>
            </h2>
            <p className="text-beige/80 max-w-md mb-8">
              Stock up on your favorite ghee and save more! Limited time offer on all
              our premium products. Use code{' '}
              <span className="font-bold text-gold">PURE10</span> at checkout.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-gold text-brown px-8 py-4 rounded-full font-semibold hover:bg-gold-light transition-all duration-300 hover:shadow-lg"
            >
              Shop Now
              <ArrowRight className="w-5 h-5" />
            </Link>
          </motion.div>

          {/* Stats */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            viewport={{ once: true }}
            className="flex gap-8 lg:gap-12"
          >
            <div className="text-center">
              <p className="font-serif text-5xl lg:text-6xl font-bold text-gold">10K+</p>
              <p className="text-beige/80 mt-2">Happy Customers</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-5xl lg:text-6xl font-bold text-gold">4.9</p>
              <p className="text-beige/80 mt-2">Average Rating</p>
            </div>
            <div className="text-center">
              <p className="font-serif text-5xl lg:text-6xl font-bold text-gold">100%</p>
              <p className="text-beige/80 mt-2">Pure & Natural</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
