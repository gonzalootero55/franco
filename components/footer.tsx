import { MessageCircle } from "lucide-react"

const WHATSAPP_LINK = "https://wa.me/549XXXXXXXXXX"

export function Footer() {
  return (
    <footer className="py-8 bg-foreground">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="text-center md:text-left">
            <p className="text-card font-medium">Masajes Terapéuticos</p>
            <p className="text-card/60 text-sm">
              Bienestar y relajación profesional
            </p>
          </div>

          <a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2 text-card/80 hover:text-card transition-colors text-sm"
          >
            <MessageCircle className="w-4 h-4" />
            Contactar por WhatsApp
          </a>
        </div>

        <div className="mt-6 pt-6 border-t border-card/10 text-center">
          <p className="text-card/50 text-sm">
            © {new Date().getFullYear()} Masajes Terapéuticos. Todos los derechos
            reservados.
          </p>
        </div>
      </div>
    </footer>
  )
}
