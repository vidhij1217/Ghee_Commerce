'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { Newsletter } from '@/components/home/newsletter';
import { Check, Users, Leaf, Award, Heart } from 'lucide-react';
import { TiltCard } from '@/components/shared/tilt-card';

const values = [
  {
    icon: Leaf,
    title: 'Organic & Natural',
    description: 'We source only organic fodder for our cows, ensuring the purest milk for our ghee.',
  },
  {
    icon: Heart,
    title: 'Ethical Farming',
    description: 'Our cows are treated with love and care, living freely in open pastures.',
  },
  {
    icon: Award,
    title: 'Traditional Methods',
    description: 'We follow the ancient Bilona process, preserving the wisdom of our ancestors.',
  },
  {
    icon: Users,
    title: 'Community First',
    description: 'We support local farming communities and promote sustainable livelihoods.',
  },
];

const milestones = [
  { year: '2018', title: 'Founded', description: 'Started with 50 Gir cows in Gujarat' },
  { year: '2019', title: 'First 1000 Customers', description: 'Reached our first milestone' },
  { year: '2020', title: 'Organic Certification', description: 'Achieved FSSAI organic certification' },
  { year: '2021', title: 'Pan India Delivery', description: 'Expanded to serve all of India' },
  { year: '2022', title: '450+ Gir Cows', description: 'Grew our herd sustainably' },
  { year: '2024', title: '10,000+ Happy Families', description: 'Serving pure ghee nationwide' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-cream">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-28 pb-16 bg-gradient-to-br from-beige-light to-cream relative overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div
            className="absolute inset-0"
            style={{
              backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%233b2f2f' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            }}
          />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center max-w-3xl mx-auto"
          >
            <span className="text-gold font-medium uppercase tracking-wider text-sm">
              Our Story
            </span>
            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-brown mt-4 mb-6">
              From Village Farms to Your Kitchen
            </h1>
            <p className="text-lg text-brown-light leading-relaxed">
              Gaushala Pure was born from a simple dream – to bring the authentic taste of
              traditional Indian ghee to modern homes. Our journey began in the heart of
              Gujarat, where the legendary Gir cows roam free.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown mb-6">
                The Gaushala Pure Story
              </h2>
              <div className="space-y-4 text-brown-light leading-relaxed">
                <p>
                  In 2018, our founder, Priya Sharma, returned to her ancestral village in
                  Gujarat after years in the corporate world. She was struck by how the
                  traditional methods of making ghee were disappearing, replaced by
                  industrial processes that prioritized quantity over quality.
                </p>
                <p>
                  Determined to preserve this heritage, she partnered with local farmers
                  who still practiced the ancient Bilona method. What started as a small
                  operation with 50 Gir cows has now grown into a community of over 450
                  cows and countless families who share our vision.
                </p>
                <p>
                  Today, every jar of Gaushala Pure ghee carries the essence of our
                  village – the morning mist over green pastures, the gentle lowing of
                  cows, and the rhythmic churning of the Bilona. It&apos;s not just food;
                  it&apos;s a connection to our roots.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="relative"
            >
              <TiltCard className="relative aspect-[4/3] rounded-3xl overflow-hidden shadow-2xl" intensity={6} scale={1.015}>
                <Image
                  src="/images/brand/about-medallion.svg"
                  alt="Our farm — home to 450+ Gir cows and the Bilona tradition"
                  fill
                  className="object-cover"
                />
              </TiltCard>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                viewport={{ once: true }}
                className="absolute -bottom-6 -left-6 bg-brown rounded-2xl p-6 text-cream shadow-xl"
              >
                <p className="font-serif text-4xl font-bold text-gold">6+</p>
                <p className="text-beige">Years of Excellence</p>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="py-20 bg-beige-light">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold font-medium uppercase tracking-wider text-sm">
              What We Stand For
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown mt-2">
              Our Values
            </h2>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((value, index) => (
              <motion.div
                key={value.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-warm-white rounded-2xl p-6 text-center hover:shadow-lg transition-shadow"
              >
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <value.icon className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-serif text-lg font-semibold text-brown mb-2">
                  {value.title}
                </h3>
                <p className="text-sm text-brown-light">{value.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* The Bilona Process */}
      <section className="py-20 bg-cream">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold font-medium uppercase tracking-wider text-sm">
              Our Process
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown mt-2 mb-4">
              The Traditional Bilona Method
            </h2>
            <p className="text-brown-light max-w-2xl mx-auto">
              Every jar of our ghee goes through a time-honored process that has been
              perfected over generations.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                step: '01',
                title: 'Fresh A2 Milk',
                description: 'We collect fresh milk from our grass-fed Gir cows every morning.',
              },
              {
                step: '02',
                title: 'Natural Curd',
                description: 'The milk is set into curd overnight using natural culture.',
              },
              {
                step: '03',
                title: 'Hand Churning',
                description: 'Curd is hand-churned using a wooden Bilona to extract butter.',
              },
              {
                step: '04',
                title: 'Slow Cooking',
                description: 'Butter is slow-cooked on low flame until it becomes pure ghee.',
              },
            ].map((item, index) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div className="bg-warm-white rounded-2xl p-6 h-full">
                  <span className="font-serif text-5xl font-bold text-gold/20">
                    {item.step}
                  </span>
                  <h3 className="font-serif text-lg font-semibold text-brown mt-4 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-brown-light">{item.description}</p>
                </div>
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gold" />
                )}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 bg-brown">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <span className="text-gold font-medium uppercase tracking-wider text-sm">
              Our Journey
            </span>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-cream mt-2">
              Milestones
            </h2>
          </motion.div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="hidden md:block absolute left-1/2 top-0 bottom-0 w-0.5 bg-gold/30" />

            <div className="space-y-8">
              {milestones.map((milestone, index) => (
                <motion.div
                  key={milestone.year}
                  initial={{ opacity: 0, x: index % 2 === 0 ? -30 : 30 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className={`flex items-center gap-8 ${
                    index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'
                  }`}
                >
                  <div className={`flex-1 ${index % 2 === 0 ? 'md:text-right' : ''}`}>
                    <div
                      className={`bg-brown-light/30 rounded-2xl p-6 inline-block ${
                        index % 2 === 0 ? 'md:ml-auto' : ''
                      }`}
                    >
                      <span className="text-gold font-serif text-2xl font-bold">
                        {milestone.year}
                      </span>
                      <h3 className="font-serif text-lg font-semibold text-cream mt-1">
                        {milestone.title}
                      </h3>
                      <p className="text-beige/80 text-sm">{milestone.description}</p>
                    </div>
                  </div>
                  <div className="hidden md:flex w-4 h-4 rounded-full bg-gold shrink-0 z-10" />
                  <div className="flex-1" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-beige-light">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-brown mb-6">
              Experience the Difference
            </h2>
            <p className="text-brown-light mb-8 max-w-2xl mx-auto">
              Join thousands of families who have made the switch to pure, traditional
              ghee. Taste the difference that comes from ethical farming and time-honored
              methods.
            </p>
            <Link
              href="/products"
              className="inline-flex items-center gap-2 bg-brown text-cream px-8 py-4 rounded-full font-semibold hover:bg-brown-light transition-all duration-300"
            >
              Shop Our Products
            </Link>
          </motion.div>
        </div>
      </section>

      <Newsletter />
      <Footer />
    </main>
  );
}
