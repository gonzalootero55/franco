"use client"

import Image from "next/image"
import { Button } from "@/components/ui/button"
import { MessageCircle } from "lucide-react"

const WHATSAPP_LINK = "https://wa.me/549XXXXXXXXXX"

export function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <Image
          src="/images/hero-massage.jpg"
          alt="Ambiente de spa relajante"
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-foreground/40" />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl lg:text-6xl font-semibold text-card mb-6 text-balance">
            Masajes Terapéuticos
          </h1>
          <p className="text-xl md:text-2xl text-card/90 mb-4 font-light">
            Relajación, bienestar y equilibrio para tu cuerpo
          </p>
          <p className="text-base md:text-lg text-card/80 mb-10 max-w-xl mx-auto leading-relaxed">
            Ofrecemos servicios profesionales de masoterapia diseñados para aliviar el
            estrés, reducir tensiones musculares y promover tu bienestar integral.
          </p>
          <Button
            asChild
            size="lg"
            className="bg-primary hover:bg-primary/90 text-primary-foreground rounded-full px-8 py-6 text-lg shadow-lg transition-all duration-300 hover:scale-105"
          >
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3"
            >
              <MessageCircle className="w-5 h-5" />
              Reservar por WhatsApp
            </a>
          </Button>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 animate-bounce">
        <div className="w-6 h-10 border-2 border-card/60 rounded-full flex justify-center pt-2">
          <div className="w-1.5 h-3 bg-card/60 rounded-full" />
        </div>
      </div>
    </section>
  )
}
