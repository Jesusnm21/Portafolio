import { useTypewriter } from '../hooks/useTypewriter';
import { scrollToSection } from '../utils/scrollToSection';
import HeroImage from '../assets/hero-image.webp';

// Arreglo de tecnologías para la órbita externa (16 elementos)
const outerIcons = [
  { name: 'Kali Linux', url: 'https://freepngimg.com/save/68988-kali-android-linux-free-clipart-hq/512x512' },
  { name: 'JavaScript', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg' },
  { name: 'Python', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg' },
  { name: 'HTML', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg' },
  { name: 'CSS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg' },
  { name: 'React', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg' },
  { name: 'Node.js', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg' },
  { name: 'Docker', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg' },
  { name: 'MySQL', url: 'https://cdn.simpleicons.org/mysql/38BDF8' },
  { name: 'MongoDB', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'AWS', url: 'https://img.icons8.com/color/96/amazon-web-services.png' },
  { name: 'Git', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg' },
  { name: 'Figma', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/figma/figma-original.svg' },
  { name: 'Linux', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/linux/linux-original.svg' },
  { name: 'Windows', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/windows8/windows8-original.svg' },
  { name: 'Arduino', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/arduino/arduino-original.svg' },
  { name: 'Firebase', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/firebase/firebase-original.svg' }
];

// Arreglo de tecnologías para la órbita interna (12 elementos)
const innerIcons = [
  { name: 'PHP', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/php/php-original.svg' },
  { name: 'Tailwind', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/tailwindcss/tailwindcss-original.svg' },
  { name: 'Spring', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/spring/spring-original.svg' },
  { name: 'Flask', url: 'https://res.cloudinary.com/dqvwhtmxh/image/upload//nimblechapps-new-site/flask-web-development.webp' },
  { name: 'Flutter', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/flutter/flutter-original.svg' },
  { name: 'Kotlin', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/kotlin/kotlin-original.svg' },
  { name: 'Insomnia', url: 'https://images.seeklogo.com/logo-png/39/2/insomnia-logo-png_seeklogo-398689.png' },
  { name: 'Gemini API', url: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/gemini-color.png' },
  { name: 'ChatGPT API', url: 'https://pngimg.com/uploads/chatgpt/chatgpt_PNG5.png' },
  { name: 'Ollama', url: 'https://raw.githubusercontent.com/lobehub/lobe-icons/refs/heads/master/packages/static-png/dark/ollama.png' },
];

// Direcciones variadas de entrada para la animación de construcción de las órbitas
const flyDirections = [
  { x: '-220px', y: '-160px' },
  { x: '220px', y: '-140px' },
  { x: '260px', y: '40px' },
  { x: '200px', y: '200px' },
  { x: '-40px', y: '240px' },
  { x: '-240px', y: '180px' },
  { x: '-260px', y: '-20px' },
  { x: '40px', y: '-240px' },
];

export const Hero = ({ isReady = true }) => {
  const words = ["Jesús Navarrete", "Dev Full Stack", "Ing. en Sistemas", "Especialista IA"];
  const typewrittenText = useTypewriter(words);

  return (
    <main id="inicio" className="section-hero w-full min-h-screen flex items-center pt-20 pb-8 lg:pt-20 lg:pb-6 relative overflow-hidden">
      <div className="max-w-7xl mx-auto w-full px-6 sm:px-10 grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10 items-center">
      
        {/* SECCIÓN IZQUIERDA: Textos */}
        <div className="space-y-3 z-10 relative">
          <div className="lp-eyebrow anim-left delay-1 !mb-2">Full Stack · Integración IA · DevOps</div>
          
          <h1 className="text-[30px] sm:text-5xl xl:text-[54px] font-extrabold leading-[1.12] anim-left delay-2 text-white">
            Bienvenido a <br /> mi portafolio, soy <br />
            <span className="lp-curved-highlight lp-highlight-hero">
              {typewrittenText}
              <svg className="lp-curved-underline" viewBox="0 0 160 12" fill="none" aria-hidden="true" preserveAspectRatio="none">
                <path d="M4 8.5C45 3 115 3 156 6.5" />
              </svg>
            </span>
            <span className="text-[#38bdf8] animate-pulse ml-1">|</span>
          </h1>

          <p className="text-[#cbd5e1] leading-relaxed max-w-xl text-sm sm:text-base lg:text-[17px] anim-left delay-3 pt-1">
            Desarrollador de Software Full Stack con formación en Ingeniería en Sistemas Computacionales y experiencia en aplicaciones web, móviles y de escritorio. Especializado en Python, React, APIs REST e integración de Inteligencia Artificial.
          </p>
          
          <div className="flex space-x-3.5 pt-2 anim-up delay-4">
            <a href="https://www.linkedin.com/in/jesus-navarrete-martinez/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
            <a href="https://github.com/Jesusnm21" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><i className="fab fa-github"></i></a>
            <a href="https://www.facebook.com/share/1WHfGexh4X/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
            <a href="https://www.instagram.com/jesusnavarrete749?igsh=MXcycmgzaHE2eTY1Zg==" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
          </div>

          <div className="pt-3 flex flex-col xs:flex-row sm:flex-row flex-wrap items-stretch sm:items-center gap-3 sm:gap-4 anim-up delay-5">
            {/* Botón de CV actualizado a enlace */}
            <a 
              href="https://drive.google.com/uc?export=download&id=1qMOtyIlAlEyc0RoeFxqOg06ekI-gl2w8" 
              target="_blank" 
              rel="noopener noreferrer"
              className="btn-primary inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-sm sm:text-base"
            >
              <i className="fa-solid fa-download text-sm"></i>
              Descargar CV
            </a>
            <a 
              href="#proyectos"
              onClick={(e) => scrollToSection('proyectos', e)}
              className="btn-secondary inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm sm:text-base"
            >
              Ver Proyectos
              <i className="fa-solid fa-arrow-right text-xs text-[#38bdf8]"></i>
            </a>
          </div>
        </div>

        {/* SECCIÓN DERECHA: Animación de Órbitas e Imagen */}
        <div className="relative w-full max-w-[300px] sm:max-w-[430px] xl:max-w-[500px] mx-auto aspect-square flex items-center justify-center anim-zoom delay-3 mt-4 lg:mt-0">
          
          <div className="absolute z-0 w-[62%] h-[62%] bg-[#38bdf8]/20 rounded-full blur-[110px]"></div>

          {/* ÓRBITA EXTERNA (circunferencia exacta w-[82%] h-[82%] para centrar todos los iconos) */}
          <div className="orbit-outer absolute w-[82%] h-[82%] border border-[#38bdf8]/25 rounded-full border-dashed z-10">
            {outerIcons.map((icon, i) => {
              const angle = (i / outerIcons.length) * 360;
              const dir = flyDirections[i % flyDirections.length];
              const flyDelay = `${0.08 + i * 0.055}s`;
              return (
                <div key={icon.name} className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 sm:w-10 sm:h-10 pointer-events-auto">
                    <div className="w-full h-full" style={{ transform: `rotate(-${angle}deg)` }}>
                      <div className="w-full h-full icon-static">
                        <div
                          data-orbit-pill
                          className={`w-full h-full bg-[#0d1930]/90 backdrop-blur-md rounded-full p-1.5 sm:p-2 border border-[#38bdf8]/40 flex items-center justify-center shadow-[0_0_15px_rgba(56,189,248,0.2)] group ${
                            isReady ? 'orbit-icon-assemble' : 'opacity-0'
                          }`}
                          style={{
                            '--fly-x': dir.x,
                            '--fly-y': dir.y,
                            '--fly-delay': flyDelay,
                          }}
                          title={icon.name}
                        >
                          <img src={icon.url} alt={icon.name} className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ÓRBITA INTERNA */}
          <div className="orbit-inner absolute w-[55%] h-[55%] border border-[#38bdf8]/15 rounded-full border-dashed z-20">
            {innerIcons.map((icon, i) => {
              const angle = (i / innerIcons.length) * 360;
              const dir = flyDirections[(i + 3) % flyDirections.length];
              const flyDelay = `${0.25 + i * 0.065}s`;
              return (
                <div key={icon.name} className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
                  <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 sm:w-8 sm:h-8 pointer-events-auto">
                    <div className="w-full h-full" style={{ transform: `rotate(-${angle}deg)` }}>
                      <div className="w-full h-full icon-static-inner">
                        <div
                          data-orbit-pill
                          className={`w-full h-full bg-[#0d1930]/90 backdrop-blur-md rounded-full p-1 sm:p-1.5 border border-[#38bdf8]/25 flex items-center justify-center shadow-[0_0_12px_rgba(56,189,248,0.12)] group ${
                            isReady ? 'orbit-icon-assemble' : 'opacity-0'
                          }`}
                          style={{
                            '--fly-x': dir.x,
                            '--fly-y': dir.y,
                            '--fly-delay': flyDelay,
                          }}
                          title={icon.name}
                        >
                          {icon.url ? (
                            <img src={icon.url} alt={icon.name} className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                          ) : (
                            <span className="text-[6.5px] text-center font-bold text-[#38bdf8] leading-none whitespace-nowrap flex-1">{icon.text}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* IMAGEN CENTRAL */}
          <div className="absolute z-40 w-[65%] h-[75%] flex items-end justify-center float-hero rounded-b-full overflow-hidden border-b-2 border-[#38bdf8]/30">
            <img 
              src={HeroImage} 
              alt="Jesús Navarrete" 
              decoding="async"
              fetchPriority="high"
              className="w-[85%] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] relative translate-y-6" 
            />
          </div>

        </div>
      </div>
    </main>
  );
};