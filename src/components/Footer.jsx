import { scrollToSection } from '../utils/scrollToSection';
import logoJn from '../assets/logo-jn.webp';

export const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#030a18] border-t border-[#38bdf8]/15 pt-16 pb-8 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        {/* Contenido Principal Footer */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 mb-12">
          {/* Columna 1: Branding y Propuesta de Valor */}
          <div className="md:col-span-5 space-y-4 anim-left delay-1">
            <div className="flex flex-wrap items-center gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={logoJn}
                  alt="Logo JN"
                  loading="lazy"
                  decoding="async"
                  className="w-10 h-10 shrink-0 drop-shadow-[0_0_12px_rgba(56,189,248,0.3)]"
                />
                <div className="leading-tight">
                  <div className="font-['Outfit',sans-serif] text-base font-extrabold tracking-wide text-white uppercase">
                    Jesús Navarrete
                  </div>
                  <div className="text-xs font-medium text-[#38bdf8]">
                    Desarrollador Full Stack
                  </div>
                </div>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Open to Work
              </span>
            </div>

            <p className="text-[#94a3b8] text-sm leading-relaxed max-w-md">
              Ingeniero en Sistemas Computacionales enfocado en crear aplicaciones web, móviles y de escritorio con Python, React, Docker e integración de Inteligencia Artificial.
            </p>

            <div className="flex items-center gap-3 pt-1">
              <a href="https://www.linkedin.com/in/jesus-navarrete-martinez/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn">
                <i className="fa-brands fa-linkedin-in"></i>
              </a>
              <a href="https://github.com/Jesusnm21" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub">
                <i className="fa-brands fa-github"></i>
              </a>
              <a href="https://wa.me/525521136635" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp">
                <i className="fa-brands fa-whatsapp"></i>
              </a>
              <a href="mailto:jesusnmartinez3@gmail.com" className="social-icon" aria-label="Email">
                <i className="fa-regular fa-envelope"></i>
              </a>
            </div>
          </div>

          {/* Columna 2: Navegación Completa */}
          <div className="md:col-span-3 anim-up delay-2">
            <h4 className="text-white font-bold mb-4 text-sm font-mono uppercase tracking-wider">
              Navegación
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-y-2.5 gap-x-4">
              <li><a href="#inicio" onClick={(e) => scrollToSection('inicio', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Inicio</a></li>
              <li><a href="#sobre-mi" onClick={(e) => scrollToSection('sobre-mi', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Sobre Mí</a></li>
              <li><a href="#habilidades" onClick={(e) => scrollToSection('habilidades', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Habilidades</a></li>
              <li><a href="#experiencia" onClick={(e) => scrollToSection('experiencia', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Experiencia</a></li>
              <li><a href="#proyectos" onClick={(e) => scrollToSection('proyectos', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Proyectos</a></li>
              <li><a href="#educacion" onClick={(e) => scrollToSection('educacion', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Educación</a></li>
              <li><a href="#contacto" onClick={(e) => scrollToSection('contacto', e)} className="text-[#94a3b8] hover:text-[#38bdf8] text-sm transition-colors">Contacto</a></li>
            </ul>
          </div>

          {/* Columna 3: Contacto Directo & CV */}
          <div className="md:col-span-4 anim-right delay-3">
            <h4 className="text-white font-bold mb-4 text-sm font-mono uppercase tracking-wider">
              Contacto Directo
            </h4>
            <ul className="space-y-3 mb-5">
              <li>
                <a
                  href="mailto:jesusnmartinez3@gmail.com"
                  className="text-[#94a3b8] hover:text-[#38bdf8] text-sm flex items-center gap-2.5 transition-colors"
                >
                  <i className="fa-regular fa-envelope text-[#38bdf8] w-4"></i>
                  <span>jesusnmartinez3@gmail.com</span>
                </a>
              </li>
              <li>
                <a
                  href="https://wa.me/525521136635"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[#94a3b8] hover:text-[#38bdf8] text-sm flex items-center gap-2.5 transition-colors"
                >
                  <i className="fa-brands fa-whatsapp text-[#38bdf8] w-4"></i>
                  <span>+52 55 21 13 66 35</span>
                </a>
              </li>
              <li className="text-[#94a3b8] text-sm flex items-center gap-2.5">
                <i className="fa-solid fa-location-dot text-[#38bdf8] w-4"></i>
                <span>Jilotepec, EdoMéx · Remoto / Presencial</span>
              </li>
            </ul>

            <a
              href="https://drive.google.com/uc?export=download&id=1qMOtyIlAlEyc0RoeFxqOg06ekI-gl2w8"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-xs font-mono font-semibold text-[#38bdf8] bg-[#0d1930]/85 border border-[#38bdf8]/30 hover:border-[#38bdf8]/70 hover:bg-[#38bdf8]/15 px-4 py-2 rounded-xl transition-all"
            >
              <i className="fa-solid fa-download"></i>
              <span>Descargar CV (PDF)</span>
            </a>
          </div>
        </div>

        {/* Barra Inferior */}
        <div className="border-t border-[#38bdf8]/15 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-[#94a3b8] text-xs text-center md:text-left">
            &copy; {new Date().getFullYear()} Jesús Navarrete Martínez. Todos los derechos reservados.
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="w-10 h-10 bg-[#0d1930]/80 border border-[#38bdf8]/25 rounded-full flex items-center justify-center text-[#94a3b8] hover:text-[#38bdf8] hover:border-[#38bdf8]/60 hover:shadow-[0_0_15px_rgba(56,189,248,0.25)] transition-all group cursor-pointer"
            aria-label="Volver arriba"
          >
            <i className="fa-solid fa-arrow-up group-hover:-translate-y-1 transition-transform"></i>
          </button>
        </div>
      </div>
    </footer>
  );
};
