'use client';

import { useState, use } from 'react';
import { motion } from 'framer-motion';
import Image from 'next/image';
import Link from 'next/link';
import { Navbar } from '@/components/layout/navbar';
import { Footer } from '@/components/layout/footer';
import { products, reviews } from '@/lib/data';
import { useCart } from '@/context';
import {
  ShoppingCart,
  Heart,
  Minus,
  Plus,
  Star,
  Truck,
  Shield,
  RotateCcw,
  Check,
  ChevronRight,
} from 'lucide-react';
import { notFound } from 'next/navigation';

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export default function ProductPage({ params }: ProductPageProps) {
  const { slug } = use(params);
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <main className="min-h-screen bg-cream">
      <Navbar />
      <ProductDetail product={product} />
      <RelatedProducts currentProduct={product} />
      <Footer />
    </main>
  );
}

function ProductDetail({ product }: { product: (typeof products)[0] }) {
  const { addToCart, isInCart } = useCart();
  const [quantity, setQuantity] = useState(1);
  const [selectedImage, setSelectedImage] = useState(0);
  const [isWishlisted, setIsWishlisted] = useState(false);
  const [activeTab, setActiveTab] = useState<'description' | 'benefits' | 'nutrition' | 'reviews'>('description');

  const productReviews = reviews.filter((r) => r.productId === product.id);

  const handleAddToCart = () => {
    addToCart(product, quantity);
  };

  return (
    <section className="pt-28 pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-sm mb-8">
          <Link href="/" className="text-brown-light hover:text-gold transition-colors">
            Home
          </Link>
          <ChevronRight className="w-4 h-4 text-brown-light" />
          <Link href="/products" className="text-brown-light hover:text-gold transition-colors">
            Products
          </Link>
          <ChevronRight className="w-4 h-4 text-brown-light" />
          <span className="text-brown font-medium">{product.name}</span>
        </nav>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Image Gallery */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            {/* Main Image */}
            <div className="relative aspect-square bg-beige-light rounded-3xl overflow-hidden">
              {product.discount > 0 && (
                <span className="absolute top-4 left-4 z-10 bg-gold text-brown text-sm font-bold px-4 py-2 rounded-full">
                  {product.discount}% OFF
                </span>
              )}
              <Image
                src={product.images[selectedImage]}
                alt={product.name}
                fill
                className="object-cover"
                priority
              />
            </div>

            {/* Thumbnail Gallery */}
            {product.images.length > 1 && (
              <div className="flex gap-4">
                {product.images.map((img, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all ${
                      selectedImage === index
                        ? 'border-gold'
                        : 'border-transparent hover:border-beige'
                    }`}
                  >
                    <Image
                      src={img}
                      alt={`${product.name} - ${index + 1}`}
                      fill
                      className="object-contain p-2"
                    />
                  </button>
                ))}
              </div>
            )}
          </motion.div>

          {/* Product Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-6"
          >
            <div>
              <span className="text-gold font-medium uppercase tracking-wider text-sm">
                {product.category}
              </span>
              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-brown mt-2">
                {product.name}
              </h1>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star
                    key={i}
                    className={`w-5 h-5 ${
                      i < Math.floor(product.rating)
                        ? 'text-gold fill-gold'
                        : 'text-beige fill-beige'
                    }`}
                  />
                ))}
              </div>
              <span className="text-brown-light">
                {product.rating} ({product.reviewCount} reviews)
              </span>
            </div>

            {/* Price */}
            <div className="flex items-baseline gap-3">
              <span className="font-serif text-4xl font-bold text-brown">
                ₹{product.price}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-xl text-brown-light line-through">
                    ₹{product.originalPrice}
                  </span>
                  <span className="bg-gold/20 text-gold px-3 py-1 rounded-full text-sm font-semibold">
                    Save ₹{product.originalPrice - product.price}
                  </span>
                </>
              )}
            </div>

            <p className="text-brown-light leading-relaxed">{product.shortDescription}</p>

            {/* Weight/Size */}
            <div>
              <label className="block text-sm font-medium text-brown mb-2">Size</label>
              <div className="flex gap-3">
                <button className="px-6 py-3 border-2 border-gold bg-gold/10 text-brown rounded-full font-medium">
                  {product.weight}
                </button>
              </div>
            </div>

            {/* Stock Status */}
            <div className="flex items-center gap-2">
              {product.inStock ? (
                <>
                  <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-green-600 font-medium">
                    In Stock ({product.stockCount} available)
                  </span>
                </>
              ) : (
                <>
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-red-500 font-medium">Out of Stock</span>
                </>
              )}
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex flex-col sm:flex-row gap-4">
              {/* Quantity Selector */}
              <div className="flex items-center border border-beige rounded-full">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="w-12 h-12 flex items-center justify-center text-brown hover:text-gold transition-colors"
                >
                  <Minus className="w-5 h-5" />
                </button>
                <span className="w-12 text-center font-semibold text-brown">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="w-12 h-12 flex items-center justify-center text-brown hover:text-gold transition-colors"
                >
                  <Plus className="w-5 h-5" />
                </button>
              </div>

              {/* Add to Cart */}
              <button
                onClick={handleAddToCart}
                disabled={!product.inStock}
                className={`flex-1 flex items-center justify-center gap-3 py-4 rounded-full font-semibold transition-all duration-300 ${
                  product.inStock
                    ? isInCart(product.id)
                      ? 'bg-gold text-brown'
                      : 'bg-brown text-cream hover:bg-brown-light'
                    : 'bg-beige text-brown-light cursor-not-allowed'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {!product.inStock
                  ? 'Out of Stock'
                  : isInCart(product.id)
                  ? 'Added to Cart'
                  : 'Add to Cart'}
              </button>

              {/* Wishlist */}
              <button
                onClick={() => setIsWishlisted(!isWishlisted)}
                className={`w-14 h-14 rounded-full flex items-center justify-center border-2 transition-all ${
                  isWishlisted
                    ? 'bg-red-500 border-red-500 text-white'
                    : 'border-beige text-brown hover:border-gold hover:text-gold'
                }`}
              >
                <Heart className={`w-5 h-5 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-4 pt-6 border-t border-beige">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <Truck className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm font-medium text-brown">Free Shipping</p>
                  <p className="text-xs text-brown-light">Orders over ₹499</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <Shield className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm font-medium text-brown">Secure Payment</p>
                  <p className="text-xs text-brown-light">100% Protected</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center">
                  <RotateCcw className="w-5 h-5 text-gold" />
                </div>
                <div>
                  <p className="text-sm font-medium text-brown">Easy Returns</p>
                  <p className="text-xs text-brown-light">7 Day Policy</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Product Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-16"
        >
          {/* Tab Headers */}
          <div className="flex flex-wrap gap-2 border-b border-beige">
            {(['description', 'benefits', 'nutrition', 'reviews'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-4 font-medium capitalize transition-colors ${
                  activeTab === tab
                    ? 'text-gold border-b-2 border-gold'
                    : 'text-brown-light hover:text-brown'
                }`}
              >
                {tab === 'reviews' ? `Reviews (${productReviews.length})` : tab}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="py-8">
            {activeTab === 'description' && (
              <div className="prose prose-lg max-w-none">
                <p className="text-brown-light leading-relaxed">{product.description}</p>
                <h4 className="font-serif text-xl font-semibold text-brown mt-6 mb-4">
                  Ingredients
                </h4>
                <p className="text-brown-light">{product.ingredients.join(', ')}</p>
              </div>
            )}

            {activeTab === 'benefits' && (
              <div className="grid sm:grid-cols-2 gap-4">
                {product.benefits.map((benefit, index) => (
                  <div key={index} className="flex items-start gap-3 p-4 bg-beige-light rounded-xl">
                    <div className="w-6 h-6 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4 text-gold" />
                    </div>
                    <span className="text-brown">{benefit}</span>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'nutrition' && (
              <div className="max-w-md">
                <h4 className="font-serif text-xl font-semibold text-brown mb-4">
                  Nutrition Facts
                </h4>
                <p className="text-sm text-brown-light mb-4">
                  Serving Size: {product.nutritionFacts.servingSize}
                </p>
                <div className="space-y-3">
                  {Object.entries(product.nutritionFacts)
                    .filter(([key]) => key !== 'servingSize')
                    .map(([key, value]) => (
                      <div
                        key={key}
                        className="flex items-center justify-between py-2 border-b border-beige"
                      >
                        <span className="text-brown capitalize">
                          {key.replace(/([A-Z])/g, ' $1').trim()}
                        </span>
                        <span className="font-medium text-brown">{value}</span>
                      </div>
                    ))}
                </div>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div className="space-y-6">
                {productReviews.length === 0 ? (
                  <p className="text-brown-light text-center py-8">
                    No reviews yet. Be the first to review this product!
                  </p>
                ) : (
                  productReviews.map((review) => (
                    <div key={review.id} className="bg-beige-light rounded-2xl p-6">
                      <div className="flex items-start gap-4">
                        <div className="w-12 h-12 rounded-full bg-gold/20 flex items-center justify-center shrink-0">
                          <span className="font-serif font-bold text-gold text-lg">
                            {review.customerName.charAt(0)}
                          </span>
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center justify-between mb-2">
                            <div>
                              <p className="font-semibold text-brown">{review.customerName}</p>
                              {review.verified && (
                                <span className="text-xs text-gold">Verified Buyer</span>
                              )}
                            </div>
                            <span className="text-sm text-brown-light">
                              {new Date(review.date).toLocaleDateString('en-IN', {
                                month: 'short',
                                day: 'numeric',
                                year: 'numeric',
                              })}
                            </span>
                          </div>
                          <div className="flex items-center gap-1 mb-3">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < review.rating
                                    ? 'text-gold fill-gold'
                                    : 'text-beige fill-beige'
                                }`}
                              />
                            ))}
                          </div>
                          <p className="text-brown-light">{review.comment}</p>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </section>
  );
}

function RelatedProducts({ currentProduct }: { currentProduct: (typeof products)[0] }) {
  const relatedProducts = products
    .filter((p) => p.categorySlug === currentProduct.categorySlug && p.id !== currentProduct.id)
    .slice(0, 4);

  if (relatedProducts.length === 0) return null;

  return (
    <section className="py-16 bg-beige-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 className="font-serif text-3xl font-bold text-brown text-center mb-12">
          You May Also Like
        </h2>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {relatedProducts.map((product) => (
            <Link
              key={product.id}
              href={`/products/${product.slug}`}
              className="group bg-warm-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all"
            >
              <div className="relative aspect-square bg-cream">
                <Image
                  src={product.image}
                  alt={product.name}
                  fill
                  className="object-cover group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-4">
                <h3 className="font-serif font-semibold text-brown group-hover:text-gold transition-colors line-clamp-1">
                  {product.name}
                </h3>
                <p className="font-bold text-brown mt-2">₹{product.price}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
