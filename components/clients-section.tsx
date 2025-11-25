export function ClientsSection() {
  const clients = ["Himalaya", "Dabur", "Marico", "ITC", "Godrej", "Emami", "Pidilite", "Asian Paints"]

  return (
    <section className="py-16 lg:py-20 border-y border-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm font-medium text-muted-foreground mb-10 uppercase tracking-wider">
          Trusted by Industry Leaders
        </p>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-8 items-center">
          {clients.map((client) => (
            <div key={client} className="flex items-center justify-center">
              <div className="h-12 px-6 bg-secondary rounded-lg flex items-center justify-center">
                <span className="text-sm font-semibold text-muted-foreground">{client}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
