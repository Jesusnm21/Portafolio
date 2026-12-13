import { useState, useEffect, useRef } from 'react';
import { TECH_ICONS, projectsData } from '../data/projectsData';

export const ProjectDetail = ({ project, onBack, onSelectProject }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const thumbRefs = useRef([]);

  useEffect(() => {
    const prevBehavior = document.documentElement.style.scrollBehavior;
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.style.scrollBehavior = prevBehavior;
  }, [project.id]);

  useEffect(() => {
    const activeThumb = thumbRefs.current[currentImageIndex];
    if (activeThumb) {
      activeThumb.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
    }
  }, [currentImageIndex]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onBack();
      if (e.key === 'ArrowRight' && project.images.length > 1) {
        setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
      }
      if (e.key === 'ArrowLeft' && project.images.length > 1) {
        setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onBack, project.images.length]);

  const currentIdx = projectsData.findIndex((p) => p.id === project.id);
  const prevProject = currentIdx > 0 ? projectsData[currentIdx - 1] : null;
  const nextProject = currentIdx < projectsData.length - 1 ? projectsData[currentIdx + 1] : null;

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev === project.images.length - 1 ? 0 : prev + 1));
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev === 0 ? project.images.length - 1 : prev - 1));
  };

  return (
    <main className="section-hero min-h-screen w-full pt-28 pb-20 relative overflow-hidden">
      {/* Resplandores ambientales */}
      <div className="pointer-events-none fixed top-24 left-1/4 w-96 h-96 bg-[#38bdf8]/10 rounded-full blur-[140px]" />
      <div className="pointer-events-none fixed bottom-16 right-1/4 w-96 h-96 bg-[#2563eb]/12 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        {/* Barra superior: Botón Back + Breadcrumb */}
        <div className="flex flex-wrap items-center gap-4 mb-10">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-[#0d1930]/85 border border-[#38bdf8]/25 hover:border-[#38bdf8]/60 text-sm font-semibold text-white hover:text-[#38bdf8] transition-all shadow-[0_4px_14px_rgba(2,7,22,0.5)] cursor-pointer"
          >
            <i className="fa-solid fa-arrow-left text-xs"></i>
            <span>Volver</span>
          </button>

          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-sm font-mono">
            <button
              type="button"
              onClick={onBack}
              className="text-[#94a3b8] hover:text-[#38bdf8] transition-colors cursor-pointer"
            >
              Proyectos
            </button>
            <i className="fa-solid fa-chevron-right text-[10px] text-[#94a3b8]/60"></i>
            <span className="text-[#cbd5e1] font-semibold truncate max-w-[220px] sm:max-w-none">
              {project.title}
            </span>
          </nav>
        </div>

        {/* Layout principal 2 columnas (Info a la izquierda, Showcase a la derecha) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Columna Izquierda: Información */}
          <div className="lg:col-span-5 space-y-7">
            <div>
              <span className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/25 px-3 py-1 rounded-full mb-4">
                <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8]"></span>
                {project.categoryLabel}
              </span>

              <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.12]">
                {project.title}
              </h1>
            </div>

            <p className="text-[#cbd5e1] text-base leading-relaxed">
              {project.description}
            </p>

            {/* Características destacadas */}
            {project.highlights && project.highlights.length > 0 && (
              <div className="space-y-3 pt-1">
                <h2 className="text-sm font-mono font-bold uppercase tracking-wider text-[#94a3b8]">
                  Puntos clave
                </h2>
                <ul className="space-y-2.5">
                  {project.highlights.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 text-sm text-[#94a3b8]">
                      <i className="fa-solid fa-circle-check text-[#38bdf8] mt-1 text-xs shrink-0"></i>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Tecnologías Utilizadas */}
            <div className="pt-2">
              <div className="flex items-center gap-2 text-base font-bold text-white mb-4">
                <span className="font-mono text-[#38bdf8] text-sm">&lt;/&gt;</span>
                <h2>Tecnologías Utilizadas</h2>
              </div>

              <div className="flex flex-wrap gap-2.5">
                {project.tags.map((tag) => {
                  const techMeta = TECH_ICONS[tag];
                  return (
                    <div
                      key={tag}
                      className="inline-flex items-center gap-2.5 bg-[#0d1930]/85 border border-[#38bdf8]/20 hover:border-[#38bdf8]/55 px-3.5 py-2 rounded-xl shadow-[0_4px_14px_rgba(2,7,22,0.5)] transition-all duration-200 hover:-translate-y-0.5"
                    >
                      {techMeta?.icon ? (
                        <img src={techMeta.icon} alt={tag} className="w-4 h-4 object-contain" />
                      ) : techMeta?.faIcon ? (
                        <i className={`${techMeta.faIcon} text-[#38bdf8] text-xs`}></i>
                      ) : (
                        <i className="fa-solid fa-code text-[#38bdf8] text-xs"></i>
                      )}
                      <span className="font-mono text-xs font-medium text-[#cbd5e1]">
                        {tag}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Columna Derecha: Showcase interactivo en marco tipo ventana */}
          <div className="lg:col-span-7">
            <div className="glass-card overflow-hidden shadow-[0_24px_60px_rgba(2,7,22,0.8)] border-[#38bdf8]/25">
              {/* Barra superior de ventana */}
              <div data-always-dark className="flex items-center justify-between px-5 py-3.5 bg-[#030a18]/85 border-b border-[#38bdf8]/15">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                  <span className="ml-2 font-mono text-xs text-[#94a3b8] truncate">
                    {project.title.toLowerCase().replace(/\s+/g, '-')}.preview
                  </span>
                </div>
                <span className="font-mono text-xs text-[#38bdf8] font-semibold">
                  {currentImageIndex + 1} / {project.images.length}
                </span>
              </div>

              {/* Visor principal de captura con transición fluida direccional */}
              <div className={`relative w-full aspect-[16/10] bg-gradient-to-br ${project.gradient} flex items-center justify-center overflow-hidden group`}>
                {project.images.map((img, idx) => {
                  const isActive = idx === currentImageIndex;
                  const offsetClass = isActive
                    ? 'opacity-100 scale-100 translate-x-0 z-10'
                    : idx < currentImageIndex
                    ? 'opacity-0 scale-95 -translate-x-8 pointer-events-none z-0'
                    : 'opacity-0 scale-95 translate-x-8 pointer-events-none z-0';

                  return (
                    <img
                      key={img}
                      src={img}
                      alt={`${project.title} captura ${idx + 1}`}
                      className={`absolute inset-0 w-full h-full object-contain p-4 sm:p-6 drop-shadow-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform ${offsetClass}`}
                    />
                  );
                })}

                {project.images.length > 1 && (
                  <>
                    <button
                      type="button"
                      data-always-dark-pill
                      data-keep-white
                      onClick={prevImage}
                      aria-label="Captura anterior"
                      className="absolute left-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#030a18]/80 hover:bg-[#38bdf8] text-white border border-[#38bdf8]/35 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
                    >
                      <i className="fa-solid fa-chevron-left text-sm"></i>
                    </button>
                    <button
                      type="button"
                      data-always-dark-pill
                      data-keep-white
                      onClick={nextImage}
                      aria-label="Captura siguiente"
                      className="absolute right-3 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-[#030a18]/80 hover:bg-[#38bdf8] text-white border border-[#38bdf8]/35 flex items-center justify-center backdrop-blur-md transition-all cursor-pointer shadow-lg"
                    >
                      <i className="fa-solid fa-chevron-right text-sm"></i>
                    </button>
                  </>
                )}
              </div>

              {/* Tira de miniaturas */}
              {project.images.length > 1 && (
                <div className="thumb-strip-scroll p-4 bg-[#030a18]/75 border-t border-[#38bdf8]/15 flex items-center gap-2.5 overflow-x-auto">
                  {project.images.map((img, idx) => (
                    <button
                      key={img}
                      ref={(el) => {
                        thumbRefs.current[idx] = el;
                      }}
                      type="button"
                      onClick={() => setCurrentImageIndex(idx)}
                      className={`relative w-16 h-11 rounded-lg overflow-hidden shrink-0 border-2 transition-all duration-300 cursor-pointer ${
                        idx === currentImageIndex
                          ? 'border-[#38bdf8] shadow-[0_0_12px_rgba(56,189,248,0.5)] scale-105'
                          : 'border-white/10 opacity-55 hover:opacity-90'
                      }`}
                    >
                      <img src={img} alt={`Miniatura ${idx + 1}`} className="w-full h-full object-cover" />
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Navegación rápida entre proyectos */}
        <div className="mt-16 pt-8 border-t border-[#38bdf8]/15 flex flex-wrap items-center justify-between gap-4">
          {prevProject ? (
            <button
              type="button"
              onClick={() => onSelectProject(prevProject)}
              className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0d1930]/75 border border-[#38bdf8]/20 hover:border-[#38bdf8]/55 transition-all cursor-pointer text-left"
            >
              <i className="fa-solid fa-arrow-left text-[#38bdf8] group-hover:-translate-x-1 transition-transform"></i>
              <div>
                <div className="font-mono text-[10px] text-[#94a3b8] uppercase">Anterior</div>
                <div className="text-sm font-bold text-white">{prevProject.title}</div>
              </div>
            </button>
          ) : (
            <div />
          )}

          {nextProject && (
            <button
              type="button"
              onClick={() => onSelectProject(nextProject)}
              className="group flex items-center gap-3 px-4 py-3 rounded-xl bg-[#0d1930]/75 border border-[#38bdf8]/20 hover:border-[#38bdf8]/55 transition-all cursor-pointer text-right ml-auto"
            >
              <div>
                <div className="font-mono text-[10px] text-[#94a3b8] uppercase">Siguiente</div>
                <div className="text-sm font-bold text-white">{nextProject.title}</div>
              </div>
              <i className="fa-solid fa-arrow-right text-[#38bdf8] group-hover:translate-x-1 transition-transform"></i>
            </button>
          )}
        </div>
      </div>
    </main>
  );
};
