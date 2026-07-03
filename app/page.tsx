import { Navbar } from '@/components/layout/navbar';
import { HeroSection } from '@/components/home/hero-section';
import { TrustBadges } from '@/components/home/trust-badges';
import { FeaturedProducts } from '@/components/home/featured-products';
import { ProductCategories } from '@/components/home/product-categories';
import { WhyChooseUs } from '@/components/home/why-choose-us';
import { OfferBanner } from '@/components/home/offer-banner';
import { Testimonials } from '@/components/home/testimonials';
import { FAQSection } from '@/components/home/faq-section';
import { Newsletter } from '@/components/home/newsletter';
import { Footer } from '@/components/layout/footer';

export default function HomePage() {
  return (
    <main>
      <Navbar />
      <HeroSection />
      <TrustBadges />
      <FeaturedProducts />
      <ProductCategories />
      <WhyChooseUs />
      <OfferBanner />
      <Testimonials />
      <FAQSection />
      <Newsletter />
      <Footer />
    </main>
  );
}
