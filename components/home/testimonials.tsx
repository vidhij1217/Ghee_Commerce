'use client';

import { motion } from 'framer-motion';
import { Star, Quote } from 'lucide-react';
import { reviews } from '@/lib/data';

export function Testimonials() {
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
            Testimonials
          </span>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mt-2 mb-4">
            What Our Customers Say
          </h2>
          <p className="text-brown-light max-w-2xl mx-auto">
            Don&apos;t just take our word for it. Here&apos;s what our happy customers have to
            say about their Gaushala Pure experience.
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {reviews.slice(0, 3).map((review, index) => (
            <motion.div
              key={review.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-warm-white rounded-2xl p-6 shadow-sm hover:shadow-lg transition-shadow duration-300"
            >
              {/* Quote Icon */}
              <div className="w-12 h-12 rounded-full bg-gold/10 flex items-center justify-center mb-4">
                <Quote className="w-6 h-6 text-gold" />
              </div>

              {/* Rating */}
              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < review.rating ? 'text-gold fill-gold' : 'text-beige fill-beige'
                    }`}
                  />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-brown-light mb-6 leading-relaxed">
                &quot;{review.comment}&quot;
              </p>

              {/* Customer Info */}
              <div className="flex items-center gap-3 pt-4 border-t border-beige">
                <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center">
                  <span className="font-serif font-bold text-gold text-lg">
                    {review.customerName?.charAt(0) ?? '?'}
                  </span>
                </div>
                <div>
                  <p className="font-semibold text-brown">{review.customerName ?? 'Customer'}</p>
                  <div className="flex items-center gap-2">
                    {review.verified && (
                      <span className="text-xs text-gold font-medium">
                        Verified Buyer
                      </span>
                    )}
                    <span className="text-xs text-brown-light">
                      {new Date(review.date).toLocaleDateString('en-IN', {
                        month: 'short',
                        year: 'numeric',
                      })}
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Overall Rating */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <div className="inline-flex items-center gap-4 bg-warm-white rounded-full px-8 py-4 shadow-sm">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 text-gold fill-gold" />
              ))}
            </div>
            <div className="text-left">
              <p className="font-bold text-brown">4.9 out of 5</p>
              <p className="text-sm text-brown-light">Based on 500+ reviews</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
