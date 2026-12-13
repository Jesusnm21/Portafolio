import { useState, useEffect, useCallback, useRef } from 'react';
import logoJn from '../assets/logo-jn.webp';

const welcomeTechIcons = [
  {
    name: 'Python',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg',
    side: 'left',
    posClass: 'top-[14%] left-[8%] sm:left-[12%]',
    endRot: '-10deg',
    delay: '0.08s',
    floatDelay: '0s',
    glow: 'rgba(56, 189, 248, 0.35)',
  },
  {
    name: 'Flutter',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg',
    side: 'left',
    posClass: 'hidden sm:block top-[52%] left-[4%] sm:left-[8%]',
    endRot: '8deg',
    delay: '0.22s',
    floatDelay: '0.7s',
    glow: 'rgba(0, 198, 255, 0.35)',
  },
  {
    name: 'Docker',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg',
    side: 'left',
    posClass: 'bottom-[14%] left-[12%] sm:left-[18%]',
    endRot: '-7deg',
    delay: '0.34s',
    floatDelay: '1.2s',
    glow: 'rgba(37, 99, 235, 0.4)',
  },
  {
    name: 'React',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg',
    side: 'right',
    posClass: 'top-[15%] right-[8%] sm:right-[13%]',
    endRot: '10deg',
    delay: '0.12s',
    floatDelay: '0.4s',
    glow: 'rgba(56, 189, 248, 0.4)',
  },
  {
    name: 'JavaScript',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg',
    side: 'right',
    posClass: 'hidden sm:block top-[50%] right-[4%] sm:right-[9%]',
    endRot: '-8deg',
    delay: '0.26s',
    floatDelay: '1s',
    glow: 'rgba(250, 204, 21, 0.25)',
  },
  {
    name: 'Tailwind CSS',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg',
    side: 'right',
    posClass: 'bottom-[15%] right-[12%] sm:right-[18%]',
    endRot: '9deg',
    delay: '0.38s',
    floatDelay: '1.5s',
    glow: 'rgba(0, 240, 255, 0.35)',
  },
];

const brandTechIcons = [
  {
    name: 'Node.js',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg',
    side: 'left',
    posClass: 'top-[16%] left-[10%] sm:left-[15%]',
    endRot: '-9deg',
    delay: '0.08s',
    floatDelay: '0.2s',
    glow: 'rgba(34, 197, 94, 0.3)',
  },
  {
    name: 'MySQL',
    url: 'https://cdn.simpleicons.org/mysql/38BDF8',
    side: 'left',
    posClass: 'hidden sm:block top-[50%] left-[5%] sm:left-[9%]',
    endRot: '7deg',
    delay: '0.2s',
    floatDelay: '0.8s',
    glow: 'rgba(56, 189, 248, 0.35)',
  },
  {
    name: 'MongoDB',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg',
    side: 'left',
    posClass: 'bottom-[15%] left-[13%] sm:left-[19%]',
    endRot: '-8deg',
    delay: '0.32s',
    floatDelay: '1.3s',
    glow: 'rgba(34, 197, 94, 0.28)',
  },
  {
    name: 'Firebase',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg',
    side: 'right',
    posClass: 'top-[16%] right-[10%] sm:right-[15%]',
    endRot: '9deg',
    delay: '0.1s',
    floatDelay: '0.3s',
    glow: 'rgba(251, 146, 60, 0.3)',
  },
  {
    name: 'AWS',
    url: 'https://img.icons8.com/color/96/amazon-web-services.png',
    side: 'right',
    posClass: 'hidden sm:block top-[52%] right-[5%] sm:right-[10%]',
    endRot: '-7deg',
    delay: '0.24s',
    floatDelay: '0.9s',
    glow: 'rgba(56, 189, 248, 0.3)',
  },
  {
    name: 'Git',
    url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg',
    side: 'right',
    posClass: 'bottom-[15%] right-[13%] sm:right-[19%]',
    endRot: '8deg',
    delay: '0.36s',
    floatDelay: '1.4s',
    glow: 'rgba(249, 115, 22, 0.3)',
  },
];

