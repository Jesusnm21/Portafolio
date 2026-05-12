import { FeatureCard } from './ui/FeatureCard';

export const About = () => {
  return (
    <section id="sobre-mi" className="max-w-7xl mx-auto px-10 py-24 relative z-10">
      <div className="text-center mb-16 anim-up">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Sobre Mí</h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        <div className="lg:col-span-5 bg-[#161b22] border border-white/5 p-8 md:p-10 rounded-2xl shadow-xl anim-up delay-1">
          <h3 className="text-2xl font-bold text-white mb-6 leading-snug">
            Próximo Ingeniero en <br /> <span className="text-cyan-400">Sistemas Computacionales</span>
          </h3>
          <p className="text-gray-400 leading-relaxed mb-6">
            Estudiante de Ingeniería en Sistemas con experiencia práctica en el desarrollo web, aplicaciones móviles multiplataforma, análisis e interpretación de datos con Python. Domino la creación y consumo de APIs, la administración de servidores Windows Server asi como la gestión de entornos en la nube con AWS.
          </p>
          <p className="text-gray-400 leading-relaxed mb-6">
            Tengo conocimientos en virtualización y contenedores mediante Docker, Proxmox y Apache Guacamole, así como en bases de datos relacionales y no relacionales. Manejo PHP, fundamentos de React y redes de computadoras, lo que me permite abordar proyectos de manera integral.
          </p>
          <p className="text-gray-400 leading-relaxed">
            Me caracterizo por mi capacidad para trabajar en equipo, asumir roles de liderazgo y adaptarme a metodologías ágiles. 
          </p>
        </div>

        <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6 anim-up delay-2">
          <FeatureCard 
            iconClass="fa-code" 
            title="Desarrollo Full Stack" 
            description="Construcción de aplicaciones web y móviles. Desarrollo soluciones integrales utilizando React y Flutter para el frontend, respaldadas por backends sólidos en Python (Flask) y PHP."
          />
          <FeatureCard 
            iconClass="fa-server" 
            title="DevOps y Sistemas" 
            description="Administración y despliegue de infraestructuras escalables de alta disponibilidad.Optimizando el rendimiento de bases de datos relacionales y NoSQL." 
          />
          <FeatureCard 
            iconClass="fa-microchip" 
            title="Inteligencia Artificial" 
            description="Integración estratégica de modelos generativos y predictivos en proyectos de software. Implementación de sistemas de automatización y análisis de texto mediante clústeres distribuidos  com modelos de IA. Experiencia en el entrenamiento de modelos de Machine Learning." 
          />
          <FeatureCard 
            iconClass="fa-shield-halved" 
            title="Ciberseguridad" 
            description="Enfoque proactivo y riguroso en la protección de datos y sistemas en la nube. Experiencia en el análisis de tráfico de red, implementación de scripts de monitoreo,auditoría técnica de vulnerabilidades web,Asi como principios de Haking Ético." 
          />
        </div>
      </div>
    </section>
  );
};