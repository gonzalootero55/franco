import { Award, Heart, User } from "lucide-react"

export function AboutSection() {
  return (
    <section className="py-20 md:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-semibold text-foreground mb-4">
              Sobre Mí
            </h2>
            <div className="w-20 h-1 bg-primary mx-auto rounded-full" />
          </div>

          <div className="bg-card rounded-2xl p-8 md:p-12 shadow-sm">
            <p className="text-foreground/80 text-lg leading-relaxed mb-8 text-center">
              Soy masajista profesional con más de 10 años de experiencia en el
              campo de la terapia manual. Mi enfoque se centra en brindar
              tratamientos personalizados que atienden las necesidades específicas
              de cada persona, combinando técnicas tradicionales y modernas para
              lograr los mejores resultados.
            </p>
            <p className="text-foreground/80 text-lg leading-relaxed text-center">
              Mi compromiso es crear un espacio de tranquilidad donde puedas
              desconectarte del estrés diario y reconectar con tu bienestar físico
              y emocional. Cada sesión está diseñada para proporcionar alivio,
              relajación y una renovada sensación de equilibrio.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-12">
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Award className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Certificada</h3>
                <p className="text-sm text-muted-foreground">
                  Formación profesional en masoterapia
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <User className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">+10 Años</h3>
                <p className="text-sm text-muted-foreground">
                  De experiencia profesional
                </p>
              </div>
              <div className="flex flex-col items-center text-center p-4">
                <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center mb-4">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="font-semibold text-foreground mb-1">Personalizado</h3>
                <p className="text-sm text-muted-foreground">
                  Tratamientos a tu medida
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
