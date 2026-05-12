export const Experience = () => {
  // Arreglo con tus datos reales de experiencia
  const experiences = [
    {
      id: 1,
      company: "Proyectos Escolares",
      role: "Founder & Full Stack Developer",
      date: "Feb 2026 - Presente",
      description: "Liderazgo técnico y dirección en agencia de servicios tecnológicos. Diseño e implementación de arquitecturas escalables y prácticas DevOps para diversos proyectos.",
      bullets: [
        "App móvil ecológica con gamificaciones (Axoscan)",
        "App movil agenda inteligente (WiseAgend)",
        "Diseño de arquitectura de microservicios usando Docker, Nginx y replicación en bases de datos MongoDB.",
        "E-comerce a la medida"
      ]
    },
    {
      id: 2,
      company: "IASCITEC ",
      role: "Desarrollador de Aplicaciones Web ",
      date: "Mar 2025 - Dic 2025",
      description: "Colaboración en el desarrollo y mantenimiento de sistemas internos de la institución.",
      bullets: [
        "Desarrollo de aplicaciones web a medida para clientes internos y externos.",
        "Implementación de APIs para la integración de servicios.",
        "Uso de tecnologías como PHP, Python, React y herramientas de virtualización.",
        "Colaboración en proyectos bajo metodologías ágiles"
      ]
    }
  ];

  return (
    <section id="experiencia" className="max-w-7xl mx-auto px-10 py-24 relative z-10">
      
      {/* Título de la sección */}
      <div className="text-center mb-16 anim-up">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Experiencia Profesional</h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
      </div>

      <div className="relative max-w-5xl mx-auto">
        {/* Línea Central (Visible solo en Desktop) */}
        <div className="hidden md:block absolute left-1/2 -translate-x-1/2 w-[2px] h-full bg-white/5"></div>

        <div className="space-y-12">
          {experiences.map((exp, index) => {
            // Alternamos a izquierda o derecha basándonos en si el índice es par o impar
            const isLeft = index % 2 === 0;

            return (
              <div key={exp.id} className={`relative flex flex-col md:flex-row items-center anim-up delay-${(index % 5) + 1}`}>
                
                {/* Punto en la línea de tiempo (Solo Desktop) */}
                <div className="hidden md:flex absolute left-1/2 -translate-x-1/2 w-3 h-3 rounded-full bg-cyan-500 shadow-[0_0_15px_rgba(0,242,255,0.8)] border-[6px] border-[#0b0d14] z-20 box-content"></div>

                {/* Contenedor de la Tarjeta alineado a izquierda o derecha */}
                <div className={`w-full md:w-[45%] ${isLeft ? 'md:mr-auto' : 'md:ml-auto'}`}>
                  
                  {/* Tarjeta Glassmorphism */}
                  <div className="feature-card p-8 rounded-2xl relative hover:border-cyan-500/40 group">
                    
                    {/* Cabecera: Título y Empresa */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-4 gap-2 border-b border-white/5 pb-4">
                      <h3 className="text-xl font-bold text-white order-2 sm:order-1">{exp.role}</h3>
                      <div className="flex items-center gap-2 text-gray-400 text-sm order-1 sm:order-2 bg-[#0b0d14] px-4 py-1.5 rounded-full border border-white/5 w-fit">
                        <i className="fa-solid fa-building text-cyan-500/70"></i>
                        <span>{exp.company}</span>
                      </div>
                    </div>

                    {/* Fecha */}
                    <div className="flex items-center gap-2 mb-4 text-cyan-400 text-sm font-medium">
                      <i className="fa-regular fa-calendar"></i>
                      <span>{exp.date}</span>
                    </div>

                    {/* Descripción principal */}
                    <p className="text-gray-400 text-sm leading-relaxed mb-6">
                      {exp.description}
                    </p>

                    {/* Lista de viñetas (Bullets) */}
                    <ul className="text-sm text-gray-400 space-y-3">
                      {exp.bullets.map((bullet, i) => (
                        <li key={i} className="flex items-start gap-3 transition-colors hover:text-gray-300">
                          <i className="fa-solid fa-caret-right text-cyan-500 mt-1"></i>
                          <span className="flex-1 leading-relaxed">{bullet}</span>
                        </li>
                      ))}
                    </ul>

                    {/* Línea conectora horizontal (Solo Desktop) */}
                    <div className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-white/5 group-hover:bg-cyan-500/30 transition-colors ${isLeft ? '-right-8' : '-left-8'}`}></div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};