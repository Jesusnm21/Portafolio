import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom'; // <-- IMPORTANTE: Añadimos createPortal

// Subcomponente para manejar el estado del carrusel individualmente
const ProjectCard = ({ project, index, openModal }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const nextImage = (e) => {
    if (e) e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = (e) => {
    if (e) e.stopPropagation();
    setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  // Autoplay del carrusel
  useEffect(() => {
    if (!project.images || project.images.length <= 1) return;
    
    // Cambia la imagen automáticamente cada 4 segundos
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
    }, 4000);

    // Limpiamos el intervalo si el componente se desmonta o el usuario interactúa
    return () => clearInterval(interval);
  }, [project.images, currentImageIndex]);

  return (
    <div className={`feature-card bg-[#161b22] border border-white/5 rounded-2xl overflow-hidden flex flex-col anim-up delay-${(index % 5) + 1}`}>
      
      {/* Cabecera de la Tarjeta (Carrusel + Overlay del Título) */}
      <div 
        className="h-56 relative overflow-hidden group cursor-pointer" 
        onClick={() => openModal(project.images, currentImageIndex)}
      >
        
        {/* Imágenes del Carrusel con animación fluida (Crossfade) */}
        {project.images && project.images.length > 0 ? (
          <div className={`w-full h-full bg-gradient-to-br ${project.gradient} relative flex items-center justify-center overflow-hidden`}>
            {project.images.map((img, imgIdx) => (
              <img 
                key={imgIdx}
                src={img} 
                alt={`${project.title} screenshot ${imgIdx + 1}`} 
                className={`absolute w-full h-full object-contain p-4 pb-12 transition-all duration-700 ease-in-out group-hover:scale-105 drop-shadow-xl ${
                  imgIdx === currentImageIndex ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-95'
                }`}
              />
            ))}
          </div>
        ) : (
          // Fallback al gradiente si no hay imágenes
          <div className={`w-full h-full bg-gradient-to-br ${project.gradient}`}></div>
        )}

        {/* Controles del Carrusel (Solo visibles en hover) */}
        {project.images && project.images.length > 1 && (
          <>
            <button 
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-cyan-500 text-white w-8 h-8 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 backdrop-blur-sm"
            >
              <i className="fa-solid fa-chevron-left text-sm"></i>
            </button>
            <button 
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-black/40 hover:bg-cyan-500 text-white w-8 h-8 flex items-center justify-center rounded-full opacity-0 group-hover:opacity-100 transition-all duration-300 z-20 backdrop-blur-sm"
            >
              <i className="fa-solid fa-chevron-right text-sm"></i>
            </button>
            
            {/* Indicadores (Puntitos) */}
            <div className="absolute top-3 right-3 flex gap-1.5 z-20">
              {project.images.map((_, imgIdx) => (
                <div 
                  key={imgIdx} 
                  className={`w-1.5 h-1.5 rounded-full transition-all duration-500 shadow-md ${imgIdx === currentImageIndex ? 'bg-cyan-400 w-4' : 'bg-white/50'}`}
                ></div>
              ))}
            </div>
          </>
        )}

        {/* Degradado inferior y Título (Overlay) */}
        <div className="absolute bottom-0 left-0 w-full p-5 bg-gradient-to-t from-[#161b22] via-[#161b22]/90 to-transparent z-10 pointer-events-none">
          <h3 className="text-2xl font-bold text-white drop-shadow-lg transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300">
            {project.title}
          </h3>
        </div>
      </div>

      {/* Contenido de la Tarjeta */}
      <div className="p-6 flex flex-col flex-grow bg-[#161b22] relative z-20">
        <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
          {project.description}
        </p>

        {/* Etiquetas de Tecnologías */}
        <div className="flex flex-wrap gap-2 mb-6">
          {project.tags.map((tag, i) => (
            <span 
              key={i} 
              className="bg-white/5 border border-white/10 text-cyan-400 text-xs px-3 py-1 rounded-full font-medium"
            >
              {tag}
            </span>
          ))}
        </div>

        
      </div>
    </div>
  );
};

