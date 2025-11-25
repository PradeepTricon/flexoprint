import { Star, Quote } from "lucide-react"

const testimonials = [
  {
    quote:
      "FlexoPrint has been our trusted label partner for 5 years. Their attention to detail and color consistency is unmatched in the industry.",
    author: "Rajesh Kumar",
    role: "Procurement Head",
    company: "Leading Cosmetics Brand",
    rating: 5,
  },
  {
    quote:
      "Fast turnaround times and excellent quality control. They understand our requirements and always deliver on time.",
    author: "Priya Sharma",
    role: "Operations Manager",
    company: "Chemical Manufacturing Co.",
    rating: 5,
  },
  {
    quote:
      "The premium finishing options like cold foil have helped elevate our product packaging. Highly recommended for quality labels.",
    author: "Amit Patel",
    role: "Brand Manager",
    company: "Nutraceuticals Company",
    rating: 5,
  },
]

export function TestimonialsSection() {
  return (
    <section className="py-20 lg:py-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-sm font-semibold text-accent uppercase tracking-wider mb-3">Testimonials</p>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground tracking-tight text-balance">
            What Our Clients Say
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <div
              key={index}
              className="bg-card rounded-2xl p-8 border border-border shadow-sm hover:shadow-lg transition-shadow"
            >
              <Quote className="w-10 h-10 text-accent/20 mb-4" />

              <div className="flex gap-1 mb-4">
                {Array.from({ length: testimonial.rating }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>

              <p className="text-foreground mb-6 leading-relaxed">&ldquo;{testimonial.quote}&rdquo;</p>

              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="text-lg font-semibold text-foreground">{testimonial.author.charAt(0)}</span>
                </div>
                <div>
                  <p className="font-semibold text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">
                    {testimonial.role}, {testimonial.company}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
