import { SectionHeader, CurvedHighlight } from './ui/SectionHeader';

const educationData = [
  {
    id: 1,
    degree: 'Ingeniería en Sistemas Computacionales',
    institution: 'Tecnológico de Estudios Superiores de Jilotepec',
    period: '2022 - 2026',
    status: 'Residencia profesional concluida',
    description:
      'Formación integral en arquitectura de software, sistemas distribuidos, bases de datos SQL/NoSQL, integración de inteligencia artificial y gestión de redes. Proceso de titulación pendiente de iniciar.',
    areas: [
      'Arquitectura de Software',
      'Sistemas Distribuidos',
      'Bases de Datos SQL/NoSQL',
      'IA Aplicada',
      'Redes & DevOps',
    ],
    highlight:
      'Residencia profesional concluida en Dev Binary X · Experiencia liderando equipos ágiles (2 a 6 integrantes)',
  },
];

const certifications = [
  {
    id: 1,
    title: 'Docker desde cero',
    platform: 'EDteam',
    year: '2025',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    accent: 'border-[#38bdf8]/25 text-[#38bdf8]',
  },
  {
    id: 2,
    title: 'JavaScript Developer',
    platform: 'EDteam',
    year: '2025',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    accent: 'border-amber-400/25 text-amber-300',
  },
  {
    id: 3,
    title: 'Flutter de cero a experto',
    platform: 'Udemy',
    year: '2025',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
    accent: 'border-[#00c6ff]/25 text-[#38bdf8]',
  },
  {
    id: 4,
    title: 'Construcción de sistemas con microservicios',
    platform: 'Práctica Aplicada',
    year: '2026',
    faIcon: 'fa-cubes',
    accent: 'border-[#2dd4bf]/25 text-[#2dd4bf]',
  },
  {
    id: 5,
    title: 'Integración de IA en software moderno',
    platform: 'Proyecto Profesional',
    year: '2026',
    icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/gemini-color.png',
    accent: 'border-[#a855f7]/25 text-[#c084fc]',
  },
  {
    id: 6,
    title: 'Desarrollo Web (React & UI/UX)',
    platform: 'Proyectos Aplicados',
    year: '2025-2026',
    icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    accent: 'border-[#60a5fa]/25 text-[#60a5fa]',
  },
];

const certAnims = ['anim-tl', 'anim-up', 'anim-tr', 'anim-bl', 'anim-down', 'anim-br'];

export const Education = () => {
  return (
    <section id="educacion" className="section-elevated-1 w-full py-24 relative z-10 overflow-hidden">
      <div className="pointer-events-none absolute top-16 right-1/4 w-96 h-96 bg-[#38bdf8]/8 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeader
          eyebrow="Formación"
          title={<>Educación y <CurvedHighlight>Certificaciones</CurvedHighlight></>}
          subtitle="Base académica sólida en ingeniería y formación continua en tecnologías modernas de desarrollo, nube e IA."
        />

        {/* Tarjeta principal de Educación */}
        <div className="mb-16">
          {educationData.map((edu) => (
            <div
              key={edu.id}
              className="glass-card p-7 sm:p-10 relative overflow-hidden group anim-zoom delay-1"
            >
              <div className="pointer-events-none absolute -top-20 -right-20 w-64 h-64 rounded-full bg-[#38bdf8]/10 blur-3xl group-hover:bg-[#38bdf8]/18 transition-colors duration-500" />

              <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 mb-6 border-b border-[#38bdf8]/15">
                <div className="flex items-start gap-5">
                  <div className="w-16 h-16 rounded-2xl bg-[#38bdf8]/12 border border-[#38bdf8]/35 flex items-center justify-center text-[#38bdf8] text-2xl shrink-0 shadow-[0_0_24px_rgba(56,189,248,0.25)] group-hover:scale-105 transition-transform">
                    <i className="fa-solid fa-graduation-cap"></i>
                  </div>
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-[11px] font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-3 py-0.5 rounded-full mb-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                      {edu.status}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                      {edu.degree}
                    </h3>
                    <p className="text-[#38bdf8] text-sm sm:text-base font-semibold mt-1">
                      {edu.institution}
                    </p>
                  </div>
                </div>

                <div className="font-mono text-xs sm:text-sm font-semibold text-[#cbd5e1] bg-[#030a18]/80 border border-[#38bdf8]/25 px-4 py-2 rounded-full w-fit shrink-0">
                  <i className="fa-regular fa-calendar text-[#38bdf8] mr-2"></i>
                  {edu.period}
                </div>
              </div>

              <p className="text-[#94a3b8] text-sm sm:text-base leading-relaxed mb-6">
                {edu.description}
              </p>

              {/* Áreas clave */}
              <div className="flex flex-wrap gap-2 mb-6">
                {edu.areas.map((area) => (
                  <span
                    key={area}
                    className="font-mono text-xs text-[#cbd5e1] bg-[#030a18]/75 border border-[#38bdf8]/20 px-3 py-1 rounded-lg"
                  >
                    {area}
                  </span>
                ))}
              </div>

              {/* Logro destacado */}
              <div className="bg-gradient-to-r from-[#38bdf8]/12 to-[#2563eb]/10 border border-[#38bdf8]/30 text-[#cbd5e1] text-sm px-5 py-3.5 rounded-xl flex items-center gap-3">
                <i className="fa-solid fa-award text-lg text-[#38bdf8] shrink-0"></i>
                <span className="font-medium">{edu.highlight}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Título Secundario */}
        <div className="text-center mb-10 anim-up delay-1">
          <div className="lp-eyebrow">Aprendizaje Continuo</div>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-white">
            Prácticas y Certificaciones
          </h3>
        </div>

        {/* Grid Inferior: Certificaciones */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certifications.map((cert, index) => (
            <div
              key={cert.id}
              className={`glass-card p-6 flex items-start gap-4 group ${certAnims[index % certAnims.length]} delay-${(index % 4) + 1}`}
            >
              <div className="w-12 h-12 bg-[#030a18]/85 rounded-xl flex items-center justify-center border border-[#38bdf8]/25 shrink-0 group-hover:scale-110 group-hover:border-[#38bdf8]/60 group-hover:shadow-[0_0_18px_rgba(56,189,248,0.28)] transition-all duration-300">
                {cert.icon ? (
                  <img src={cert.icon} alt={cert.title} className="w-6 h-6 object-contain" />
                ) : (
                  <i className={`fa-solid ${cert.faIcon} text-[#2dd4bf] text-lg`}></i>
                )}
              </div>

              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2 mb-1.5">
                  <span className={`font-mono text-[10px] font-semibold px-2 py-0.5 rounded-full border bg-[#030a18]/70 ${cert.accent}`}>
                    {cert.platform}
                  </span>
                  <span className="font-mono text-[11px] text-[#94a3b8]">
                    {cert.year}
                  </span>
                </div>
                <h4 className="text-white font-bold text-sm sm:text-[15px] leading-snug group-hover:text-[#38bdf8] transition-colors">
                  {cert.title}
                </h4>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
