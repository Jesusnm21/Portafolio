export const Education = () => {
  // Datos de tus estudios principales
  const educationData = [
    {
      id: 1,
      degree: "Ingeniería en Sistemas Computacionales",
      institution: "Tecnológico de Estudios Superiores de Jilotepec",
      period: "2022 - Presente (8vo Semestre)",
      description: "Formación integral en diseño de arquitecturas de software, sistemas distribuidos, bases de datos, integración de inteligencia artificial y gestión de redes.",
      highlight: "Desarrollo de software a la medida aplicado en entornos reales",
      icon: "fa-graduation-cap"
    },
    
  ];

  // Datos de tus cursos y certificaciones
  const certifications = [
    {
      id: 1,
      title: "Docker desde cero",
      platform: " EDteam",
      year: "2025"
    },
    {
      id: 2,
      title: "Javascript Developer",
      platform: "EDteam",
      year: "2025"
    },
    {
      id: 3,
      title: "Flutter de cero a experto",
      platform: "Udemy",
      year: "2025"
    },
    {
      id: 4,
      title: "Construcción de sistemas con microservicios",
      platform: "Practica",
      year: "2026"
    },
    {
      id: 5,
      title: "Integracion de AI en sotware moderno",
      platform: "Proyecto Profesional",
      year: "2026"
    },
    {
      id: 6,
      title: "Desarrollo Web (React & UI)",
      platform: "Proyectos Aplicados",
      year: "2025-2026"
    }
  ];

  return (
    <section id="educacion" className="max-w-7xl mx-auto px-10 py-24 relative z-10">
      
      {/* Título de la sección */}
      <div className="text-center mb-16 anim-up">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Educación y Certificaciones</h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-6 rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
      </div>

      {/* Grid Superior: Educación Principal */}
      <div className="grid grid-cols-1 lg:grid-cols-1 gap-8 mb-20">
        {educationData.map((edu, index) => (
          <div key={edu.id} className={`feature-card p-8 rounded-2xl flex flex-col h-full anim-up delay-${index + 1}`}>
            
            {/* Cabecera de la tarjeta */}
            <div className="flex items-start gap-5 mb-5 border-b border-white/5 pb-5">
              <div className="w-14 h-14 bg-white/5 rounded-xl flex items-center justify-center text-cyan-400 text-2xl border border-white/10 shrink-0 shadow-inner">
                <i className={`fa-solid ${edu.icon}`}></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-white leading-snug">{edu.degree}</h3>
                <p className="text-cyan-400 text-sm font-medium mt-1">{edu.institution}</p>
                <p className="text-gray-500 text-xs mt-1 font-mono">{edu.period}</p>
              </div>
            </div>

            {/* Descripción */}
            <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-grow">
              {edu.description}
            </p>

            {/* Badge destacado (Equivalente al de Tesis/Honores en tu imagen) */}
            <div className="bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 text-sm px-4 py-3 rounded-xl flex items-center gap-3">
              <i className="fa-solid fa-award text-lg"></i>
              <span className="font-medium">{edu.highlight}</span>
            </div>
            
          </div>
        ))}
      </div>

      {/* Título Secundario */}
      <div className="text-center mb-10 anim-up delay-3">
        <h3 className="text-2xl font-bold text-white">Practicas y Certificaciones</h3>
      </div>

      {/* Grid Inferior: Certificaciones (6 elementos) */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {certifications.map((cert, index) => (
          <div 
            key={cert.id} 
            className={`feature-card p-5 rounded-xl flex items-center gap-4 anim-up delay-${(index % 5) + 1} hover:border-cyan-500/40 cursor-default`}
          >
            <div className="w-12 h-12 bg-[#0b0d14] rounded-full flex items-center justify-center text-cyan-400 border border-white/5 shrink-0 group-hover:scale-110 transition-transform">
              <i className="fa-solid fa-certificate"></i>
            </div>
            <div>
              <h4 className="text-white font-bold text-sm leading-tight mb-1">{cert.title}</h4>
              <p className="text-gray-400 text-xs">{cert.platform}</p>
              <p className="text-cyan-500/70 text-[10px] font-mono mt-1">{cert.year}</p>
            </div>
          </div>
        ))}
      </div>

    </section>
  );
};