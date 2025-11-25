import { Settings, Layers, Scissors, FileStack } from "lucide-react"

const capabilities = [
  {
    icon: Settings,
    title: "6-Colour Flexo",
    description: "High-speed multi-colour printing",
  },
  {
    icon: Layers,
    title: "Cold Foil",
    description: "Premium metallic finishes",
  },
  {
    icon: Scissors,
    title: "Die Cutting",
    description: "Precision shape cutting",
  },
  {
    icon: FileStack,
    title: "Lamination",
    description: "Full surface protection",
  },
]

export function FactorySection() {
  return (
    <section id="factory" className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="order-2 lg:order-1">
            <div className="grid grid-cols-2 gap-4">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img
                  src="/flexographic-printing-machine-industrial-factory.jpg"
                  alt="Flexographic printing machine"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mt-8">
                <img src="/label-printing-production-line-rolls.jpg" alt="Production line" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden">
                <img src="/quality-control-inspection-printed-labels.jpg" alt="Quality control" className="w-full h-full object-cover" />
              </div>
              <div className="aspect-[4/3] rounded-2xl overflow-hidden mt-8">
                <img src="/modern-printing-factory-interior-machinery.jpg" alt="Factory interior" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>

          <div className="order-1 lg:order-2">
            <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Our Factory</p>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight mb-6 text-balance">
              State-of-the-Art Manufacturing Facility
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Our modern facility in Bangalore is equipped with the latest flexographic printing technology, enabling us
              to deliver exceptional quality at scale.
            </p>

            <div className="grid sm:grid-cols-2 gap-4">
              {capabilities.map((cap) => (
                <div key={cap.title} className="bg-card rounded-xl p-5 border border-border">
                  <cap.icon className="w-8 h-8 text-accent mb-3" />
                  <h3 className="font-semibold text-foreground mb-1">{cap.title}</h3>
                  <p className="text-sm text-muted-foreground">{cap.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
