import { useState, useEffect } from 'react';
import { scrollToSection } from '../utils/scrollToSection';
import logoJn from '../assets/logo-jn.webp';

const NAV_LINKS = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'sobre-mi', label: 'Sobre mí' },
  { id: 'habilidades', label: 'Habilidades' },
  { id: 'experiencia', label: 'Experiencia' },
  { id: 'proyectos', label: 'Proyectos' },
  { id: 'educacion', label: 'Educación' },
  { id: 'contacto', label: 'Contacto' },
];

export const Navbar = ({
  hideBrand = false,
  onNavigate,
  theme = 'dark',
  onToggleTheme,
  isProjectDetail = false,
}) => {
  const [activeSection, setActiveSection] = useState('inicio');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (isProjectDetail) return;

    const handleScroll = () => {
      const sections = NAV_LINKS.map((l) => l.id);
      let currentSection = 'inicio';

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = section;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll();

    return () => window.removeEventListener('scroll', handleScroll);
  }, [isProjectDetail]);

  const currentActive = isProjectDetail ? 'proyectos' : activeSection;

  const getLinkClasses = (section) => {
    return `nav-link transition-colors duration-300 ${
      currentActive === section
        ? 'text-[#38bdf8] active-link'
        : 'text-[#94a3b8] hover:text-white'
    }`;
  };

  const handleLinkClick = (e, sectionId) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (isProjectDetail) {
      onNavigate?.(sectionId);
      return;
    }
    onNavigate?.();
    scrollToSection(sectionId);
  };

  return (
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#020917]/85 border-b border-[#38bdf8]/15 anim-down is-visible">
      <div className="flex justify-between items-center px-5 sm:px-10 py-4 sm:py-5 max-w-7xl mx-auto">
        {/* Logo / Título */}
        <div
          id="navbar-brand-logo"
          className={`flex items-center gap-3 cursor-pointer select-none transition-opacity duration-150 ${
            hideBrand ? 'opacity-0' : 'opacity-100'
          }`}
          onClick={() => {
            setMobileMenuOpen(false);
            if (isProjectDetail) {
              onNavigate?.('inicio');
            } else {
              onNavigate?.();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }
          }}
        >
          <img
            src={logoJn}
            alt="Logo JN"
            decoding="async"
            className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 drop-shadow-[0_0_12px_rgba(56,189,248,0.3)]"
          />
          <div className="leading-tight">
            <div className="font-['Outfit',sans-serif] text-sm sm:text-base font-extrabold tracking-wide text-white uppercase">
              Jesús Navarrete
            </div>
            <div className="text-[11px] sm:text-xs font-medium text-[#38bdf8]">
              Desarrollador Full Stack
            </div>
          </div>
        </div>

        {/* Enlaces Desktop + Controles */}
        <div className="flex items-center gap-3 sm:gap-6">
          <ul className="hidden lg:flex space-x-8 text-[13px] font-medium text-[#94a3b8]">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={getLinkClasses(item.id)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Botón Tema Claro / Oscuro */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Cambiar a tema claro' : 'Cambiar a tema oscuro'}
            title={theme === 'dark' ? 'Tema claro' : 'Tema oscuro'}
            className="group relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-[#0d1930]/90 border border-[#38bdf8]/30 hover:border-[#38bdf8]/75 flex items-center justify-center hover:scale-105 hover:shadow-[0_0_20px_rgba(56,189,248,0.35)] transition-all duration-300 cursor-pointer shrink-0 overflow-hidden"
          >
            {theme === 'dark' ? (
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 sm:w-5 sm:h-5 text-amber-300 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="4" fill="currentColor" fillOpacity="0.22" />
                <path d="M12 2v2.5" />
                <path d="M12 19.5V22" />
                <path d="M4.93 4.93l1.77 1.77" />
                <path d="M17.3 17.3l1.77 1.77" />
                <path d="M2 12h2.5" />
                <path d="M19.5 12H22" />
                <path d="M4.93 19.07l1.77-1.77" />
                <path d="M17.3 6.7l1.77-1.77" />
              </svg>
            ) : (
              <svg
                viewBox="0 0 24 24"
                className="w-4 h-4 sm:w-5 sm:h-5 text-[#38bdf8] transition-transform duration-500 group-hover:-rotate-12 group-hover:scale-110"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path
                  d="M20.5 14.5A8.5 8.5 0 0 1 9.5 3.5a8.5 8.5 0 1 0 11 11z"
                  fill="currentColor"
                  fillOpacity="0.2"
                />
                <path d="M17 4v2" strokeWidth="1.7" />
                <path d="M16 5h2" strokeWidth="1.7" />
                <circle cx="20" cy="8.5" r="0.8" fill="currentColor" stroke="none" />
              </svg>
            )}
          </button>

          {/* Botón Menú Hamburguesa Móvil */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Cerrar menú' : 'Abrir menú'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden w-9 h-9 rounded-xl bg-[#0d1930]/90 border border-[#38bdf8]/30 flex items-center justify-center text-[#38bdf8] cursor-pointer transition-colors hover:border-[#38bdf8]/70"
          >
            <i className={`fa-solid ${mobileMenuOpen ? 'fa-xmark' : 'fa-bars'} text-base`}></i>
          </button>
        </div>
      </div>

      {/* Menú Desplegable Móvil */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-[#030a18]/95 backdrop-blur-xl border-t border-[#38bdf8]/20 px-6 py-4">
          <ul className="flex flex-col space-y-1">
            {NAV_LINKS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                  className={`block py-2.5 px-3 rounded-xl text-sm font-medium transition-colors ${
                    currentActive === item.id
                      ? 'text-[#38bdf8] bg-[#38bdf8]/10'
                      : 'text-[#cbd5e1] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};
