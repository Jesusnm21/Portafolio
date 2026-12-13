/**
 * Desplaza suavemente hacia una sección sin agregar #hash a la URL del navegador.
 */
export const scrollToSection = (sectionId, event) => {
  if (event) event.preventDefault();
  if (sectionId === 'inicio') {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    return;
  }
  const el = document.getElementById(sectionId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth' });
  }
};
