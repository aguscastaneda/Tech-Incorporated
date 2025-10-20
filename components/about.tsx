import { Card, CardContent } from "@/components/ui/card"
import { Target, Zap, TrendingUp, Users } from "lucide-react"

const values = [
  {
    icon: Zap,
    title: "Innovación",
    description: "Siempre a la vanguardia de la tecnología",
  },
  {
    icon: Target,
    title: "Compromiso",
    description: "Dedicados al éxito de nuestros clientes",
  },
  {
    icon: TrendingUp,
    title: "Eficiencia",
    description: "Soluciones que realmente mejoran resultados",
  },
  {
    icon: Users,
    title: "Confianza",
    description: "Relaciones duraderas basadas en resultados",
  },
]

export function About() {
  return (
    <section id="nosotros" className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center mb-16">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-6 text-balance">
              Sobre <span className="text-[#0B3D91]">Nosotros</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              Tech Incorporated es una empresa especializada en el desarrollo, integración y personalización de
              soluciones tecnológicas para negocios que quieren dar un salto hacia la innovación.
            </p>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              A diferencia de las compañías que solo venden productos tecnológicos, ofrecemos un acompañamiento
              completo: analizamos la situación de cada cliente, diseñamos una solución a medida y nos encargamos de
              implementarla y mantenerla en funcionamiento.
            </p>
            <p className="text-lg text-gray-600 leading-relaxed">
              Nuestra meta no es solo vender tecnología, sino ayudar a transformar empresas desde adentro, haciendo que
              cada sistema realmente mejore la forma en que trabajan.
            </p>
          </div>

          <div className="relative">
            <div className="aspect-square rounded-2xl bg-gradient-to-br from-[#0B3D91] to-[#00BFFF] p-1">
              <div className="w-full h-full rounded-2xl bg-white flex items-center justify-center">
                <img
                  src="/modern-tech-team-working-with-computers-and-digita.jpg"
                  alt="Tech Incorporated Team"
                  className="w-full h-full object-cover rounded-2xl"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {values.map((value, index) => {
            const Icon = value.icon
            return (
              <Card
                key={index}
                className="border-2 border-[#0B3D91]/10 hover:border-[#00BFFF] transition-colors bg-white"
              >
                <CardContent className="p-6 text-center">
                  <div className="inline-flex p-3 bg-[#0B3D91] rounded-lg mb-4">
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
