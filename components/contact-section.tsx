import { Button } from "@/components/ui/button"
import { MessageCircle, MapPin, Clock } from "lucide-react"

const WHATSAPP_LINK = "https://wa.me/549XXXXXXXXXX"

export function ContactSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
            Contacto
          </h2>
          <p className="text-muted-foreground text-lg mb-10">
            Reserva tu sesión y comienza tu camino hacia el bienestar
          </p>

          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-sm mb-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <MapPin className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Ubicación</h3>
                <p className="text-muted-foreground text-sm">
                  Zona Norte, Buenos Aires
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Horarios</h3>
                <p className="text-muted-foreground text-sm">
                  Lunes a Sábado: 9:00 - 20:00
                </p>
              </div>
            </div>

            <Button
              asChild
              size="lg"
              className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-10 py-6 text-lg shadow-lg transition-all duration-300 hover:scale-105"
            >
              <a
                href={WHATSAPP_LINK}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3"
              >
                <MessageCircle className="w-5 h-5" />
                Contactar por WhatsApp
              </a>
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
