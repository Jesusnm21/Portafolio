export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0b0d14] border-t border-white/5 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-10">
        
        {/* Contenido Principal Footer */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8 mb-12">
          
          {/* Columna 1: Branding */}
          <div className="space-y-4">
            <h3 className="text-xl font-bold text-white flex items-center gap-2">
              <i className="fa-solid fa-code text-cyan-400"></i>
              Portafolio Profesional
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              Próximo Ingeniero en Sistemas Computacionales dedicado a crear soluciones tecnológicas innovadoras, escalables y de alta calidad.
            </p>
          </div>

          {/* Columna 2: Enlaces Rápidos */}
          <div>
            <h4 className="text-white font-bold mb-4">Navegación Rápida</h4>
            <ul className="space-y-2">
              <li><a href="#sobre-mi" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Sobre Mí</a></li>
              <li><a href="#habilidades" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Habilidades</a></li>
              <li><a href="#proyectos" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Proyectos</a></li>
              <li><a href="#contacto" className="text-gray-400 hover:text-cyan-400 text-sm transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3: Info */}
          <div>
            <h4 className="text-white font-bold mb-4">Información</h4>
            <ul className="space-y-3">
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span className="font-medium text-white">Email:</span> jesusnmartinez3@gmail.com
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span className="font-medium text-white">Teléfono:</span> +52 55 21 13 66 35
              </li>
              <li className="text-gray-400 text-sm flex items-center gap-2">
                <span className="font-medium text-white">Ubicación:</span> Jilotepec, Estado de México
              </li>
            </ul>
          </div>

        </div>

        {/* Barra Inferior */}
        <div className="border-t border-white/5 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Portafolio Profesional de Jesús Navarrete. <br className="md:hidden" />
            Hecho con <i className="fa-solid fa-heart text-red-500 mx-1"></i> y código limpio.
          </p>
          
          <button 
            onClick={scrollToTop}
            className="w-10 h-10 bg-[#161b22] border border-white/10 rounded-full flex items-center justify-center text-gray-400 hover:text-cyan-400 hover:border-cyan-400/50 transition-all group"
            aria-label="Volver arriba"
          >
            <i className="fa-solid fa-arrow-up group-hover:-translate-y-1 transition-transform"></i>
          </button>
        </div>

      </div>
    </footer>
  );
};