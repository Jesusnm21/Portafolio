import { useState, useEffect } from 'react';
import { SectionHeader, CurvedHighlight } from './ui/SectionHeader';
import { projectsData, PROJECT_CATEGORIES, TECH_ICONS } from '../data/projectsData';

const projectAnims = ['anim-tl', 'anim-up', 'anim-tr', 'anim-bl', 'anim-down', 'anim-br'];

const ProjectCard = ({ project, index, onSelectProject }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    if (!project.images || project.images.length <= 1) return;
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
    }, 4500);
    return () => clearInterval(interval);
  }, [project.images]);

  return (
    <article
      onClick={() => onSelectProject?.(project)}
      className={`glass-card overflow-hidden flex flex-col group cursor-pointer ${projectAnims[index % projectAnims.length]} delay-${(index % 4) + 1}`}
    >
      {/* Cabecera visual */}
      <div className={`h-52 relative overflow-hidden bg-gradient-to-br ${project.gradient}`}>
        {project.images.map((img, imgIdx) => (
          <img
            key={img}
            src={img}
            alt={`${project.title} ${imgIdx + 1}`}
            className={`absolute inset-0 w-full h-full object-contain p-4 transition-all duration-700 ease-in-out group-hover:scale-105 drop-shadow-xl ${
              imgIdx === currentImageIndex ? 'opacity-100 z-10 scale-100' : 'opacity-0 z-0 scale-95'
            }`}
          />
        ))}

        {/* Gradiente sutil superior/inferior */}
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#081124] via-transparent to-[#030a18]/40 z-10" />

        {/* Badge de categoría y contador de capturas */}
        <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2 z-20">
          <span className="font-mono text-[10px] font-semibold text-[#cbd5e1] bg-[#030a18]/80 border border-[#38bdf8]/25 px-2.5 py-1 rounded-full backdrop-blur-md">
            {project.categoryLabel}
          </span>
          <span className="font-mono text-[10px] font-semibold text-[#38bdf8] bg-[#030a18]/80 border border-[#38bdf8]/25 px-2.5 py-1 rounded-full backdrop-blur-md">
            <i className="fa-regular fa-images mr-1"></i>
            {project.images.length}
          </span>
        </div>

        {/* Pill flotante en hover */}
        <div className="absolute bottom-3 right-3 z-20 opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300">
          <span data-keep-white className="inline-flex items-center gap-1.5 text-xs font-bold text-white bg-[#38bdf8]/90 px-3 py-1.5 rounded-full shadow-[0_0_16px_rgba(56,189,248,0.5)]">
            Ver detalles
            <i className="fa-solid fa-arrow-right text-[10px]"></i>
          </span>
        </div>
      </div>

      {/* Cuerpo de la tarjeta */}
      <div className="p-6 flex flex-col flex-grow justify-between">
        <div>
          <h3 className="text-xl font-extrabold text-white mb-2 group-hover:text-[#38bdf8] transition-colors">
            {project.title}
          </h3>
          <p className="text-[#94a3b8] text-sm leading-relaxed line-clamp-3 mb-5">
            {project.description}
          </p>
        </div>

        {/* Stack con iconos */}
        <div className="pt-4 border-t border-[#38bdf8]/15 flex items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5">
            {project.tags.slice(0, 4).map((tag) => {
              const meta = TECH_ICONS[tag];
              return (
                <span
                  key={tag}
                  className="inline-flex items-center gap-1.5 bg-[#030a18]/80 border border-[#38bdf8]/20 text-[#cbd5e1] text-[11px] px-2.5 py-1 rounded-lg font-mono"
                >
                  {meta?.icon ? (
                    <img src={meta.icon} alt={tag} className="w-3.5 h-3.5 object-contain" />
                  ) : meta?.faIcon ? (
                    <i className={`${meta.faIcon} text-[#38bdf8] text-[10px]`}></i>
                  ) : null}
                  <span>{tag}</span>
                </span>
              );
            })}
            {project.tags.length > 4 && (
              <span className="inline-flex items-center bg-[#38bdf8]/10 border border-[#38bdf8]/25 text-[#38bdf8] text-[11px] px-2 py-1 rounded-lg font-mono font-semibold">
                +{project.tags.length - 4}
              </span>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};

export const Projects = ({ onSelectProject }) => {
  const [activeCategory, setActiveCategory] = useState('all');

  const filteredProjects =
    activeCategory === 'all'
      ? projectsData
      : projectsData.filter((p) => p.category === activeCategory);

  return (
    <section id="proyectos" className="section-elevated-3 w-full py-24 relative z-10 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 sm:px-10">
        <SectionHeader
          eyebrow="Portafolio"
          title={<>Proyectos <CurvedHighlight>Destacados</CurvedHighlight></>}
          subtitle="Selecciona cualquier proyecto para explorar su arquitectura, capturas y stack tecnológico en detalle."
        />

        {/* Filtros por categoría */}
        <div className="flex flex-wrap items-center justify-center gap-2.5 mb-12 anim-up delay-1">
          {PROJECT_CATEGORIES.map((cat) => {
            const count =
              cat.id === 'all'
                ? projectsData.length
                : projectsData.filter((p) => p.category === cat.id).length;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-mono font-semibold transition-all cursor-pointer ${
                  activeCategory === cat.id
                    ? 'btn-primary shadow-[0_0_20px_rgba(56,189,248,0.35)]'
                    : 'bg-[#0d1930]/75 border border-[#38bdf8]/20 text-[#94a3b8] hover:text-white hover:border-[#38bdf8]/45'
                }`}
              >
                {cat.label} ({count})
              </button>
            );
          })}
        </div>

        {/* Grid de Proyectos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredProjects.map((project, index) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={index}
              onSelectProject={onSelectProject}
            />
          ))}
        </div>
      </div>
    </section>
  );
};
