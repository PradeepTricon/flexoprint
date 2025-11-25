import { ArrowUpRight } from "lucide-react"

const products = [
  {
    name: "Flexo Printed Labels",
    description: "High-speed, high-quality labels for all applications",
    image: "/flexographic-printed-label-rolls-colorful.jpg",
  },
  {
    name: "Waterproof BOPP Labels",
    description: "Durable labels that withstand moisture and chemicals",
    image: "/waterproof-bopp-label-on-bottle.jpg",
  },
  {
    name: "High-Finish Labels",
    description: "Cold foil, spot UV, and premium finishing options",
    image: "/premium-gold-foil-label-luxury-packaging.jpg",
  },
  {
    name: "Wraparound Bottle Labels",
    description: "Seamless labels that wrap around containers",
    image: "/wraparound-bottle-label-beverage.jpg",
  },
  {
    name: "Multi-Layer Labels",
    description: "Expandable labels with multiple information panels",
    image: "/multi-layer-peel-back-label-pharmaceutical.jpg",
  },
  {
    name: "Barcode & Logistics Labels",
    description: "Scannable labels for tracking and inventory",
    image: "/barcode-logistics-roll-labels-warehouse.jpg",
  },
]

export function ProductsSection() {
  return (
    <section id="products" className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Our Products</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            Complete Label Solutions for Every Need
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => (
            <div
              key={product.name}
              className="group relative bg-card rounded-2xl overflow-hidden border border-border hover:border-accent/50 transition-all duration-300 hover:shadow-xl"
            >
              <div className="aspect-[4/3] overflow-hidden">
                <img
                  src={product.image || "/placeholder.svg"}
                  alt={product.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-semibold text-lg text-foreground mb-2">{product.name}</h3>
                    <p className="text-sm text-muted-foreground">{product.description}</p>
                  </div>
                  <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-accent-foreground transition-colors">
                    <ArrowUpRight className="w-5 h-5" />
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
