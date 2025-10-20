import { Card, CardContent } from "@/components/ui/card"
import { Code2, Cog, Shield, Brain, Lightbulb, Smartphone } from "lucide-react"

const services = [
  {
    icon: Code2,
    title: "Desarrollo de Software",
    description:
      "Creamos aplicaciones empresariales a medida que se adaptan perfectamente a tus necesidades y procesos de negocio.",
  },
  {
    icon: Cog,
    title: "Automatización de Procesos",
    description: "Optimizamos tus operaciones eliminando tareas repetitivas y aumentando la eficiencia de tu equipo.",
  },
  {
    icon: Shield,
    title: "Ciberseguridad",
    description: "Protegemos tu información y sistemas con las mejores prácticas de seguridad digital.",
  },
  {
    icon: Brain,
    title: "Inteligencia Artificial",
    description: "Implementamos soluciones de IA y análisis de datos para tomar decisiones más inteligentes.",
  },
  {
    icon: Smartphone,
    title: "Plataformas Web y Móviles",
    description: "Desarrollamos experiencias digitales modernas y responsivas para todos los dispositivos.",
  },
  {
    icon: Lightbulb,
    title: "Consultoría Tecnológica",
    description: "Te asesoramos en la transformación digital de tu empresa con estrategias personalizadas.",
  },
]

export function Services() {
  return (
    <section id="servicios" className="py-20 bg-[#F2F2F2]">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-[#1C1C1C] mb-4 text-balance">
            Nuestros <span className="text-[#0B3D91]">Servicios</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto text-pretty leading-relaxed">
            Soluciones tecnológicas completas para impulsar tu negocio hacia la innovación
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => {
            const Icon = service.icon
            return (
              <Card
                key={index}
                className="group hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border-none bg-white"
              >
                <CardContent className="p-6">
                  <div className="mb-4 inline-flex p-3 bg-[#00BFFF]/10 rounded-lg group-hover:bg-[#00BFFF] transition-colors">
                    <Icon className="w-8 h-8 text-[#00BFFF] group-hover:text-white transition-colors" />
                  </div>
                  <h3 className="text-xl font-bold text-[#1C1C1C] mb-3">{service.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            )
          })}
        </div>
      </div>
    </section>
  )
}