const SplashTechLayer = ({ icons, exiting = false }) => (
  <>
    <div
      className={`pointer-events-none fixed inset-0 flex items-center justify-center overflow-hidden transition-opacity duration-700 ${
        exiting ? 'opacity-0' : 'opacity-100'
      }`}
    >
      <div className="w-[520px] h-[520px] sm:w-[680px] sm:h-[680px] rounded-full border border-[#38bdf8]/10" />
      <div className="absolute w-[360px] h-[360px] sm:w-[460px] sm:h-[460px] rounded-full border border-[#38bdf8]/8" />
      <span className="hidden sm:block absolute top-[18%] left-[32%] font-mono text-xs text-[#38bdf8]/25">&lt;/&gt;</span>
      <span className="hidden sm:block absolute bottom-[22%] right-[30%] font-mono text-xs text-[#38bdf8]/25">{'{ }'}</span>
    </div>

    <div className="pointer-events-none fixed inset-0 overflow-hidden">
      {icons.map((tech) => {
        const animClass = exiting
          ? tech.side === 'left'
            ? 'splash-tile-exit-left'
            : 'splash-tile-exit-right'
          : tech.side === 'left'
          ? 'splash-tile-left'
          : 'splash-tile-right';

        return (
          <div
            key={tech.name}
            className={`absolute ${tech.posClass} ${animClass}`}
            style={{
              '--end-rot': tech.endRot,
              '--delay': tech.delay,
            }}
          >
            <div
              data-always-dark-pill
              className="splash-tile-inner w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#0d1930]/85 border border-[#38bdf8]/25 backdrop-blur-md flex items-center justify-center p-2.5 shadow-2xl"
              style={{
                '--float-delay': tech.floatDelay,
                boxShadow: `0 12px 28px rgba(2, 7, 22, 0.75), 0 0 18px ${tech.glow}`,
              }}
            >
              <img
                src={tech.url}
                alt={tech.name}
                className="w-full h-full object-contain"
              />
            </div>
          </div>
        );
      })}
    </div>
  </>
);

