'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useCart } from '@/context';
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from 'lucide-react';
import { useState } from 'react';

export default function CartPage() {
  const { items, updateQuantity, removeFromCart, getCartTotal, clearCart } = useCart();
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);

  const subtotal = getCartTotal();
  const discount = appliedCoupon === 'PURE10' ? subtotal * 0.1 : 0;
  const deliveryCharge = subtotal >= 499 ? 0 : 49;
  const total = subtotal - discount + deliveryCharge;

  const handleApplyCoupon = () => {
    if (couponCode.toUpperCase() === 'PURE10') {
      setAppliedCoupon('PURE10');
      setCouponError(null);
    } else {
      setCouponError('Invalid coupon code');
      setAppliedCoupon(null);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode('');
  };

  if (items.length === 0) {
    return (
      <main className="min-h-screen bg-cream">
        <Navbar />
        <section className="pt-28 pb-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-20"
            >
              <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-beige-light flex items-center justify-center">
                <ShoppingBag className="w-12 h-12 text-brown-light" />
              </div>
              <h1 className="font-serif text-3xl font-bold text-brown mb-4">
                Your Cart is Empty
              </h1>
              <p className="text-brown-light mb-8 max-w-md mx-auto">
                Looks like you haven&apos;t added any products to your cart yet.
                Explore our collection of premium ghee products.
              </p>
              <Link
                href="/products"
                className="inline-flex items-center gap-2 bg-brown text-cream px-8 py-4 rounded-full font-semibold hover:bg-brown-light transition-all duration-300"
              >
                Continue Shopping
                <ArrowRight className="w-5 h-5" />
              </Link>
            </motion.div>
          </div>
        </section>
        <Footer />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <section className="pt-28 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl font-bold text-brown mb-8"
          >
            Shopping Cart
          </motion.h1>

          <div className="grid lg:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="lg:col-span-2 space-y-4">
              {items.map((item, index) => (
                <motion.div
                  key={item.product.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  className="bg-warm-white rounded-2xl p-6 flex flex-col sm:flex-row gap-6"
                >
                  {/* Product Image */}
                  <Link
                    href={`/products/${item.product.slug}`}
                    className="relative w-full sm:w-32 h-32 bg-beige-light rounded-xl overflow-hidden shrink-0"
                  >
                    <Image
                      src={item.product.image}
                      alt={item.product.name}
                      fill
                      className="object-cover"
                    />
                  </Link>

                  {/* Product Info */}
                  <div className="flex-1">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <span className="text-xs text-gold font-medium uppercase tracking-wider">
                          {item.product.category}
                        </span>
                        <Link href={`/products/${item.product.slug}`}>
                          <h3 className="font-serif text-lg font-semibold text-brown hover:text-gold transition-colors">
                            {item.product.name}
                          </h3>
                        </Link>
                        <p className="text-sm text-brown-light">{item.product.weight}</p>
                      </div>
                      <button
                        onClick={() => removeFromCart(item.product.id)}
                        className="text-brown-light hover:text-red-500 transition-colors"
                        aria-label="Remove item"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between mt-4">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-beige rounded-full">
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity - 1)
                          }
                          className="w-10 h-10 flex items-center justify-center text-brown hover:text-gold transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="w-10 text-center font-semibold text-brown">
                          {item.quantity}
                        </span>
                        <button
                          onClick={() =>
                            updateQuantity(item.product.id, item.quantity + 1)
                          }
                          className="w-10 h-10 flex items-center justify-center text-brown hover:text-gold transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="font-bold text-xl text-brown">
                          ₹{item.product.price * item.quantity}
                        </p>
                        {item.quantity > 1 && (
                          <p className="text-sm text-brown-light">
                            ₹{item.product.price} each
                          </p>
                        )}
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}

              {/* Clear Cart Button */}
              <button
                onClick={clearCart}
                className="text-brown-light hover:text-red-500 transition-colors text-sm font-medium"
              >
                Clear Cart
              </button>
            </div>

            {/* Order Summary */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <div className="bg-warm-white rounded-2xl p-6 sticky top-28">
                <h2 className="font-serif text-xl font-semibold text-brown mb-6">
                  Order Summary
                </h2>

                {/* Coupon Code */}
                <div className="mb-6">
                  <label className="block text-sm font-medium text-brown mb-2">
                    Coupon Code
                  </label>
                  {appliedCoupon ? (
                    <div className="flex items-center justify-between bg-gold/10 border border-gold rounded-lg px-4 py-3">
                      <div className="flex items-center gap-2">
                        <Tag className="w-4 h-4 text-gold" />
                        <span className="font-medium text-brown">{appliedCoupon}</span>
                        <span className="text-sm text-gold">- 10% OFF</span>
                      </div>
                      <button
                        onClick={handleRemoveCoupon}
                        className="text-brown-light hover:text-red-500 text-sm"
                      >
                        Remove
                      </button>
                    </div>
                  ) : (
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Enter code"
                        className="flex-1 px-4 py-3 rounded-lg border border-beige bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold"
                      />
                      <button
                        onClick={handleApplyCoupon}
                        className="px-4 py-3 bg-brown text-cream rounded-lg font-medium hover:bg-brown-light transition-colors"
                      >
                        Apply
                      </button>
                    </div>
                  )}
                  {couponError && (
                    <p className="text-sm text-red-500 mt-2">{couponError}</p>
                  )}
                  <p className="text-xs text-brown-light mt-2">
                    Try: <span className="font-mono">PURE10</span> for 10% off
                  </p>
                </div>

                {/* Price Breakdown */}
                <div className="space-y-4 border-t border-beige pt-6">
                  <div className="flex items-center justify-between">
                    <span className="text-brown-light">Subtotal</span>
                    <span className="text-brown font-medium">₹{subtotal}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-green-600">
                      <span>Discount</span>
                      <span className="font-medium">-₹{discount.toFixed(0)}</span>
                    </div>
                  )}
                  <div className="flex items-center justify-between">
                    <span className="text-brown-light">Delivery</span>
                    <span className="text-brown font-medium">
                      {deliveryCharge === 0 ? (
                        <span className="text-green-600">FREE</span>
                      ) : (
                        `₹${deliveryCharge}`
                      )}
                    </span>
                  </div>
                  {subtotal < 499 && (
                    <p className="text-xs text-brown-light">
                      Add ₹{499 - subtotal} more for free delivery
                    </p>
                  )}
                </div>

                {/* Total */}
                <div className="flex items-center justify-between border-t border-beige pt-4 mt-4">
                  <span className="font-serif text-xl font-semibold text-brown">
                    Total
                  </span>
                  <span className="font-serif text-2xl font-bold text-brown">
                    ₹{total.toFixed(0)}
                  </span>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/checkout"
                  className="mt-6 w-full flex items-center justify-center gap-2 bg-brown text-cream py-4 rounded-full font-semibold hover:bg-brown-light transition-all duration-300"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5" />
                </Link>

                {/* Continue Shopping */}
                <Link
                  href="/products"
                  className="mt-4 block text-center text-gold font-medium hover:underline"
                >
                  Continue Shopping
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
      <Footer />
    </main>
  );
}
