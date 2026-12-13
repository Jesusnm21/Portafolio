import { SectionHeader, CurvedHighlight } from './ui/SectionHeader';
import { ExperienceYearArchive } from './ui/ExperienceYearArchive';

const experiences = [
  {
    id: 1,
    year: '2026',
    code: 'EXP // 01',
    company: 'Dev Binary X',
    role: 'Desarrollador de Software Full Stack',
    modality: 'Residencia profesional',
    date: 'Ago 2026 - Dic 2026',
    highlightBadge: 'Liderazgo técnico · Equipo de 2 integrantes',
    previews: [
      '/projects/Ollama/1.jpeg',
      '/projects/Axoscan/1.jpeg',
      '/projects/Wise_Agend/1.jpeg',
    ],
    techIcons: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', glow: 'rgba(56, 189, 248, 0.35)' },
      { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg', glow: 'rgba(20, 184, 166, 0.35)' },
      { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg', glow: 'rgba(0, 198, 255, 0.35)' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', glow: 'rgba(56, 189, 248, 0.4)' },
      { name: 'Gemini API', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/gemini-color.png', glow: 'rgba(168, 85, 247, 0.35)' },
      { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg', glow: 'rgba(249, 115, 22, 0.3)' },
    ],
    accent: {
      badge: 'text-[#38bdf8] bg-[#38bdf8]/10 border-[#38bdf8]/25',
      node: 'bg-[#38bdf8] shadow-[0_0_18px_rgba(56,189,248,0.9)]',
      halo: 'bg-[#38bdf8]/40',
      glow: 'group-hover:bg-[#38bdf8]/12',
    },
    description:
      'Desarrollo integral de aplicaciones empresariales web, multiplataforma y de escritorio con integración de inteligencia artificial, pruebas funcionales y liberación a producción.',
    bullets: [
      'Desarrollé una aplicación de escritorio con integración de inteligencia artificial y participé activamente en su liberación.',
      'Colaboré en el desarrollo de aplicaciones web y multiplataforma incorporando funcionalidades basadas en IA.',
      'Construí e integré APIs REST y servicios backend para conectar aplicaciones y servicios externos.',
      'Diseñé interfaces de usuario y participé en pruebas funcionales y documentación técnica.',
      'Lideré un equipo de 2 integrantes, delegando tareas, revisando avances y proponiendo mejoras mientras participaba en el desarrollo.',
    ],
    stack: [
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'APIs REST', faIcon: 'fa-plug' },
      { name: 'IA Aplicada', faIcon: 'fa-microchip' },
      { name: 'UI/UX & QA', faIcon: 'fa-vial-circle-check' },
    ],
  },
  {
    id: 2,
    year: '2025',
    code: 'EXP // 02',
    company: 'IASCITEC',
    role: 'Desarrollador de Aplicaciones Web',
    modality: 'Por proyecto',
    date: 'Abr 2025 - Mar 2026',
    highlightBadge: 'Metodologías Ágiles · Scrum & Kanban',
    previews: [
      '/projects/refaccionaria/1.png',
      '/projects/tec/1.jpg',
      '/projects/controlar_computadoras/1.png',
    ],
    techIcons: [
      { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg', glow: 'rgba(99, 102, 241, 0.35)' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg', glow: 'rgba(56, 189, 248, 0.35)' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg', glow: 'rgba(37, 99, 235, 0.4)' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg', glow: 'rgba(56, 189, 248, 0.4)' },
      { name: 'MySQL', icon: 'https://cdn.simpleicons.org/mysql/38BDF8', glow: 'rgba(56, 189, 248, 0.35)' },
      { name: 'AWS', icon: 'https://img.icons8.com/color/96/amazon-web-services.png', glow: 'rgba(251, 146, 60, 0.3)' },
    ],
    accent: {
      badge: 'text-[#60a5fa] bg-[#60a5fa]/12 border-[#60a5fa]/25',
      node: 'bg-[#60a5fa] shadow-[0_0_18px_rgba(96,165,250,0.9)]',
      halo: 'bg-[#60a5fa]/40',
      glow: 'group-hover:bg-[#60a5fa]/12',
    },
    description:
      'Desarrollo de aplicaciones web a medida, integración de APIs REST y configuración de entornos reproducibles de desarrollo y producción bajo metodologías ágiles.',
    bullets: [
      'Desarrollé aplicaciones web a medida e integré APIs REST para conectar servicios y herramientas externas.',
      'Configuré y desplegué entornos de desarrollo y producción con Docker, Proxmox y Apache Guacamole.',
      'Lideré actividades de desarrollo, coordinando tareas y revisando entregables bajo metodologías ágiles Scrum y Kanban.',
    ],
    stack: [
      { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Proxmox', faIcon: 'fa-server' },
      { name: 'Scrum / Kanban', faIcon: 'fa-arrows-spin' },
    ],
  },
];

export const Experience = () => {
  return (
    <section id="experiencia" className="section-elevated-2 w-full py-24 relative z-10 overflow-hidden">
      {/* Resplandores ambientales */}
      <div className="pointer-events-none absolute top-20 left-1/3 w-96 h-96 bg-[#38bdf8]/8 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-16 right-1/4 w-96 h-96 bg-[#2563eb]/12 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeader
          eyebrow="Trayectoria"
          title={<>Experiencia <CurvedHighlight>Profesional</CurvedHighlight></>}
          subtitle="Experiencia práctica construyendo software en producción, integrando IA y coordinando entregas bajo metodologías ágiles."
        />

        <div className="relative max-w-5xl mx-auto">
          {/* Línea vertical luminosa (izquierda en móvil, centro en desktop) */}
          <div className="absolute left-3 sm:left-4 md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-gradient-to-b from-[#38bdf8]/70 via-[#2563eb]/45 to-transparent" />

          <div className="space-y-12 md:space-y-14">
            {experiences.map((exp, index) => {
              const isLeft = index % 2 === 0;

              return (
                <div
                  key={exp.id}
                  className="relative pl-9 sm:pl-12 md:pl-0 flex flex-col md:flex-row items-center"
                >
                  {/* Nodo luminoso en la línea de tiempo */}
                  <div className="absolute left-3 sm:left-4 md:left-1/2 -translate-x-1/2 top-8 md:top-1/2 md:-translate-y-1/2 z-20 flex items-center justify-center">
                    <span className={`absolute w-7 h-7 rounded-full animate-ping opacity-30 ${exp.accent.halo}`} />
                    <span className={`w-3.5 h-3.5 rounded-full border-[5px] border-[#020716] box-content ${exp.accent.node}`} />
                  </div>

                  {/* Año Outline + Carpeta Interactiva en el lado opuesto (solo Desktop) */}
                  <div
                    className={`hidden md:flex w-[44%] justify-center ${
                      isLeft ? 'md:order-2 md:ml-auto pl-6 anim-right delay-2' : 'md:order-1 md:mr-auto pr-6 anim-left delay-2'
                    }`}
                  >
                    <ExperienceYearArchive
                      year={exp.year}
                      dateRange={exp.date}
                      modality={exp.modality}
                      highlightBadge={exp.highlightBadge}
                      techIcons={exp.techIcons}
                    />
                  </div>

                  {/* Tarjeta principal de experiencia */}
                  <div
                    className={`w-full md:w-[46%] ${
                      isLeft ? 'md:order-1 md:mr-auto anim-left delay-1' : 'md:order-2 md:ml-auto anim-right delay-1'
                    }`}
                  >
                    <div className="glass-card p-5 sm:p-8 relative overflow-hidden group">
                      {/* Glow sutil en hover */}
                      <div className={`pointer-events-none absolute -top-12 -right-12 w-36 h-36 rounded-full bg-transparent ${exp.accent.glow} blur-2xl transition-all duration-500`} />

                      {/* Línea conectora horizontal (Desktop) */}
                      <div
                        className={`hidden md:block absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-[#38bdf8]/25 group-hover:bg-[#38bdf8]/60 transition-colors ${
                          isLeft ? '-right-8' : '-left-8'
                        }`}
                      />

                      {/* Fila superior: Empresa + Código */}
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <div className="inline-flex items-center gap-2 text-[#cbd5e1] text-xs sm:text-sm font-semibold bg-[#030a18]/80 px-3.5 py-1.5 rounded-full border border-[#38bdf8]/20">
                          <i className="fa-solid fa-building text-[#38bdf8]"></i>
                          <span>{exp.company}</span>
                        </div>
                        <span className={`font-mono text-[11px] font-semibold px-2.5 py-1 rounded-full border ${exp.accent.badge}`}>
                          {exp.code}
                        </span>
                      </div>

                      {/* Puesto */}
                      <h3 className="text-xl font-extrabold text-white leading-snug mb-2 group-hover:text-[#38bdf8] transition-colors duration-300">
                        {exp.role}
                      </h3>

                      {/* Fecha y modalidad visible en móvil */}
                      <div className="flex flex-wrap items-center gap-2 mb-4 md:hidden">
                        <span className="font-mono text-xs text-[#38bdf8] font-semibold">
                          <i className="fa-regular fa-calendar mr-1.5"></i>
                          {exp.date}
                        </span>
                        <span className="text-xs text-[#94a3b8]">· {exp.modality}</span>
                      </div>

                      {/* Descripción */}
                      <p className="text-[#94a3b8] text-sm leading-relaxed mb-5 pb-5 border-b border-[#38bdf8]/15">
                        {exp.description}
                      </p>

                      {/* Logros / Responsabilidades */}
                      <ul className="text-sm text-[#94a3b8] space-y-2.5 mb-6">
                        {exp.bullets.map((bullet, i) => (
                          <li
                            key={i}
                            className="flex items-start gap-2.5 transition-all duration-200 hover:text-[#cbd5e1] hover:translate-x-1"
                          >
                            <i className="fa-solid fa-caret-right text-[#38bdf8] mt-1 shrink-0"></i>
                            <span className="flex-1 leading-relaxed">{bullet}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Stack utilizado en el puesto */}
                      <div className="flex flex-wrap gap-1.5 pt-4 border-t border-[#38bdf8]/15">
                        {exp.stack.map((tech) => (
                          <span
                            key={tech.name}
                            className="inline-flex items-center gap-1.5 bg-[#030a18]/85 border border-[#38bdf8]/20 hover:border-[#38bdf8]/50 px-2.5 py-1 rounded-lg text-[11px] font-mono text-[#cbd5e1] transition-colors"
                          >
                            {tech.icon ? (
                              <img src={tech.icon} alt={tech.name} className="w-3.5 h-3.5 object-contain" />
                            ) : (
                              <i className={`fa-solid ${tech.faIcon} text-[#38bdf8] text-[10px]`}></i>
                            )}
                            <span>{tech.name}</span>
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
