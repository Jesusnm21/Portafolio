import { useState, useEffect } from 'react';

export const Navbar = () => {
  const [activeSection, setActiveSection] = useState('inicio');

  useEffect(() => {
    const handleScroll = () => {
      // IDs de todas tus secciones
      const sections = ['inicio', 'sobre-mi', 'habilidades', 'experiencia', 'proyectos', 'educacion', 'contacto'];
      let currentSection = 'inicio';

      sections.forEach((section) => {
        const element = document.getElementById(section);
        if (element) {
          // Detectamos si la sección ya está visible en la pantalla
          const rect = element.getBoundingClientRect();
          if (rect.top <= 150 && rect.bottom >= 150) {
            currentSection = section;
          }
        }
      });

      setActiveSection(currentSection);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Ejecutar una vez al cargar

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Función para asignar las clases dependiendo de si está activa o no
  const getLinkClasses = (section) => {
    return `nav-link transition-colors duration-300 ${
      activeSection === section 
        ? 'text-cyan-400 active-link' 
        : 'text-gray-400 hover:text-white'
    }`;
  };

  return (
    // Contenedor Exterior: Fijo al top, 100% de ancho, efecto Glassmorphism y z-index alto
    <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-md bg-[#0b0d14]/80 border-b border-white/5 anim-down is-visible">
      
      <div className="flex justify-between items-center px-10 py-6 max-w-7xl mx-auto">
        
        {/* Logo / Título */}
        <div 
          className="text-2xl font-bold tracking-tight text-white cursor-pointer" 
          onClick={() => window.scrollTo(0,0)}
        >
          Portafolio
        </div>
        
        {/* Enlaces */}
        <ul className="hidden lg:flex space-x-8 text-[13px] font-medium text-gray-400">
          <li><a href="#inicio" className={getLinkClasses('inicio')}>Inicio</a></li>
          <li><a href="#sobre-mi" className={getLinkClasses('sobre-mi')}>Sobre mí</a></li>
          <li><a href="#habilidades" className={getLinkClasses('habilidades')}>Habilidades</a></li>
          <li><a href="#experiencia" className={getLinkClasses('experiencia')}>Experiencia</a></li>
          <li><a href="#proyectos" className={getLinkClasses('proyectos')}>Proyectos</a></li>
          <li><a href="#educacion" className={getLinkClasses('educacion')}>Educación</a></li>
          <li><a href="#contacto" className={getLinkClasses('contacto')}>Contacto</a></li>
        </ul>
        
      </div>
    </nav>
  );
};