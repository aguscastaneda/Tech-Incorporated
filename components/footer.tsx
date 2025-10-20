export function Footer() {
  return (
    <footer className="bg-[#0B3D91] text-white py-12">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          <div>
            <h3 className="text-2xl font-bold mb-4">
              Tech <span className="text-[#00BFFF]">Incorporated</span>
            </h3>
            <p className="text-gray-300 leading-relaxed">
              Transformamos empresas con tecnología real, innovación constante y compromiso con los resultados.
            </p>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Servicios</h4>
            <ul className="space-y-2 text-gray-300">
              <li>Desarrollo de Software</li>
              <li>Automatización de Procesos</li>
              <li>Ciberseguridad</li>
              <li>Inteligencia Artificial</li>
              <li>Consultoría Tecnológica</li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold mb-4 text-lg">Contacto</h4>
            <ul className="space-y-2 text-gray-300">
              <li>contacto@techincorporated.com</li>
              <li>+54 11 5880-0826</li>
              <li>Buenos Aires, Argentina</li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/20 pt-8 text-center text-gray-300">
          <p>&copy; {new Date().getFullYear()} Tech Incorporated. Todos los derechos reservados.</p>
        </div>
      </div>
    </footer>
  )
}
