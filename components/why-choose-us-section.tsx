import { Check, Gauge, Shield, Clock, Package, Palette, Award } from "lucide-react"

const features = [
  {
    icon: Gauge,
    title: "High Precision Technology",
    description: "Advanced 6-colour flexographic printing for exceptional detail and accuracy",
  },
  {
    icon: Shield,
    title: "Strong Quality Control",
    description: "Rigorous inspection systems at every stage of production",
  },
  {
    icon: Clock,
    title: "Fast Lead Times",
    description: "Quick turnaround without compromising on quality",
  },
  {
    icon: Package,
    title: "Low MOQ",
    description: "Flexible minimum order quantities to suit your needs",
  },
  {
    icon: Palette,
    title: "100% Colour Consistency",
    description: "Precise color matching across all batches",
  },
  {
    icon: Award,
    title: "Industry Certified",
    description: "ISO 9001:2015 certified manufacturing processes",
  },
]

export function WhyChooseUsSection() {
  return (
    <section id="why-us" className="py-20 lg:py-28 bg-primary text-primary-foreground">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div>
            <p className="text-sm font-semibold text-gold uppercase tracking-wider mb-3">Why Choose Us</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-6 text-balance">
              Precision Manufacturing for Premium Brands
            </h2>
            <p className="text-lg text-primary-foreground/80 mb-8 leading-relaxed">
              With decades of experience and cutting-edge technology, we deliver labels that elevate your brand and meet
              the highest industry standards.
            </p>

            <div className="space-y-4">
              {[
                "6-colour flexographic printing",
                "Cold foil & spot UV finishing",
                "In-line die cutting",
                "Full lamination capabilities",
              ].map((item) => (
                <div key={item} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-gold flex items-center justify-center">
                    <Check className="w-4 h-4 text-gold-foreground" />
                  </div>
                  <span className="text-primary-foreground/90">{item}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {features.map((feature) => (
              <div
                key={feature.title}
                className="bg-primary-foreground/10 backdrop-blur-sm rounded-xl p-6 border border-primary-foreground/20 hover:bg-primary-foreground/15 transition-colors"
              >
                <feature.icon className="w-8 h-8 text-gold mb-4" />
                <h3 className="font-semibold text-primary-foreground mb-2">{feature.title}</h3>
                <p className="text-sm text-primary-foreground/70">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
