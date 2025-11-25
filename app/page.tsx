import { Header } from "@/components/header"
import { HeroSection } from "@/components/hero-section"
import { IndustriesSection } from "@/components/industries-section"
import { ProductsSection } from "@/components/products-section"
import { WhyChooseUsSection } from "@/components/why-choose-us-section"
import { ProcessSection } from "@/components/process-section"
import { ClientsSection } from "@/components/clients-section"
import { TestimonialsSection } from "@/components/testimonials-section"
import { FactorySection } from "@/components/factory-section"
import { QuoteSection } from "@/components/quote-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <main className="min-h-screen bg-background">
      <Header />
      <HeroSection />
      <IndustriesSection />
      <ProductsSection />
      <WhyChooseUsSection />
      <ProcessSection />
      <ClientsSection />
      <TestimonialsSection />
      <FactorySection />
      <QuoteSection />
      <Footer />
    </main>
  )
}
