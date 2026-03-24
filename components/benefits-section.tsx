import { Brain, Activity, Droplets, Sparkles } from "lucide-react"

const benefits = [
  {
    icon: Brain,
    title: "Reduce el estrés",
    description: "Disminuye los niveles de cortisol y promueve la relajación mental",
  },
  {
    icon: Activity,
    title: "Alivia tensiones",
    description: "Libera contracturas y reduce el dolor muscular acumulado",
  },
  {
    icon: Droplets,
    title: "Mejora la circulación",
    description: "Estimula el flujo sanguíneo y la oxigenación de los tejidos",
  },
  {
    icon: Sparkles,
    title: "Promueve relajación",
    description: "Induce un estado de calma profunda y bienestar general",
  },
]

export function BenefitsSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Beneficios del Masaje
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Los masajes regulares contribuyen significativamente a tu salud física y
            mental.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {benefits.map((benefit) => (
            <div
              key={benefit.title}
              className="flex flex-col items-center text-center p-6 rounded-2xl bg-card border border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300"
            >
              <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mb-5">
                <benefit.icon className="w-8 h-8 text-primary" />
              </div>
              <h3 className="text-lg font-semibold text-foreground mb-2">
                {benefit.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {benefit.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
