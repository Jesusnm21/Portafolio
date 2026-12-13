# Portafolio Web — Jesús Navarrete Martínez

Portafolio profesional interactivo desarrollado con **React**, **Vite** y **Tailwind CSS**, diseñado para presentar mi perfil como **Desarrollador Full Stack**, experiencia profesional, stack tecnológico, proyectos destacados y medios de contacto.

---

## Características principales

- **Pantalla de bienvenida animada (Splash Screen):** Secuencia de carga progresiva con animaciones de entrada y salida de tecnologías y transición fluida del logotipo hacia el header.
- **Tema Oscuro / Claro con View Transitions API:** Alternancia entre tema **Deep Navy + Electric Cyan** y tema claro mediante una transición circular fluida (`document.startViewTransition`).
- **Hero interactivo:** Órbita animada de tecnologías alrededor de la fotografía de perfil y acceso directo a CV y contacto.
- **Secciones modulares y responsivas:**
  - **Sobre mí:** Tarjetas con íconos SVG animados estilo HUD y resumen de perfil profesional.
  - **Habilidades:** Organización dinámica del stack tecnológico por categorías (Frontend, Backend, Cloud/DevOps, IA y Móvil).
  - **Experiencia:** Línea de tiempo interactiva con detalle de roles, fechas y tecnologías aplicadas.
  - **Proyectos:** Galería de proyectos con vista de detalle ([ProjectDetail](src/components/ProjectDetail.jsx)), galería de imágenes interactiva, puntos clave y stack utilizado.
  - **Educación y Contacto:** Formación académica, enlaces directos (WhatsApp, LinkedIn, GitHub) y formulario de contacto.
- **Diseño responsivo y navegación limpia:** Adaptado a dispositivos móviles y escritorio, con desplazamiento suave entre secciones sin ensuciar la URL con hashes.

---

## Stack Tecnológico

- **Frontend:** React 19, Vite 8, Tailwind CSS 4
- **Estilos e iconos:** CSS personalizado (`View Transitions`, animaciones `@keyframes`), SVG vectoriales
- **Calidad de código:** ESLint 10 (`eslint-plugin-react-hooks`, `eslint-plugin-react-refresh`)

---

## Instalación y ejecución local

1. **Clonar el repositorio:**
   ```bash
   git clone https://github.com/Jesusnm21/Portafolio.git
   cd Portafolio
   ```

2. **Instalar dependencias:**
   ```bash
   npm install
   ```

3. **Iniciar servidor de desarrollo:**
   ```bash
   npm run dev
   ```

4. **Generar build de producción:**
   ```bash
   npm run build
   ```

5. **Previsualizar el build localmente:**
   ```bash
   npm run preview
   ```

6. **Ejecutar linter:**
   ```bash
   npm run lint
   ```

---

## Despliegue en Netlify

El proyecto incluye el archivo [`netlify.toml`](netlify.toml) preconfigurado:

- **Build command:** `npm run build`
- **Publish directory:** `dist`
- **Redirects:** Redirección SPA (`/* -> /index.html` con estado `200`)

### Pasos para desplegar desde GitHub:
1. Inicia sesión en [Netlify](https://app.netlify.com/).
2. Haz clic en **Add new site** → **Import an existing project**.
3. Selecciona **GitHub** y elige el repositorio `Jesusnm21/Portafolio`.
4. Netlify detectará automáticamente `netlify.toml` (`npm run build` y `dist`).
5. Haz clic en **Deploy site**.

---

## Estructura del proyecto

```text
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── ui/               # Componentes reutilizables (HUD icons, tarjetas, headers)
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Education.jsx
│   │   ├── Experience.jsx
│   │   ├── Footer.jsx
│   │   ├── Hero.jsx
│   │   ├── Navbar.jsx
│   │   ├── ProjectDetail.jsx
│   │   ├── Projects.jsx
│   │   ├── Skills.jsx
│   │   └── SplashScreen.jsx
│   ├── data/
│   │   └── projectsData.js
│   ├── utils/
│   │   └── scrollToSection.js
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── netlify.toml
├── package.json
└── vite.config.js
```

---

## Autor

**Jesús Navarrete Martínez** — Desarrollador Full Stack  
- GitHub: [@Jesusnm21](https://github.com/Jesusnm21)
