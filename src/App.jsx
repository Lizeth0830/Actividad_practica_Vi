import Navbar from './components/Navbar'

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <Navbar />
      
      {/* Contenido de la página */}
      <main className="max-w-7xl mx-auto px-4 py-8">
        {/* Sección Inicio */}
        <section id="inicio" className="mb-16">
          <div className="text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Bienvenido a Mi App
            </h2>
            <p className="text-lg text-gray-600 mb-8">
              Navbar responsiva funcionando con React 19 y Tailwind v4
            </p>
            <div className="bg-white rounded-lg shadow-md p-8">
              <h3 className="text-2xl font-semibold mb-4">✅ Navbar implementada</h3>
              <p className="text-gray-600">
                Reduce el tamaño de la ventana para ver el menú hamburguesa en acción.
              </p>
            </div>
          </div>
        </section>

        {/* Sección Servicios */}
        <section id="servicios" className="mb-16">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Servicios</h2>
            <p className="text-gray-600">Contenido de servicios aquí...</p>
          </div>
        </section>

        {/* Sección Contacto */}
        <section id="contacto">
          <div className="bg-white rounded-lg shadow-md p-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-6">Contacto</h2>
            <p className="text-gray-600">Información de contacto aquí...</p>
          </div>
        </section>
      </main>
    </div>
  )
}