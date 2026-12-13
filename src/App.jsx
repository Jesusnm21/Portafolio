import { useEffect, useState } from 'react';
import { SplashScreen } from './components/SplashScreen';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Experience } from './components/Experience';
import { Projects } from './components/Projects';
import { ProjectDetail } from './components/ProjectDetail';
import { Education } from './components/Education';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { scrollToSection } from './utils/scrollToSection';

function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [selectedProject, setSelectedProject] = useState(null);
  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('portfolio-theme') || 'dark';
    }
    return 'dark';
  });

  useEffect(() => {
    if ('scrollRestoration' in window.history) {
      window.history.scrollRestoration = 'manual';
    }
    if (window.location.hash) {
      window.history.replaceState(null, '', window.location.pathname + window.location.search);
    }
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo({ top: 0, behavior: 'instant' });
    document.documentElement.style.scrollBehavior = '';
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('portfolio-theme', theme);
  }, [theme]);

  const toggleTheme = (e) => {
    const nextTheme = theme === 'dark' ? 'light' : 'dark';

    if (!document.startViewTransition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setTheme(nextTheme);
      return;
    }

    const rect = e?.currentTarget?.getBoundingClientRect();
    const x = rect ? rect.left + rect.width / 2 : window.innerWidth - 48;
    const y = rect ? rect.top + rect.height / 2 : 36;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y)
    );

    const transition = document.startViewTransition(() => {
      document.documentElement.setAttribute('data-theme', nextTheme);
      setTheme(nextTheme);
    });

    transition.ready.then(() => {
      document.documentElement.animate(
        {
          clipPath: [
            `circle(0px at ${x}px ${y}px)`,
            `circle(${endRadius}px at ${x}px ${y}px)`,
          ],
        },
        {
          duration: 620,
          easing: 'cubic-bezier(0.22, 1, 0.36, 1)',
          pseudoElement: '::view-transition-new(root)',
        }
      );
    });
  };

  // Lógica global para animaciones de construcción al hacer scroll
  useEffect(() => {
    const selector = '.anim-up, .anim-down, .anim-left, .anim-right, .anim-tl, .anim-tr, .anim-bl, .anim-br, .anim-zoom';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    const observeAll = () => {
      document.querySelectorAll(selector).forEach((el) => {
        if (!el.classList.contains('is-visible')) {
          observer.observe(el);
        }
      });
    };

    observeAll();

    // Observa elementos nuevos cuando cambian filtros en Skills o Projects
    const mutationObserver = new MutationObserver(() => observeAll());
    mutationObserver.observe(document.body, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [selectedProject]);

  const handleBackToProjects = () => {
    setSelectedProject(null);
    requestAnimationFrame(() => {
      const el = document.getElementById('proyectos');
      if (el) {
        const prevBehavior = document.documentElement.style.scrollBehavior;
        document.documentElement.style.scrollBehavior = 'auto';
        const y = el.getBoundingClientRect().top + window.scrollY - 84;
        window.scrollTo({ top: y, behavior: 'instant' });
        document.documentElement.style.scrollBehavior = prevBehavior;
      }
    });
  };

  const handleNavClick = (sectionId) => {
    if (selectedProject) {
      setSelectedProject(null);
      if (sectionId) {
        requestAnimationFrame(() => scrollToSection(sectionId));
      }
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      {showSplash && <SplashScreen onComplete={() => setShowSplash(false)} />}
      <Navbar
        hideBrand={showSplash}
        onNavigate={handleNavClick}
        theme={theme}
        onToggleTheme={toggleTheme}
        isProjectDetail={Boolean(selectedProject)}
      />

      {selectedProject ? (
        <ProjectDetail
          key={selectedProject.id}
          project={selectedProject}
          onBack={handleBackToProjects}
          onSelectProject={setSelectedProject}
        />
      ) : (
        <>
          <Hero isReady={!showSplash} />
          <About />
          <Skills />
          <Experience />
          <Projects onSelectProject={setSelectedProject} />
          <Education />
          <Contact />
        </>
      )}

      <Footer />
    </div>
  );
}

export default App;
