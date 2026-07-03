'use client';

import Link from 'next/link';
import { motion } from 'framer-motion';
import { Home, ArrowLeft, Search } from 'lucide-react';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';

export default function NotFound() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <section className="pt-28 pb-20">
        <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <div className="mb-8">
              <span className="font-serif text-[150px] leading-none font-bold text-gold/20">
                404
              </span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown mb-4">
              Page Not Found
            </h1>
            <p className="text-brown-light mb-8 max-w-md mx-auto">
              Oops! The page you&apos;re looking for seems to have wandered off like our 
              free-range cows. Let&apos;s get you back on track.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="inline-flex items-center justify-center gap-2 bg-brown text-cream px-8 py-4 rounded-full font-semibold hover:bg-brown-light transition-all"
              >
                <Home className="w-5 h-5" />
                Go Home
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center justify-center gap-2 border-2 border-brown text-brown px-8 py-4 rounded-full font-semibold hover:bg-brown hover:text-cream transition-all"
              >
                <Search className="w-5 h-5" />
                Browse Products
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
