import { Navigation } from "@/components/navigation"
import { HeroSection } from "@/components/sections/hero"
import { FeaturesSection } from "@/components/features-section"
import { ProductPreviewSection } from "@/components/product-preview-section"
import { AboutSection } from "@/components/about-section"
import { PricingSection } from "@/components/pricing-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FAQSection } from "@/components/faq-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navigation />
      <HeroSection />
      <FeaturesSection />
      <ProductPreviewSection />
      <AboutSection />
      <PricingSection />
      <TestimonialsSection />
      <FAQSection />
      <Footer />
    </main>
  )
}