export const Projects = () => {
  // Estado para controlar la ventana Pop-up (Modal)
  const [modal, setModal] = useState({ isOpen: false, images: [], currentIndex: 0 });

  const openModal = (images, index) => {
    if (images && images.length > 0) {
      setModal({ isOpen: true, images, currentIndex: index });
      // Evita que el usuario haga scroll en la página de fondo
      document.body.style.overflow = 'hidden'; 
    }
  };

  const closeModal = () => {
    setModal({ ...modal, isOpen: false });
    // Restaura el scroll
    document.body.style.overflow = 'auto';
  };

  const modalNextImage = (e) => {
    e.stopPropagation();
    setModal(prev => ({
      ...prev,
      currentIndex: prev.currentIndex === prev.images.length - 1 ? 0 : prev.currentIndex + 1
    }));
  };

  const modalPrevImage = (e) => {
    e.stopPropagation();
    setModal(prev => ({
      ...prev,
      currentIndex: prev.currentIndex === 0 ? prev.images.length - 1 : prev.currentIndex - 1
    }));
  };

  const projects = [
    {
      id: 1,
      title: "Axoscan",
      gradient: "from-cyan-900 to-blue-900",
      images: ["/projects/Axoscan/1.jpeg", "/projects/Axoscan/2.jpeg", "/projects/Axoscan/22.jpeg", "/projects/Axoscan/3.jpeg", "/projects/Axoscan/4.jpeg", "/projects/Axoscan/5.jpeg", "/projects/Axoscan/6.jpeg", "/projects/Axoscan/7.jpeg", "/projects/Axoscan/8.jpeg", "/projects/Axoscan/9.jpeg", "/projects/Axoscan/10.jpeg", "/projects/Axoscan/11.jpeg", "/projects/Axoscan/12.jpeg", "/projects/Axoscan/13.jpeg", "/projects/Axoscan/14.jpeg", "/projects/Axoscan/15.jpeg"],
      description: "App móvil creada para escanear productos y evaluar su impacto ecológico para proporcionar alternativas sustentables.Incluye un sistema gamificación, minijuegos asi como una mascota virtual.",
      tags: ["Flutter", "Python", "Firebase", "Gemini API", "Google API"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 2,
      title: "Wise Agent",
      gradient: "from-purple-900 to-indigo-900",
      images: ["/projects/Wise_Agend/1.jpeg", "/projects/Wise_Agend/2.jpeg", "/projects/Wise_Agend/3.jpeg", "/projects/Wise_Agend/4.jpeg", "/projects/Wise_Agend/5.jpeg", "/projects/Wise_Agend/6.jpeg", "/projects/Wise_Agend/7.jpeg", "/projects/Wise_Agend/8.jpeg", "/projects/Wise_Agend/9.jpeg", "/projects/Wise_Agend/10.jpeg", "/projects/Wise_Agend/11.jpeg", "/projects/Wise_Agend/12.jpeg", "/projects/Wise_Agend/13.jpeg", "/projects/Wise_Agend/14.jpeg", "/projects/Wise_Agend/15.jpeg", "/projects/Wise_Agend/16.jpeg", "/projects/Wise_Agend/17.jpeg", "/projects/Wise_Agend/18.jpeg", "/projects/Wise_Agend/19.jpeg"],
      description: "Ecosistema integral de productividad personal con cuatro ejes: gestión de hábitos, control de gastos, notas dinámicas y recordatorios inteligentes.",
      tags: ["Flutter", "Python", "Firebase", "Gemini API"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 3,
      title: "NovaDocs",
      gradient: "from-teal-900 to-emerald-900",
      images: ["/projects/Ollama/1.jpeg", "/projects/Ollama/2.jpeg", "/projects/Ollama/3.jpeg", "/projects/Ollama/4.jpeg"],
      description: "Sistema de gestión documental local que utiliza modelos de Ollama para resumir, clasificar y organizar archivos de forma privada y segura.",
      tags: ["Ollama (Phi-3)", "Celery Workers", "Redis", "Python", "Docker"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 4,
      title: "Vansus Hack Lab",
      gradient: "from-red-900 to-slate-900",
      images: ["/projects/vansus_hack/1.png", "/projects/vansus_hack/2.png", "/projects/vansus_hack/3.png", "/projects/vansus_hack/4.png"], 
      description: "Laboratorio de ciberseguridad con herramientas de sniffing de red, escaneo de puertos, keyloggers y generadores de contraseñas robustas.",
      tags: ["Python", "JavaScript", "HTML", "Tailwind"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 5,
      title: "Tienda en linea Refaccionaria",
      gradient: "from-orange-900 to-red-900",
      images: ["/projects/refaccionaria/1.png", "/projects/refaccionaria/2.png", "/projects/refaccionaria/3.png", "/projects/refaccionaria/4.png", "/projects/refaccionaria/5.png", "/projects/refaccionaria/6.png", "/projects/refaccionaria/7.png", "/projects/refaccionaria/8.png", "/projects/refaccionaria/9.png", "/projects/refaccionaria/10.png", "/projects/refaccionaria/11.png", "/projects/refaccionaria/12.png", "/projects/refaccionaria/13.png", "/projects/refaccionaria/14.png", "/projects/refaccionaria/15.png", "/projects/refaccionaria/16.png", "/projects/refaccionaria/17.png", "/projects/refaccionaria/18.png", "/projects/refaccionaria/19.png", "/projects/refaccionaria/20.png", "/projects/refaccionaria/21.png", "/projects/refaccionaria/22.png", "/projects/refaccionaria/23.png", "/projects/refaccionaria/24.png", "/projects/refaccionaria/25.png", "/projects/refaccionaria/26.png"],
      description: "Tienda en línea sincronizada en tiempo real con punto de venta físico. Gestión de pedidos, pagos digitales y panel administrativo avanzado.",
      tags: ["PHP", "JavaScript", "HTML", "CSS", "Tailwind", "Stripe", "Docker", "MySQL"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 6,
      title: "Technobyte",
      gradient: "from-blue-900 to-cyan-900",
      images: ["/projects/tec/1.jpg", "/projects/tec/2.jpg", "/projects/tec/3.jpg", "/projects/tec/4.jpg", "/projects/tec/5.jpg", "/projects/tec/6.jpg", "/projects/tec/7.jpg", "/projects/tec/8.jpg", "/projects/tec/9.jpg", "/projects/tec/10.jpg", "/projects/tec/11.jpg", "/projects/tec/12.jpg", "/projects/tec/13.jpg"],
      description: "Punto de venta especializado en control de inventarios, gestión de mermas y facturación digital enviada directamente vía WhatsApp.",
      tags: ["Docker", "JavaScript", "HTML", "CSS"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 7,
      title: "Smart Home",
      gradient: "from-emerald-900 to-teal-900",
      images: ["/projects/smart_home/1.jpeg", "/projects/smart_home/2.jpeg", "/projects/smart_home/3.jpeg"],
      description: "Sistema domótico con Arduino para control de clima, accesos y seguridad. Automatización de ventanas e integración sensores de lluvia y gas.",
      tags: ["React", "Tailwind", "C"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 8,
      title: "Play Music",
      gradient: "from-pink-900 to-rose-900",
      images: ["/projects/musica/1.jpeg", "/projects/musica/2.jpeg", "/projects/musica/3.jpeg"],
      description: "Reproductor musical dinámico que consume la API de iTunes. Búsqueda en tiempo real, gestión de favoritos y previsualización de pistas.",
      tags: ["Android Studio", "XML", "JavaScript", "CSS"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 9,
      title: "Eth-Transfer P2P",
      gradient: "from-slate-800 to-slate-900",
      images: ["/projects/compartir_archivos/2.jpg", "/projects/compartir_archivos/3.jpg", "/projects/compartir_archivos/4.jpg", "/projects/compartir_archivos/5.jpg",  "/projects/compartir_archivos/6.jpg"],
      description: "Herramienta de transferencia de archivos punto a punto mediante conexión física Ethernet, garantizando máxima velocidad y privacidad sin internet.",
      tags: ["JavaScript", "HTML", "CSS"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 10,
      title: "Biometric Access",
      gradient: "from-indigo-900 to-blue-800",
      images: ["/projects/checador_huella_digital/1.png"],
      description: "Sistema de control de asistencia mediante lectura de huella dactilar. Clasificación de áreas y registro de tiempos en base de datos local.",
      tags: ["Visual Studio", "XML", "CSS", "JavaScript"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 11,
      title: "Streaming",
      gradient: "from-violet-900 to-purple-900",
      images: ["/projects/streaming/1.png", "/projects/streaming/2.png", "/projects/streaming/3.png", "/projects/streaming/4.png", "/projects/streaming/5.png", "/projects/streaming/6.png", "/projects/streaming/7.png", "/projects/streaming/8.png", "/projects/streaming/9.png"],
      description: "Sistema de streaming basado en Raspberry Pi para la inserción de publicidad y cintillas personalizadas sobre señales de video en vivo.",
      tags: ["JavaScript", "HTML", "Python", "Tailwind"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 12,
      title: "NovaFilm",
      gradient: "from-gray-900 to-blue-900",
      images: ["/projects/Novafilm/1.jpeg", "/projects/Novafilm/2.jpeg", "/projects/Novafilm/3.jpeg", "/projects/Novafilm/4.jpeg"],
      description: "Plataforma de cine escalable basada en microservicios con replicación de datos en MongoDB y balanceo de carga con Nginx.",
      tags: ["Docker", "Python", "Nginx", "MySQL"],
      linkCode: "#",
      linkDemo: "#"
    },
    {
      id: 13,
      title: "Blue Tech Centinel",
      gradient: "from-blue-900 to-indigo-950",
      images: ["/projects/controlar_computadoras/1.png", "/projects/controlar_computadoras/2.png", "/projects/controlar_computadoras/3.png", "/projects/controlar_computadoras/4.png", "/projects/controlar_computadoras/5.png", "/projects/controlar_computadoras/6.png", "/projects/controlar_computadoras/7.png", "/projects/controlar_computadoras/8.png", "/projects/controlar_computadoras/9.png", "/projects/controlar_computadoras/10.png", "/projects/controlar_computadoras/11.png", "/projects/controlar_computadoras/12.png", "/projects/controlar_computadoras/13.png", "/projects/controlar_computadoras/14.png", "/projects/controlar_computadoras/15.png", "/projects/controlar_computadoras/16.png", "/projects/controlar_computadoras/17.png", "/projects/controlar_computadoras/18.png", "/projects/controlar_computadoras/19.png", "/projects/controlar_computadoras/20.png", "/projects/controlar_computadoras/21.png", "/projects/controlar_computadoras/22.png", "/projects/controlar_computadoras/23.png", "/projects/controlar_computadoras/24.png", "/projects/controlar_computadoras/25.png", "/projects/controlar_computadoras/26.png"],
      description: "Software de administración remota. Permite monitoreo en tiempo real, control de periféricos, transferencia de archivos, chat bidireccional y restricciones de red (web/ping) sobre múltiples clientes.",
      tags: ["Python", "JavaScript", "HTML", "Tailwind"],
      linkCode: "#",
      linkDemo: "#"
    }
  ];

  return (
    <section id="proyectos" className="max-w-7xl mx-auto px-10 py-24 relative z-10">
      
      {/* Título de la sección */}
      <div className="text-center mb-16 anim-up">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white">Proyectos Destacados</h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
      </div>

      {/* Grid de Proyectos */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <ProjectCard 
            key={project.id} 
            project={project} 
            index={index} 
            openModal={openModal}
          />
        ))}
      </div>

      {/* Modal / Lightbox Pop-up INYECTADO CON PORTAL */}
      {modal.isOpen && typeof document !== 'undefined' && createPortal(
        <div 
          className="fixed top-0 left-0 w-screen h-screen z-[99999] bg-[#0d1117]/95 backdrop-blur-sm flex items-center justify-center"
          onClick={closeModal}
        >
          {/* Botón de cerrar */}
          <button 
            className="absolute top-4 right-4 md:top-6 md:right-6 text-white/70 hover:text-white bg-white/10 hover:bg-white/20 rounded-full w-12 h-12 flex items-center justify-center transition-colors z-[100000] cursor-pointer"
            onClick={closeModal}
            aria-label="Cerrar modal"
          >
            <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Controles Modal (Flechas) */}
          {modal.images.length > 1 && (
            <>
              <button 
                onClick={modalPrevImage}
                className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-cyan-500 text-white w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-full transition-all duration-300 z-[100000] cursor-pointer"
                aria-label="Imagen anterior"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button 
                onClick={modalNextImage}
                className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-cyan-500 text-white w-10 h-10 md:w-14 md:h-14 flex items-center justify-center rounded-full transition-all duration-300 z-[100000] cursor-pointer"
                aria-label="Imagen siguiente"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 md:h-8 md:w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Contenedor de la Imagen Grande */}
          <div 
            className="relative w-full h-full flex items-center justify-center p-4 py-16 md:p-12"
            onClick={(e) => e.stopPropagation()}
          >
            <img 
              src={modal.images[modal.currentIndex]} 
              alt="Proyecto ampliado" 
              className="max-w-full max-h-full w-auto h-auto object-contain drop-shadow-2xl rounded-lg animate-fade-in select-none"
            />
            
            {/* Indicador de número en el modal */}
            <div className="absolute bottom-6 md:bottom-8 left-1/2 -translate-x-1/2 text-white/90 text-sm tracking-widest font-mono bg-black/70 px-4 py-2 rounded-full backdrop-blur-md z-[100000]">
              {modal.currentIndex + 1} / {modal.images.length}
            </div>
          </div>
        </div>,
        document.body // <-- El destino del portal
      )}
    </section>
  );
};