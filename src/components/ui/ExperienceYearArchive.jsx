import { useState, useEffect, useRef } from 'react';

const TILE_POSITIONS = [
  { side: 'left', posClass: 'top-[4%] left-[2%] lg:left-[4%]', endRot: '-10deg', delay: '0.1s', floatDelay: '0s' },
  { side: 'left', posClass: 'top-[42%] -left-[2%] lg:left-[0%]', endRot: '8deg', delay: '0.25s', floatDelay: '0.6s' },
  { side: 'left', posClass: 'bottom-[10%] left-[4%] lg:left-[7%]', endRot: '-7deg', delay: '0.4s', floatDelay: '1.2s' },
  { side: 'right', posClass: 'top-[6%] right-[2%] lg:right-[4%]', endRot: '10deg', delay: '0.15s', floatDelay: '0.3s' },
  { side: 'right', posClass: 'top-[44%] -right-[2%] lg:right-[0%]', endRot: '-8deg', delay: '0.3s', floatDelay: '0.9s' },
  { side: 'right', posClass: 'bottom-[10%] right-[4%] lg:right-[7%]', endRot: '9deg', delay: '0.45s', floatDelay: '1.5s' },
];

export const ExperienceYearArchive = ({
  year,
  dateRange,
  modality,
  highlightBadge,
  techIcons = [],
}) => {
  const [isVisible, setIsVisible] = useState(false);
  const containerRef = useRef(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="relative w-full max-w-[380px] min-h-[340px] flex flex-col items-center justify-center select-none py-4 px-6"
    >
      {/* Anillos orbitales sutiles de fondo */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center overflow-visible">
        <div className="archive-orbit-outer w-[310px] h-[310px] rounded-full border border-dashed" />
        <div className="archive-orbit-inner absolute w-[210px] h-[210px] rounded-full border" />
      </div>

      {/* Iconos flotantes de tecnologías llegando desde los lados */}
      {techIcons.length > 0 && (
        <div className="pointer-events-none absolute inset-0">
          {techIcons.slice(0, TILE_POSITIONS.length).map((tech, idx) => {
            const slot = TILE_POSITIONS[idx];
            const animClass = isVisible
              ? slot.side === 'left'
                ? 'splash-tile-left'
                : 'splash-tile-right'
              : 'opacity-0';

            return (
              <div
                key={tech.name}
                className={`absolute ${slot.posClass} ${animClass}`}
                style={{
                  '--end-rot': slot.endRot,
                  '--delay': slot.delay,
                }}
              >
                <div
                  className="splash-tile-inner archive-tech-tile w-10 h-10 lg:w-11 lg:h-11 rounded-xl bg-[#0d1930]/90 border border-[#38bdf8]/25 backdrop-blur-md flex items-center justify-center p-2"
                  style={{
                    '--float-delay': slot.floatDelay,
                    '--tile-glow': tech.glow || 'rgba(56, 189, 248, 0.25)',
                  }}
                >
                  <img
                    src={tech.icon}
                    alt={tech.name}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Año gigante en contorno (outline) centrado en las órbitas */}
      <div className="relative z-10 inline-flex items-center justify-center mb-3 group/year">
        <span
          aria-hidden="true"
          className="font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-6xl lg:text-7xl font-extrabold tracking-wide text-[#38bdf8]/[0.1] translate-x-1.5 translate-y-1.5 select-none pointer-events-none leading-none"
        >
          {year}
        </span>

        <span
          className="docky-year-outline absolute inset-0 flex items-center justify-center font-['Plus_Jakarta_Sans',system-ui,sans-serif] text-6xl lg:text-7xl font-extrabold tracking-wide text-[#020716] transition-all duration-500 group-hover/year:drop-shadow-[0_0_16px_rgba(56,189,248,0.45)] leading-none"
          style={{
            WebkitTextStroke: '3px rgba(56, 189, 248, 0.85)',
            paintOrder: 'stroke fill',
          }}
        >
          {year}
        </span>
      </div>

      {/* Fecha y modalidad centradas y limpias debajo del año */}
      <div className="relative z-10 flex flex-col items-center text-center gap-1">
        <span className="font-mono text-xs font-semibold text-[#38bdf8]">
          {dateRange}
        </span>
        <span className="text-xs font-medium text-[#94a3b8]">
          {modality}
        </span>
        {highlightBadge && (
          <span className="font-mono text-[11px] text-[#94a3b8]/80">
            {highlightBadge}
          </span>
        )}
      </div>
    </div>
  );
};
