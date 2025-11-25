import { Palette, Layers, Printer, Search, RotateCcw, Package } from "lucide-react"

const steps = [
  {
    icon: Palette,
    title: "Artwork",
    description: "Submit your design files for review",
  },
  {
    icon: Layers,
    title: "Plate Making",
    description: "Create precision printing plates",
  },
  {
    icon: Printer,
    title: "Printing",
    description: "High-speed flexographic printing",
  },
  {
    icon: Search,
    title: "Inspection",
    description: "Quality control verification",
  },
  {
    icon: RotateCcw,
    title: "Rewinding",
    description: "Roll finishing and preparation",
  },
  {
    icon: Package,
    title: "Packing",
    description: "Secure packaging for delivery",
  },
]

export function ProcessSection() {
  return (
    <section id="process" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Our Process</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            From Artwork to Delivery
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">A streamlined workflow ensuring quality at every step</p>
        </div>

        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-border -translate-y-1/2" />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 lg:gap-4">
            {steps.map((step, index) => (
              <div key={step.title} className="relative">
                <div className="flex flex-col items-center text-center">
                  <div className="relative z-10 w-16 h-16 rounded-full bg-card border-2 border-border flex items-center justify-center mb-4 shadow-sm">
                    <step.icon className="w-7 h-7 text-accent" />
                    <div className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-accent text-accent-foreground text-xs font-bold flex items-center justify-center">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="font-semibold text-foreground mb-1">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