export const SplashScreen = ({ onComplete }) => {
  const [phase, setPhase] = useState('loading'); // 'loading' | 'welcome' | 'brand' | 'exiting'
  const [brandTransform, setBrandTransform] = useState('translate3d(0px, 0px, 0) scale(1)');
  const brandRef = useRef(null);
  const progressTextRef = useRef(null);
  const progressBarRef = useRef(null);

  const finishSplash = useCallback(() => {
    if (brandRef.current) {
      const target = document.getElementById('navbar-brand-logo');
      if (target) {
        const sourceRect = brandRef.current.getBoundingClientRect();
        const targetRect = target.getBoundingClientRect();
        const sourceCenterX = sourceRect.left + sourceRect.width / 2;
        const sourceCenterY = sourceRect.top + sourceRect.height / 2;
        const targetCenterX = targetRect.left + targetRect.width / 2;
        const targetCenterY = targetRect.top + targetRect.height / 2;
        const dx = targetCenterX - sourceCenterX;
        const dy = targetCenterY - sourceCenterY;
        const scale = targetRect.width / sourceRect.width;
        setBrandTransform(`translate3d(${dx}px, ${dy}px, 0) scale(${scale})`);
      }
    }

    setPhase('exiting');
    const exitTimer = setTimeout(() => {
      onComplete?.();
    }, 950);
    return () => clearTimeout(exitTimer);
  }, [onComplete]);

  useEffect(() => {
    const preloadLogo = new Image();
    preloadLogo.src = logoJn;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, []);

  useEffect(() => {
    let rafId;
    let switchTimer;
    const duration = 3600; // 0% -> 100% en 3.6s con ritmo suave y continuo
    const start = performance.now();

    const tick = (now) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      // Ease-in-out cuadrático para un avance constante y fluido sin saltos bruscos
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      const pct = Math.round(eased * 100);

      if (progressTextRef.current) {
        progressTextRef.current.textContent = String(pct);
      }
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `translate3d(${(eased - 1) * 100}%, 0, 0)`;
      }

      if (t < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        switchTimer = setTimeout(() => setPhase('welcome'), 500);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      if (switchTimer) clearTimeout(switchTimer);
    };
  }, []);

  useEffect(() => {
    if (phase === 'welcome') {
      const timer = setTimeout(() => setPhase('brand'), 3200);
      return () => clearTimeout(timer);
    }
    if (phase === 'brand') {
      const timer = setTimeout(() => finishSplash(), 2600);
      return () => clearTimeout(timer);
    }
  }, [phase, finishSplash]);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        finishSplash();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [finishSplash]);

  const isExiting = phase === 'exiting';

  return (
    <div
      className={`fixed inset-0 z-[9999] flex items-center justify-center ${
        isExiting ? 'pointer-events-none' : ''
      }`}
      aria-label="Pantalla de bienvenida"
    >
      {/* Fondo y resplandores ambientales que se desvanecen al salir */}
      <div
        className={`absolute inset-0 bg-[#020917] transition-opacity duration-900 ease-in-out ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden">
          <div className="absolute -top-32 -left-32 w-[420px] h-[420px] rounded-full bg-[#38bdf8]/12 blur-[130px]" />
          <div className="absolute -bottom-32 -right-32 w-[460px] h-[460px] rounded-full bg-[#2563eb]/15 blur-[140px]" />
        </div>
      </div>

      {/* Contenedor central */}
      <div className="relative z-10 flex flex-col items-center justify-center px-6 text-center w-full max-w-lg">
        {/* FASE 1: Contador y barra de progreso (GPU-accelerated sin re-renders) */}
        {phase === 'loading' && (
          <div className="w-full max-w-[320px] flex flex-col items-center splash-stage-enter">
            <div className="flex items-baseline justify-center mb-4 font-['Outfit',sans-serif] select-none">
              <span
                ref={progressTextRef}
                className="text-5xl sm:text-6xl font-extrabold tracking-tight text-white font-mono tabular-nums"
              >
                0
              </span>
              <span className="text-2xl sm:text-3xl font-bold text-[#38bdf8] ml-1 drop-shadow-[0_0_12px_rgba(56,189,248,0.65)]">
                %
              </span>
            </div>

            <div className="w-full h-2.5 rounded-full bg-[#0d1930]/90 border border-[#38bdf8]/25 p-[2px] shadow-[0_0_20px_rgba(2,7,22,0.8)] overflow-hidden">
              <div
                ref={progressBarRef}
                className="w-full h-full rounded-full relative will-change-transform"
                style={{
                  transform: 'translate3d(-100%, 0, 0)',
                  background: 'linear-gradient(90deg, #2563eb 0%, #38bdf8 65%, #00f0ff 100%)',
                  boxShadow: '0 0 14px rgba(56, 189, 248, 0.7)',
                }}
              >
                <span className="absolute right-0 top-1/2 -translate-y-1/2 w-2 h-2 rounded-full bg-white shadow-[0_0_10px_#ffffff,0_0_16px_#00f0ff]" />
              </div>
            </div>
          </div>
        )}

        {/* FASE 2: Mensaje de bienvenida + Iconos flotantes desde los lados */}
        {phase === 'welcome' && (
          <>
            <SplashTechLayer icons={welcomeTechIcons} />

            <div className="splash-stage-enter relative z-10">
              <p className="text-2xl sm:text-4xl font-light text-[#cbd5e1] tracking-tight">
                Bienvenido a{' '}
                <span className="font-['Outfit',sans-serif] font-extrabold text-[#38bdf8] lp-curved-highlight drop-shadow-[0_0_24px_rgba(56,189,248,0.5)]">
                  mi portafolio
                  <svg
                    className="lp-curved-underline splash-draw-underline"
                    viewBox="0 0 160 12"
                    fill="none"
                    aria-hidden="true"
                    preserveAspectRatio="none"
                  >
                    <path d="M4 8.5C45 3 115 3 156 6.5" pathLength="1" />
                  </svg>
                </span>
              </p>
            </div>
          </>
        )}

        {/* FASE 3: Marca personal <JesúsN> + Otras tecnologías + Transición al Header */}
        {(phase === 'brand' || phase === 'exiting') && (
          <>
            <SplashTechLayer icons={brandTechIcons} exiting={isExiting} />

            <div
              ref={brandRef}
              className="relative z-20 will-change-transform"
              style={{
                transform: brandTransform,
                transformOrigin: 'center center',
                transition: 'transform 950ms cubic-bezier(0.2, 0.8, 0.2, 1)',
              }}
            >
              <div className="splash-brand-enter flex items-center gap-4 select-none text-left">
                <img
                  src={logoJn}
                  alt="Logo JN"
                  decoding="sync"
                  className="w-14 h-14 sm:w-16 sm:h-16 shrink-0 drop-shadow-[0_0_24px_rgba(56,189,248,0.45)]"
                />
                <div className="leading-tight">
                  <div className="font-['Outfit',sans-serif] text-xl sm:text-2xl font-extrabold tracking-wide text-white uppercase drop-shadow-[0_0_18px_rgba(56,189,248,0.3)]">
                    Jesús Navarrete
                  </div>
                  <div className="text-sm sm:text-base font-semibold text-[#38bdf8]">
                    Desarrollador Full Stack
                  </div>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Botón discreto para saltar */}
      <button
        type="button"
        onClick={finishSplash}
        className={`absolute bottom-6 right-6 z-20 text-xs font-mono text-[#94a3b8] hover:text-[#38bdf8] border border-[#38bdf8]/20 hover:border-[#38bdf8]/50 bg-[#0d1930]/60 backdrop-blur-md px-3.5 py-1.5 rounded-full transition-all cursor-pointer ${
          isExiting ? 'opacity-0' : 'opacity-100'
        }`}
      >
        Saltar
      </button>
    </div>
  );
};
