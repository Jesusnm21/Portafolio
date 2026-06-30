import { useTypewriter } from '../hooks/useTypewriter';
import HeroImage from '../assets/hero-image.png'; // Asegúrate de tener tu imagen aquí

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
  { name: 'MySQL', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg' },
  { name: 'MongoDB', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg' },
  { name: 'AWS', url: 'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/amazonwebservices/amazonwebservices-original-wordmark.svg' },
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

export const Hero = () => {
  const words = ["Jesús", "Dev Web", "Dev Móvil", "Ing. DevOps"];
  const typewrittenText = useTypewriter(words);

  return (
    <main id="inicio" className="max-w-7xl mx-auto px-10 py-12 grid grid-cols-1 lg:grid-cols-2 gap-10 items-center min-h-[90vh]">
      
      {/* SECCIÓN IZQUIERDA: Textos */}
      <div className="space-y-3 z-10 relative">
        <h3 className="text-2xl font-light anim-right delay-1">Buen día,</h3>
        
        <h1 className="text-6xl md:text-5xl font-bold leading-tight anim-right delay-2">
          Bienvenido a <br /> mi portafolio, soy <br />
          <span className="text-cyan-400">{typewrittenText}</span>
          <span className="text-cyan-400 animate-pulse">|</span>
        </h1>

        <p className="text-gray-400 leading-relaxed max-w-xl text-lg anim-right delay-3">
          Desarrollador Full Stack con experiencia en la implementación de infraestructura moderna y soluciones impulsadas por IA para resolver problemas del mundo real.
        </p>
        
        <div className="flex space-x-4 pt-4 anim-up delay-4">
          <a href="https://github.com/Jesusnm21" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-github"></i></a>
          <a href="https://www.facebook.com/share/1WHfGexh4X/" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-facebook-f"></i></a>
          <a href="https://www.instagram.com/jesusnavarrete749?igsh=MXcycmgzaHE2eTY1Zg==" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-instagram"></i></a>
        </div>

        <div className="pt-6 anim-up delay-5">
          {/* Botón de CV actualizado a enlace */}
          <a 
            href="https://drive.google.com/uc?export=download&id=1h2Vf83BG7yPj6nEFL2TqyUhygovShRj9" 
            target="_blank" 
            rel="noopener noreferrer"
            className="inline-block bg-cyan-500 hover:bg-cyan-400 text-black px-10 py-4 rounded-full font-bold text-lg transition-all shadow-[0_0_20px_rgba(0,242,255,0.4)] hover:scale-105 active:scale-95"
          >
            Descargar CV
          </a>
        </div>
      </div>

      {/* SECCIÓN DERECHA: Animación de Órbitas e Imagen */}
      <div className="relative w-full aspect-square flex items-center justify-center anim-zoom delay-3 mt-10 lg:mt-0">
        
        <div className="absolute z-0 w-[60%] h-[60%] bg-cyan-500/20 rounded-full blur-[100px]"></div>

        {/* ÓRBITA EXTERNA */}
        <div className="orbit-outer absolute w-[85%] h-[80%] border border-cyan-500/20 rounded-full border-dashed z-10">
          {outerIcons.map((icon, i) => {
            const angle = (i / outerIcons.length) * 360; 
            return (
              <div key={icon.name} className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
                <div className="absolute top-0 left-1/2 -ml-5 -mt-5 w-10 h-10 pointer-events-auto">
                  <div className="w-full h-full" style={{ transform: `rotate(-${angle}deg)` }}>
                    <div className="w-full h-full bg-[#161b22] rounded-full p-2 border border-cyan-500/40 flex items-center justify-center icon-static shadow-[0_0_15px_rgba(0,242,255,0.15)] group" title={icon.name}>
                      <img src={icon.url} alt={icon.name} className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* ÓRBITA INTERNA */}
        <div className="orbit-inner absolute w-[55%] h-[55%] border border-white/10 rounded-full border-dashed z-20">
          {innerIcons.map((icon, i) => {
            const angle = (i / innerIcons.length) * 360;
            return (
              <div key={icon.name} className="absolute top-1/2 left-1/2 w-full h-full pointer-events-none" style={{ transform: `translate(-50%, -50%) rotate(${angle}deg)` }}>
                <div className="absolute top-0 left-1/2 -ml-4 -mt-4 w-8 h-8 pointer-events-auto">
                  <div className="w-full h-full" style={{ transform: `rotate(-${angle}deg)` }}>
                    <div className="w-full h-full bg-[#161b22] rounded-full p-1.5 border border-white/20 flex items-center justify-center icon-static-inner shadow-[0_0_10px_rgba(255,255,255,0.1)] group" title={icon.name}>
                      {icon.url ? (
                        <img src={icon.url} alt={icon.name} className="w-full h-full object-contain transition-transform group-hover:scale-110" />
                      ) : (
                        <span className="text-[6.5px] text-center font-bold text-cyan-400 leading-none whitespace-nowrap flex-1">{icon.text}</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* IMAGEN CENTRAL */}
        <div className="absolute z-40 w-[65%] h-[75%] flex items-end justify-center float-hero rounded-b-full overflow-hidden border-b-2 border-cyan-500/20">
          <img 
            src={HeroImage} 
            alt="Jesús Navarrete" 
            className="w-[85%] h-auto object-contain drop-shadow-[0_15px_30px_rgba(0,0,0,0.9)] relative translate-y-6" 
          />
        </div>

      </div>
    </main>
  );
};
