'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { useCart } from '@/context';
import { ChevronLeft, MapPin, CreditCard, CheckCircle, Truck, Shield } from 'lucide-react';

interface FormData {
  fullName: string;
  phone: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
}

const indianStates = [
  'Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh',
  'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka',
  'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram',
  'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu',
  'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal',
];

export default function CheckoutPage() {
  const router = useRouter();
  const { items, getCartTotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [formData, setFormData] = useState<FormData>({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    city: '',
    state: '',
    pincode: '',
  });
  const [errors, setErrors] = useState<Partial<FormData>>({});

  const subtotal = getCartTotal();
  const deliveryCharge = subtotal >= 499 ? 0 : 49;
  const total = subtotal + deliveryCharge;

  const validateForm = (): boolean => {
    const newErrors: Partial<FormData> = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }
    if (!formData.phone.trim() || !/^[6-9]\d{9}$/.test(formData.phone)) {
      newErrors.phone = 'Valid 10-digit phone number is required';
    }
    if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.address.trim()) {
      newErrors.address = 'Address is required';
    }
    if (!formData.city.trim()) {
      newErrors.city = 'City is required';
    }
    if (!formData.state) {
      newErrors.state = 'State is required';
    }
    if (!formData.pincode.trim() || !/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = 'Valid 6-digit pincode is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 2000));

    setIsSubmitting(false);
    setIsSuccess(true);
    clearCart();
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name as keyof FormData]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }));
    }
  };

  if (items.length === 0 && !isSuccess) {
    router.push('/cart');
    return null;
  }

  if (isSuccess) {
    return (
      <main className="min-h-screen bg-cream">
        <Navbar />
        <section className="pt-28 pb-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-warm-white rounded-3xl p-8 text-center"
            >
              <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle className="w-10 h-10 text-green-600" />
              </div>
              <h1 className="font-serif text-3xl font-bold text-brown mb-4">
                Order Placed Successfully!
              </h1>
              <p className="text-brown-light mb-6">
                Thank you for your order. We&apos;ll send you a confirmation SMS shortly
                with the order details.
              </p>
              <div className="bg-beige-light rounded-2xl p-6 mb-8 text-left">
                <h3 className="font-semibold text-brown mb-4">Delivery Details</h3>
                <p className="text-brown-light text-sm">
                  {formData.fullName}
                  <br />
                  {formData.address}
                  <br />
                  {formData.city}, {formData.state} - {formData.pincode}
                  <br />
                  Phone: {formData.phone}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link
                  href="/"
                  className="inline-flex items-center justify-center gap-2 bg-brown text-cream px-8 py-4 rounded-full font-semibold hover:bg-brown-light transition-all"
                >
                  Continue Shopping
                </Link>
              </div>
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
          {/* Back Button */}
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 text-brown-light hover:text-brown transition-colors mb-8"
          >
            <ChevronLeft className="w-5 h-5" />
            Back to Cart
          </Link>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="font-serif text-4xl font-bold text-brown mb-8"
          >
            Checkout
          </motion.h1>

          <form onSubmit={handleSubmit}>
            <div className="grid lg:grid-cols-3 gap-8">
              {/* Checkout Form */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="lg:col-span-2 space-y-6"
              >
                {/* Contact Information */}
                <div className="bg-warm-white rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <MapPin className="w-5 h-5 text-gold" />
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-brown">
                      Delivery Address
                    </h2>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-brown mb-2">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.fullName ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold`}
                        placeholder="Enter your full name"
                      />
                      {errors.fullName && (
                        <p className="text-sm text-red-500 mt-1">{errors.fullName}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-brown mb-2">
                        Phone Number *
                      </label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.phone ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold`}
                        placeholder="10-digit mobile number"
                      />
                      {errors.phone && (
                        <p className="text-sm text-red-500 mt-1">{errors.phone}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-brown mb-2">
                        Email (Optional)
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.email ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold`}
                        placeholder="your@email.com"
                      />
                      {errors.email && (
                        <p className="text-sm text-red-500 mt-1">{errors.email}</p>
                      )}
                    </div>

                    <div className="sm:col-span-2">
                      <label className="block text-sm font-medium text-brown mb-2">
                        Address *
                      </label>
                      <textarea
                        name="address"
                        value={formData.address}
                        onChange={handleInputChange}
                        rows={3}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.address ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold resize-none`}
                        placeholder="House/Flat No., Building, Street, Locality"
                      />
                      {errors.address && (
                        <p className="text-sm text-red-500 mt-1">{errors.address}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-brown mb-2">
                        City *
                      </label>
                      <input
                        type="text"
                        name="city"
                        value={formData.city}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.city ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold`}
                        placeholder="Enter city"
                      />
                      {errors.city && (
                        <p className="text-sm text-red-500 mt-1">{errors.city}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-brown mb-2">
                        State *
                      </label>
                      <select
                        name="state"
                        value={formData.state}
                        onChange={handleInputChange}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.state ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown focus:outline-none focus:ring-2 focus:ring-gold`}
                      >
                        <option value="">Select State</option>
                        {indianStates.map((state) => (
                          <option key={state} value={state}>
                            {state}
                          </option>
                        ))}
                      </select>
                      {errors.state && (
                        <p className="text-sm text-red-500 mt-1">{errors.state}</p>
                      )}
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-brown mb-2">
                        Pincode *
                      </label>
                      <input
                        type="text"
                        name="pincode"
                        value={formData.pincode}
                        onChange={handleInputChange}
                        maxLength={6}
                        className={`w-full px-4 py-3 rounded-xl border ${
                          errors.pincode ? 'border-red-500' : 'border-beige'
                        } bg-cream text-brown placeholder:text-brown-light focus:outline-none focus:ring-2 focus:ring-gold`}
                        placeholder="6-digit pincode"
                      />
                      {errors.pincode && (
                        <p className="text-sm text-red-500 mt-1">{errors.pincode}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Payment Method */}
                <div className="bg-warm-white rounded-2xl p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                      <CreditCard className="w-5 h-5 text-gold" />
                    </div>
                    <h2 className="font-serif text-xl font-semibold text-brown">
                      Payment Method
                    </h2>
                  </div>

                  <div className="bg-beige-light border-2 border-gold rounded-xl p-4 flex items-center gap-4">
                    <div className="w-5 h-5 rounded-full border-2 border-gold flex items-center justify-center">
                      <div className="w-3 h-3 rounded-full bg-gold" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-brown">Cash on Delivery (COD)</p>
                      <p className="text-sm text-brown-light">
                        Pay when you receive your order
                      </p>
                    </div>
                    <span className="text-2xl">💵</span>
                  </div>
                </div>

                {/* Trust Badges */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="flex items-center gap-3 bg-warm-white rounded-xl p-4">
                    <Truck className="w-6 h-6 text-gold" />
                    <div>
                      <p className="font-medium text-brown">Free Delivery</p>
                      <p className="text-xs text-brown-light">On orders above ₹499</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 bg-warm-white rounded-xl p-4">
                    <Shield className="w-6 h-6 text-gold" />
                    <div>
                      <p className="font-medium text-brown">Secure Checkout</p>
                      <p className="text-xs text-brown-light">100% safe & secure</p>
                    </div>
                  </div>
                </div>
              </motion.div>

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

                  {/* Cart Items */}
                  <div className="space-y-4 max-h-64 overflow-y-auto mb-6">
                    {items.map((item) => (
                      <div key={item.product.id} className="flex gap-4">
                        <div className="relative w-16 h-16 bg-beige-light rounded-lg overflow-hidden shrink-0">
                          <Image
                            src={item.product.image}
                            alt={item.product.name}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="font-medium text-brown text-sm truncate">
                            {item.product.name}
                          </p>
                          <p className="text-xs text-brown-light">
                            Qty: {item.quantity}
                          </p>
                        </div>
                        <p className="font-medium text-brown text-sm">
                          ₹{item.product.price * item.quantity}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Price Breakdown */}
                  <div className="space-y-3 border-t border-beige pt-4">
                    <div className="flex items-center justify-between">
                      <span className="text-brown-light">Subtotal</span>
                      <span className="text-brown font-medium">₹{subtotal}</span>
                    </div>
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
                  </div>

                  {/* Total */}
                  <div className="flex items-center justify-between border-t border-beige pt-4 mt-4">
                    <span className="font-serif text-xl font-semibold text-brown">
                      Total
                    </span>
                    <span className="font-serif text-2xl font-bold text-brown">
                      ₹{total}
                    </span>
                  </div>

                  {/* Place Order Button */}
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 w-full flex items-center justify-center gap-2 bg-brown text-cream py-4 rounded-full font-semibold hover:bg-brown-light transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isSubmitting ? (
                      <>
                        <div className="w-5 h-5 border-2 border-cream/30 border-t-cream rounded-full animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        Place Order (COD)
                        <span className="text-lg">💵</span>
                      </>
                    )}
                  </button>

                  <p className="text-xs text-brown-light text-center mt-4">
                    By placing this order, you agree to our Terms & Conditions
                  </p>
                </div>
              </motion.div>
            </div>
          </form>
        </div>
      </section>
      <Footer />
    </main>
  );
}
