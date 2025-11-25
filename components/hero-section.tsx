import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative pt-24 lg:pt-32 pb-16 lg:pb-24 overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary border border-border">
              <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
              <span className="text-sm font-medium text-muted-foreground">Bangalore&apos;s Premier Label Printer</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-foreground leading-tight text-balance">
              High-Quality
              <span className="block text-accent">Flexographic</span>
              Label Printing
            </h1>

            <p className="text-lg text-muted-foreground max-w-xl leading-relaxed">
              Premium labels for cosmetics, chemicals, nutraceuticals, FMCG and more. Precision printing with unmatched
              quality control for your brand.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <Button size="lg" className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2">
                Get a Quote
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline">
                View Products
              </Button>
            </div>

            <div className="flex items-center gap-8 pt-4">
              <div>
                <p className="text-3xl font-bold text-foreground">500+</p>
                <p className="text-sm text-muted-foreground">Brands Served</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">10M+</p>
                <p className="text-sm text-muted-foreground">Labels/Month</p>
              </div>
              <div className="w-px h-12 bg-border" />
              <div>
                <p className="text-3xl font-bold text-foreground">100%</p>
                <p className="text-sm text-muted-foreground">Color Match</p>
              </div>
            </div>
          </div>

          <div className="relative">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-4">
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary shadow-lg">
                  <img
                    src="/cosmetic-serum-bottle-with-premium-golden-label.jpg"
                    alt="Cosmetic serum bottle with premium label"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary shadow-lg">
                  <img
                    src="/chemical-bottle-with-waterproof-bopp-label.jpg"
                    alt="Chemical bottle with waterproof label"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
              <div className="space-y-4 pt-8">
                <div className="relative aspect-square rounded-2xl overflow-hidden bg-secondary shadow-lg">
                  <img
                    src="/nutraceutical-supplement-bottle-with-modern-label.jpg"
                    alt="Nutraceutical bottle with label"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="relative aspect-[3/4] rounded-2xl overflow-hidden bg-secondary shadow-lg">
                  <img
                    src="/juice-bottle-with-colorful-wraparound-label.jpg"
                    alt="Beverage bottle with wraparound label"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>

            <div className="absolute -bottom-4 -left-4 bg-card rounded-xl p-4 shadow-xl border border-border">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                  <svg className="w-6 h-6 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    />
                  </svg>
                </div>
                <div>
                  <p className="font-semibold text-foreground">ISO 9001:2015</p>
                  <p className="text-sm text-muted-foreground">Certified Quality</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
