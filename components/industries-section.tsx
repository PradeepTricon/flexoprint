import { Sparkles, FlaskConical, Pill, Droplets, Snowflake, Wine, Syringe, Building2 } from "lucide-react"

const industries = [
  {
    icon: Sparkles,
    name: "Cosmetics & Beauty",
    description: "Premium labels for skincare, haircare, and beauty products",
  },
  {
    icon: FlaskConical,
    name: "Chemicals & Cleaners",
    description: "Durable, chemical-resistant labels for industrial use",
  },
  {
    icon: Pill,
    name: "Nutraceuticals",
    description: "Compliant labels for supplements and health products",
  },
  {
    icon: Droplets,
    name: "Engine Oils & Lubricants",
    description: "Oil and heat-resistant labels for automotive",
  },
  {
    icon: Snowflake,
    name: "Frozen Foods",
    description: "Freeze-resistant labels that maintain adhesion",
  },
  {
    icon: Wine,
    name: "Craft Beverages",
    description: "Eye-catching labels for wines, spirits, and craft drinks",
  },
  {
    icon: Syringe,
    name: "Pharma Small Batch",
    description: "Precise, compliant labels for pharmaceutical products",
  },
  {
    icon: Building2,
    name: "FMCG Products",
    description: "High-volume labels for fast-moving consumer goods",
  },
]

export function IndustriesSection() {
  return (
    <section id="industries" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Industries We Serve</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Trusted by Leading Brands Across Industries
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            We deliver specialized labeling solutions tailored to your industry&apos;s unique requirements
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {industries.map((industry) => (
            <div
              key={industry.name}
              className="group bg-card rounded-xl p-6 border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-12 h-12 rounded-lg bg-accent/10 flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                <industry.icon className="w-6 h-6 text-accent" />
              </div>
              <h3 className="font-semibold text-foreground mb-2">{industry.name}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{industry.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
