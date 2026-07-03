'use client';

import { motion } from 'framer-motion';
import { Leaf, Truck, FlaskConical, Shield } from 'lucide-react';

const badges = [
  {
    icon: Leaf,
    title: '100% Organic',
    description: 'Certified organic ghee from natural farming',
  },
  {
    icon: Truck,
    title: 'Farm Fresh',
    description: 'Direct from our farms to your doorstep',
  },
  {
    icon: FlaskConical,
    title: 'Bilona Method',
    description: 'Traditional hand-churned preparation',
  },
  {
    icon: Shield,
    title: 'Chemical Free',
    description: 'No preservatives or additives',
  },
];

export function TrustBadges() {
  return (
    <section className="py-16 bg-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {badges.map((badge, index) => (
            <motion.div
              key={badge.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              viewport={{ once: true }}
              className="group bg-warm-white rounded-2xl p-6 text-center hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border border-beige/50"
            >
              <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold group-hover:scale-110 transition-all duration-300">
                <badge.icon className="w-8 h-8 text-gold group-hover:text-brown transition-colors duration-300" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-brown mb-2">
                {badge.title}
              </h3>
              <p className="text-sm text-brown-light">{badge.description}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
