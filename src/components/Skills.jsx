import { useState } from 'react';
import { SectionHeader, CurvedHighlight } from './ui/SectionHeader';

const marqueeTechs = [
  { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
  { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'PostgreSQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
  { name: 'MySQL', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'Redis', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
  { name: 'Gemini API', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/gemini-color.png' },
  { name: 'Ollama', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/ollama.png' },
  { name: 'Tailwind CSS', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'AWS', icon: 'https://img.icons8.com/color/96/amazon-web-services.png' },
  { name: 'Firebase', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg' },
  { name: 'Git', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
];

const stackCategories = [
  {
    id: 'frontend',
    label: 'Frontend & UI/UX',
    shortLabel: 'Frontend',
    icon: 'fa-palette',
    accent: {
      badge: 'text-[#38bdf8] bg-[#38bdf8]/10 border-[#38bdf8]/25',
      iconBox: 'bg-[#38bdf8]/12 border-[#38bdf8]/30 text-[#38bdf8]',
      hoverBorder: 'hover:border-[#38bdf8]/50',
      dot: 'bg-[#38bdf8]',
    },
    items: [
      { name: 'React', role: 'SPAs & Componentes', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
      { name: 'JavaScript', role: 'ES6+ & Async', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
      { name: 'Tailwind CSS', role: 'UI Moderna & Responsive', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
      { name: 'HTML5', role: 'Semántica Web', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
      { name: 'CSS3', role: 'Animaciones & Grid', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
      { name: 'Figma', role: 'Prototipado UI/UX', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
    ],
  },
  {
    id: 'backend',
    label: 'Backend & APIs',
    shortLabel: 'Backend',
    icon: 'fa-server',
    accent: {
      badge: 'text-[#60a5fa] bg-[#60a5fa]/12 border-[#60a5fa]/25',
      iconBox: 'bg-[#2563eb]/15 border-[#60a5fa]/30 text-[#60a5fa]',
      hoverBorder: 'hover:border-[#60a5fa]/50',
      dot: 'bg-[#60a5fa]',
    },
    items: [
      { name: 'Python', role: 'Core Backend & Scripts', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
      { name: 'FastAPI', role: 'APIs de Alto Rendimiento', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
      { name: 'Flask', role: 'Servicios Web & Microservicios', icon: 'https://res.cloudinary.com/dqvwhtmxh/image/upload//nimblechapps-new-site/flask-web-development.webp' },
      { name: 'PHP', role: 'Sistemas Web & E-commerce', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
      { name: 'APIs REST', role: 'Integración de Servicios', faIcon: 'fa-plug' },
      { name: 'gRPC', role: 'Comunicación Distribuida', faIcon: 'fa-network-wired' },
    ],
  },
  {
    id: 'databases',
    label: 'Bases de Datos',
    shortLabel: 'Datos',
    icon: 'fa-database',
    accent: {
      badge: 'text-[#2dd4bf] bg-[#2dd4bf]/10 border-[#2dd4bf]/25',
      iconBox: 'bg-[#2dd4bf]/12 border-[#2dd4bf]/30 text-[#2dd4bf]',
      hoverBorder: 'hover:border-[#2dd4bf]/50',
      dot: 'bg-[#2dd4bf]',
    },
    items: [
      { name: 'PostgreSQL', role: 'SQL Avanzado', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg' },
      { name: 'MySQL', role: 'Modelado Relacional', icon: 'https://cdn.simpleicons.org/mysql/38BDF8' },
      { name: 'MongoDB', role: 'NoSQL & Replicación', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
      { name: 'Redis', role: 'Caché & Colas Celery', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/redis/redis-original.svg' },
    ],
  },
  {
    id: 'ai-mobile',
    label: 'IA & Desarrollo Móvil',
    shortLabel: 'IA & Móvil',
    icon: 'fa-microchip',
    accent: {
      badge: 'text-[#c084fc] bg-[#a855f7]/12 border-[#a855f7]/25',
      iconBox: 'bg-[#a855f7]/12 border-[#a855f7]/30 text-[#c084fc]',
      hoverBorder: 'hover:border-[#a855f7]/50',
      dot: 'bg-[#c084fc]',
    },
    items: [
      { name: 'Gemini API', role: 'IA Generativa & Visión', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/gemini-color.png' },
      { name: 'Ollama', role: 'Modelos Locales Privados', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/ollama.png' },
      { name: 'Flutter', role: 'Apps Multiplataforma', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
      { name: 'Dart', role: 'Lógica Móvil', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/dart/dart-original.svg' },
      { name: 'Firebase', role: 'Auth, Firestore & Cloud', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg' },
    ],
  },
  {
    id: 'devops',
    label: 'Infraestructura & Cloud',
    shortLabel: 'DevOps',
    icon: 'fa-cloud',
    accent: {
      badge: 'text-[#38bdf8] bg-[#38bdf8]/10 border-[#38bdf8]/25',
      iconBox: 'bg-[#38bdf8]/12 border-[#38bdf8]/30 text-[#38bdf8]',
      hoverBorder: 'hover:border-[#38bdf8]/50',
      dot: 'bg-[#38bdf8]',
    },
    items: [
      { name: 'Docker', role: 'Contenedores', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'Docker Compose', role: 'Orquestación Multi-Servicio', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
      { name: 'AWS', role: 'Servicios en la Nube', icon: 'https://img.icons8.com/color/96/amazon-web-services.png' },
      { name: 'Proxmox', role: 'Virtualización', faIcon: 'fa-server' },
      { name: 'Guacamole', role: 'Acceso Remoto', faIcon: 'fa-desktop' },
      { name: 'Git / GitHub', role: 'Control de Versiones', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
    ],
  },
  {
    id: 'iot-agile',
    label: 'IoT & Gestión Ágil',
    shortLabel: 'IoT & Ágil',
    icon: 'fa-diagram-project',
    accent: {
      badge: 'text-[#34d399] bg-[#10b981]/12 border-[#34d399]/25',
      iconBox: 'bg-[#10b981]/12 border-[#34d399]/30 text-[#34d399]',
      hoverBorder: 'hover:border-[#34d399]/50',
      dot: 'bg-[#34d399]',
    },
    items: [
      { name: 'ESP32 & Sensores', role: 'Hardware & Automatización', faIcon: 'fa-microchip' },
      { name: 'MQTT', role: 'Telemetría en Tiempo Real', faIcon: 'fa-tower-broadcast' },
      { name: 'Scrum', role: 'Sprints & Entregables', faIcon: 'fa-arrows-spin' },
      { name: 'Kanban', role: 'Flujo Continuo', faIcon: 'fa-table-columns' },
    ],
  },
];

export const Skills = () => {
  const [activeFilter, setActiveFilter] = useState('all');

  const visibleCategories =
    activeFilter === 'all'
      ? stackCategories
      : stackCategories.filter((cat) => cat.id === activeFilter);

  return (
    <section id="habilidades" className="section-subtle-dark w-full py-24 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHeader
          eyebrow="Stack Tecnológico"
          title={<>Tecnologías y <CurvedHighlight>Herramientas</CurvedHighlight></>}
          subtitle="Ecosistema técnico con el que diseño, integro inteligencia artificial y despliego soluciones listas para producción."
        />

        {/* Banda Marquee infinita (se pausa al pasar el cursor) */}
        <div className="tech-marquee-mask w-full overflow-hidden py-6 mb-9 anim-up delay-1">
          <div className="tech-marquee-track gap-4">
            {[...marqueeTechs, ...marqueeTechs].map((tech, idx) => (
              <div
                key={`${tech.name}-${idx}`}
                className="inline-flex items-center gap-2.5 bg-[#0d1930]/80 border border-[#38bdf8]/20 hover:border-[#38bdf8]/60 px-4 py-2 rounded-full backdrop-blur-md shadow-[0_4px_14px_rgba(2,7,22,0.5)] transition-colors shrink-0"
              >
                <img src={tech.icon} alt={tech.name} className="w-5 h-5 object-contain" />
                <span className="font-mono text-xs font-semibold text-[#cbd5e1] whitespace-nowrap">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Filtros interactivos por categoría */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 anim-up delay-2">
          <button
            type="button"
            onClick={() => setActiveFilter('all')}
            className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all cursor-pointer ${
              activeFilter === 'all'
                ? 'btn-primary shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                : 'bg-[#0d1930]/70 border border-[#38bdf8]/20 text-[#94a3b8] hover:text-white hover:border-[#38bdf8]/45'
            }`}
          >
            Todas ({stackCategories.reduce((acc, c) => acc + c.items.length, 0)})
          </button>

          {stackCategories.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveFilter(cat.id)}
              className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all cursor-pointer ${
                activeFilter === cat.id
                  ? 'btn-primary shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                  : 'bg-[#0d1930]/70 border border-[#38bdf8]/20 text-[#94a3b8] hover:text-white hover:border-[#38bdf8]/45'
              }`}
            >
              <i className={`fa-solid ${cat.icon} text-[11px]`}></i>
              <span>{cat.shortLabel}</span>
            </button>
          ))}
        </div>

        {/* Grid Bento dinámico de categorías */}
        <div
          className={`grid gap-7 ${
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-3xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          {visibleCategories.map((category, idx) => {
            const skillAnims = ['anim-tl', 'anim-down', 'anim-tr', 'anim-bl', 'anim-up', 'anim-br'];
            return (
              <div
                key={category.id}
                className={`glass-card p-6 sm:p-7 flex flex-col justify-between group ${skillAnims[idx % skillAnims.length]} delay-${(idx % 4) + 1}`}
              >
              <div>
                {/* Cabecera de la categoría */}
                <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b border-[#38bdf8]/15">
                  <div className="flex items-center gap-3">
                    <div className={`w-10 h-10 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110 ${category.accent.iconBox}`}>
                      <i className={`fa-solid ${category.icon} text-base`}></i>
                    </div>
                    <h3 className="text-lg font-bold text-white leading-tight">
                      {category.label}
                    </h3>
                  </div>

                  <span className={`font-mono text-[11px] font-semibold px-2.5 py-0.5 rounded-full border shrink-0 ${category.accent.badge}`}>
                    {category.items.length}
                  </span>
                </div>

                {/* Grid de tecnologías con icono + rol */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {category.items.map((tech) => (
                    <div
                      key={tech.name}
                      className={`group/item flex items-center gap-3 p-2.5 rounded-xl bg-[#030a18]/75 border border-[#38bdf8]/15 ${category.accent.hoverBorder} hover:bg-[#0c1a36] hover:-translate-y-0.5 hover:shadow-[0_6px_18px_rgba(2,7,22,0.65)] transition-all duration-300`}
                    >
                      <div className="w-9 h-9 rounded-lg bg-[#0d1930] border border-[#38bdf8]/20 flex items-center justify-center shrink-0 group-hover/item:scale-110 group-hover/item:border-[#38bdf8]/45 transition-all duration-300">
                        {tech.icon ? (
                          <img
                            src={tech.icon}
                            alt={tech.name}
                            className="w-5 h-5 object-contain"
                          />
                        ) : (
                          <i className={`fa-solid ${tech.faIcon} text-[#38bdf8] text-sm`}></i>
                        )}
                      </div>

                      <div className="min-w-0">
                        <div className="text-xs sm:text-[13px] font-bold text-white truncate group-hover/item:text-[#38bdf8] transition-colors">
                          {tech.name}
                        </div>
                        <div className="text-[11px] text-[#94a3b8] truncate">
                          {tech.role}
                        </div>
                      </div>
                    </div>
                  ))}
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
