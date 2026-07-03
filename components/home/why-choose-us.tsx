'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Check } from 'lucide-react';
import { TiltCard } from '@/components/shared/tilt-card';

const features = [
  'Traditional Vedic preparation methods',
  'Lab tested for purity and quality',
  'Grass-fed indigenous cow milk',
  'Rich in Omega-3 fatty acids',
  'No chemicals or preservatives',
  'Supports sustainable farming',
];

export function WhyChooseUs() {
  return (
    <section className="py-20 bg-cream overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative order-2 lg:order-1"
          >
            <div className="relative group">
              {/* Main Image */}
              <TiltCard className="relative aspect-[4/3] rounded-2xl overflow-hidden shadow-2xl" intensity={6} scale={1.015}>
                <Image
                  src="/images/brand/why-choose-medallion.svg"
                  alt="Traditional Bilona ghee-making heritage on our Gir farms"
                  fill
                  className="object-cover"
                />
              </TiltCard>

              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                viewport={{ once: true }}
                className="absolute -bottom-8 -right-8 bg-brown rounded-2xl p-6 text-cream shadow-xl hidden md:block"
              >
                <div className="grid grid-cols-2 gap-6">
                  <div className="text-center">
                    <p className="font-serif text-3xl font-bold text-gold">500+</p>
                    <p className="text-sm text-beige">Acres of Farms</p>
                  </div>
                  <div className="text-center">
                    <p className="font-serif text-3xl font-bold text-gold">450+</p>
                    <p className="text-sm text-beige">Gir Cows</p>
                  </div>
                </div>
              </motion.div>

              {/* Decorative Element */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gold/20 rounded-full blur-2xl" />
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2"
          >
            <span className="text-gold font-medium uppercase tracking-wider text-sm">
              Why Choose Us
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-brown mt-2 mb-6">
              The Gaushala Pure Difference
            </h2>
            <p className="text-brown-light mb-8 leading-relaxed">
              At Gaushala Pure, we believe in preserving the ancient wisdom of our
              ancestors. Our ghee is not just a product – it&apos;s a testament to the
              rich tradition of Indian dairy farming and the sacred bond between
              farmers and their cattle.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 mb-8">
              {features.map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-3"
                >
                  <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0 mt-0.5">
                    <Check className="w-4 h-4 text-gold" />
                  </div>
                  <span className="text-brown">{feature}</span>
                </motion.div>
              ))}
            </div>

            {/* Certifications */}
            <div className="flex flex-wrap items-center gap-4">
              <div className="flex items-center gap-2 bg-beige-light px-4 py-2 rounded-full">
                <span className="text-lg">🌿</span>
                <span className="text-sm font-medium text-brown">100% Organic</span>
              </div>
              <div className="flex items-center gap-2 bg-beige-light px-4 py-2 rounded-full">
                <span className="text-lg">🏆</span>
                <span className="text-sm font-medium text-brown">FSSAI Certified</span>
              </div>
              <div className="flex items-center gap-2 bg-beige-light px-4 py-2 rounded-full">
                <span className="text-lg">✓</span>
                <span className="text-sm font-medium text-brown">Lab Tested</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
