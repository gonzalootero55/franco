"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Clock, MessageCircle } from "lucide-react"

const WHATSAPP_LINK = "https://wa.me/549XXXXXXXXXX"

const services = [
  {
    title: "Masaje Relajante",
    description:
      "Técnicas suaves y envolventes que alivian el estrés y promueven una profunda sensación de calma y bienestar.",
    duration: "60 min",
    image: "/images/masaje-relajante.jpg",
  },
  {
    title: "Masaje Descontracturante",
    description:
      "Trabajo profundo en zonas de tensión muscular para liberar contracturas y restaurar la movilidad.",
    duration: "60 min",
    image: "/images/masaje-descontracturante.jpg",
  },
  {
    title: "Masaje Deportivo",
    description:
      "Ideal para deportistas, ayuda en la recuperación muscular, prevención de lesiones y mejora del rendimiento.",
    duration: "60 min",
    image: "/images/masaje-deportivo.jpg",
  },
  {
    title: "Masaje con Piedras Calientes",
    description:
      "Combina el poder del calor con técnicas manuales para una relajación profunda y alivio de dolores.",
    duration: "60 min",
    image: "/images/masaje-piedras.jpg",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 md:py-28 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Nuestros Servicios
          </h2>
          <p className="text-muted-foreground max-w-2xl mx-auto text-lg">
            Cada sesión es personalizada según tus necesidades, utilizando técnicas
            profesionales y productos de alta calidad.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service) => (
            <Card
              key={service.title}
              className="overflow-hidden border-border/50 shadow-sm hover:shadow-md transition-shadow duration-300 bg-card"
            >
              <CardHeader className="p-0">
                <div className="relative h-48 w-full">
                  <Image
                    src={service.image}
                    alt={service.title}
                    fill
                    className="object-cover"
                  />
                </div>
              </CardHeader>
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-foreground mb-2">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-sm leading-relaxed mb-4">
                  {service.description}
                </p>
                <div className="flex items-center gap-2 text-sm text-primary">
                  <Clock className="w-4 h-4" />
                  <span>{service.duration}</span>
                </div>
              </CardContent>
              <CardFooter className="p-6 pt-0">
                <Button
                  asChild
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground rounded-full"
                >
                  <a
                    href={WHATSAPP_LINK}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <MessageCircle className="w-4 h-4" />
                    Reservar
                  </a>
                </Button>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
