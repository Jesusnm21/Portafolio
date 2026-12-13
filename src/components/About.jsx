import { FeatureCard } from './ui/FeatureCard';
import { HudIcon } from './ui/HudIcon';
import { SectionHeader, CurvedHighlight } from './ui/SectionHeader';
import { scrollToSection } from '../utils/scrollToSection';
import HeroImage from '../assets/hero-image.webp';

const highlights = [
  {
    value: '13+',
    label: 'Proyectos Reales',
    detail: 'Web, Móvil, Escritorio & IoT',
    hudType: 'projects',
    variant: 'cyan',
  },
  {
    value: '2 - 6',
    label: 'Liderazgo Ágil',
    detail: 'Equipos con Scrum & Kanban',
    hudType: 'team',
    variant: 'teal',
  },
  {
    value: '2',
    label: 'Entornos Reales',
    detail: 'Dev Binary X & IASCITEC',
    hudType: 'work',
    variant: 'blue',
  },
  {
    value: '100%',
    label: 'Disponibilidad',
    detail: 'Tiempo completo · Presencial / Remoto',
    hudType: 'availability',
    variant: 'emerald',
  },
];

export const About = () => {
  return (
    <section id="sobre-mi" className="section-elevated-1 w-full py-24 relative z-10 overflow-hidden">
      {/* Resplandores ambientales de profundidad */}
      <div className="pointer-events-none absolute -top-24 left-1/4 w-96 h-96 bg-[#38bdf8]/8 rounded-full blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-24 right-1/4 w-96 h-96 bg-[#2563eb]/12 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeader
          eyebrow="Perfil Profesional"
          title={<>Sobre <CurvedHighlight>Mí</CurvedHighlight></>}
          subtitle="Combino ingeniería de software, integración de Inteligencia Artificial y liderazgo ágil para transformar ideas en productos digitales listos para producción."
        />

        {/* Fila 1: Bento Stats Bar */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mb-8">
          {highlights.map((item, idx) => {
            const statAnims = ['anim-tl', 'anim-down', 'anim-up', 'anim-tr'];
            return (
              <div
                key={item.label}
                className={`glass-card p-4 sm:p-6 flex flex-col sm:flex-row items-center text-center sm:text-left gap-3 sm:gap-4 group ${statAnims[idx % statAnims.length]} delay-${idx + 1}`}
              >
                <HudIcon type={item.hudType} variant={item.variant} />
                <div className="min-w-0 w-full">
                  <div className="font-mono text-2xl sm:text-3xl font-extrabold text-white leading-none tracking-tight">
                    {item.value}
                  </div>
                  <div className="text-xs sm:text-sm font-bold text-[#cbd5e1] mt-1 truncate">
                    {item.label}
                  </div>
                  <div className="text-[11px] text-[#94a3b8] truncate">
                    {item.detail}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Fila 2: Bento Grid Principal */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Columna Izquierda: Tarjeta de Identidad Técnica / Terminal */}
          <div className="lg:col-span-5 glass-card flex flex-col justify-between overflow-hidden shadow-2xl anim-left delay-1">
            {/* Barra superior estilo IDE */}
            <div data-always-dark className="flex items-center justify-between gap-2 px-4 sm:px-6 py-3.5 sm:py-4 bg-[#030a18]/70 border-b border-[#38bdf8]/15">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                <span className="ml-2 font-mono text-xs text-[#94a3b8]">jesus_navarrete.dev</span>
              </div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold text-emerald-400 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Open to Work
              </span>
            </div>

            {/* Contenido Bio */}
            <div className="p-7 sm:p-8 flex-1 flex flex-col justify-between">
              <div>
                {/* Cabecera con foto de perfil */}
                <div className="flex items-center gap-4 mb-6">
                  <div className="relative shrink-0">
                    <div className="w-20 h-20 rounded-full p-[2.5px] bg-gradient-to-br from-[#38bdf8] via-[#00c6ff] to-[#2563eb] shadow-[0_0_24px_rgba(56,189,248,0.4)]">
                      <div className="w-full h-full rounded-full bg-white overflow-hidden flex items-end justify-center">
                        <img
                          src={HeroImage}
                          alt="Jesús Navarrete Martínez"
                          loading="lazy"
                          decoding="async"
                          className="w-full h-full object-cover object-top scale-105"
                        />
                      </div>
                    </div>
                    <span
                      className="absolute bottom-0.5 right-0.5 w-4 h-4 rounded-full bg-emerald-400 border-2 border-[#030a18] shadow-[0_0_10px_rgba(52,211,153,0.9)]"
                      title="Disponible"
                    ></span>
                  </div>

                  <div>
                    <p className="font-mono text-xs text-[#38bdf8] font-semibold tracking-wide mb-1">
                      Jesús Navarrete Martínez
                    </p>
                    <h3 className="text-xl sm:text-2xl font-extrabold text-white leading-tight">
                      Desarrollador Full Stack &amp;{' '}
                      <span className="lp-highlight">Integración de IA</span>
                    </h3>
                  </div>
                </div>

                <div className="space-y-4 text-sm sm:text-[15px] text-[#94a3b8] leading-relaxed">
                  <p>
                    Ingeniero en Sistemas Computacionales con residencia profesional concluida y experiencia práctica construyendo aplicaciones <strong className="text-[#cbd5e1] font-semibold">web, móviles y de escritorio</strong> orientadas a resolver necesidades reales de negocio.
                  </p>
                  <p>
                    Me especializo en <strong className="text-[#cbd5e1] font-semibold">Python (FastAPI, Flask), React, Flutter, PHP y APIs REST</strong>, trabajando con bases de datos SQL y NoSQL (<strong className="text-[#cbd5e1] font-semibold">PostgreSQL, MySQL, MongoDB, Redis y Firebase</strong>) e integrando modelos de IA mediante <strong className="text-[#cbd5e1] font-semibold">Gemini API y Ollama</strong>.
                  </p>
                  <p>
                    He liderado equipos de <strong className="text-[#cbd5e1] font-semibold">2 a 6 integrantes</strong> bajo metodologías ágiles (<strong className="text-[#cbd5e1] font-semibold">Scrum y Kanban</strong>), combinando código limpio, pruebas funcionales, documentación técnica y despliegue con <strong className="text-[#cbd5e1] font-semibold">Docker, Proxmox y AWS</strong>.
                  </p>
                </div>
              </div>

              {/* Pie de tarjeta con datos rápidos y CTA */}
              <div className="mt-7 pt-5 border-t border-[#38bdf8]/15 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap gap-2 text-xs font-mono text-[#cbd5e1]">
                  <span className="inline-flex items-center gap-1.5 bg-[#030a18]/75 border border-[#38bdf8]/20 px-3 py-1.5 rounded-lg">
                    <i className="fa-solid fa-location-dot text-[#38bdf8]"></i>
                    EdoMéx, MX
                  </span>
                  <span className="inline-flex items-center gap-1.5 bg-[#030a18]/75 border border-[#38bdf8]/20 px-3 py-1.5 rounded-lg">
                    <i className="fa-solid fa-graduation-cap text-[#38bdf8]"></i>
                    Residencia Concluida
                  </span>
                </div>

                <a
                  href="#contacto"
                  onClick={(e) => scrollToSection('contacto', e)}
                  className="inline-flex items-center gap-2 text-sm font-bold text-[#38bdf8] hover:text-white transition-colors group"
                >
                  Hablemos
                  <i className="fa-solid fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                </a>
              </div>
            </div>
          </div>

          {/* Columna Derecha: Bento 2x2 de Pilares */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-6">
            <FeatureCard 
              hudType="fullstack"
              accent="cyan"
              badge="01 // FULL STACK"
              title="Desarrollo Full Stack & Móvil" 
              description="Aplicaciones web, móviles y de escritorio de principio a fin, con interfaces modernas y APIs REST robustas."
              tags={[
                { name: 'Python', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
                { name: 'JavaScript', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
                { name: 'React', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
                { name: 'Flutter', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
                { name: 'FastAPI', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/fastapi/fastapi-original.svg' },
                { name: 'Flask', icon: 'https://res.cloudinary.com/dqvwhtmxh/image/upload//nimblechapps-new-site/flask-web-development.webp' },
                { name: 'PHP', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
              ]}
              delayClass="anim-tr delay-1"
            />
            <FeatureCard 
              hudType="ai"
              accent="blue"
              badge="02 // AI"
              title="Integración de IA" 
              description="Incorporación de modelos generativos y locales para automatización, análisis documental y funciones inteligentes."
              tags={[
                { name: 'Gemini API', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/gemini-color.png' },
                { name: 'Ollama', icon: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/ollama.png' },
                { name: 'IA Local', faIcon: 'fa-brain' },
                { name: 'Automatización', faIcon: 'fa-gears' },
              ]}
              delayClass="anim-right delay-2"
            />
            <FeatureCard 
              hudType="devops"
              accent="teal"
              badge="03 // DEVOPS"
              title="Infraestructura & DevOps" 
              description="Contenerización, virtualización y despliegue de entornos reproducibles de desarrollo y producción."
              tags={[
                { name: 'Docker', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
                { name: 'Compose', icon: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
                { name: 'Proxmox', faIcon: 'fa-server' },
                { name: 'Guacamole', faIcon: 'fa-desktop' },
                { name: 'AWS', icon: 'https://img.icons8.com/color/96/amazon-web-services.png' },
              ]}
              delayClass="anim-up delay-3"
            />
            <FeatureCard 
              hudType="iot"
              accent="emerald"
              badge="04 // AGILE & IOT"
              title="Liderazgo Ágil & IoT" 
              description="Coordinación de equipos de 2 a 6 personas y desarrollo de sistemas distribuidos en tiempo real."
              tags={[
                { name: 'Scrum', faIcon: 'fa-arrows-spin' },
                { name: 'Kanban', faIcon: 'fa-table-columns' },
                { name: 'gRPC', faIcon: 'fa-network-wired' },
                { name: 'MQTT', faIcon: 'fa-tower-broadcast' },
                { name: 'ESP32', faIcon: 'fa-microchip' },
              ]}
              delayClass="anim-br delay-4"
            />
          </div>
        </div>
      </div>
    </section>
  );
};
