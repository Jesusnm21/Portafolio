const HUD_VARIANTS = {
  cyan: {
    border: 'rgba(0, 240, 255, 0.4)',
    glow: '0 0 18px rgba(0, 240, 255, 0.25)',
  },
  blue: {
    border: 'rgba(96, 165, 250, 0.4)',
    glow: '0 0 18px rgba(96, 165, 250, 0.25)',
  },
  teal: {
    border: 'rgba(45, 212, 191, 0.4)',
    glow: '0 0 18px rgba(45, 212, 191, 0.25)',
  },
  emerald: {
    border: 'rgba(52, 211, 153, 0.4)',
    glow: '0 0 18px rgba(52, 211, 153, 0.25)',
  },
};

export const HudIcon = ({ type = 'fullstack', variant = 'cyan' }) => {
  const palette = HUD_VARIANTS[variant] || HUD_VARIANTS.cyan;

  return (
    <div
      className="hud-icon-box"
      style={{
        borderColor: palette.border,
        boxShadow: palette.glow,
      }}
      aria-hidden="true"
    >
      {/* 1. Desarrollo Full Stack & Móvil: Ventana de código flotante + destellos + energía */}
      {type === 'fullstack' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          <defs>
            <linearGradient id="hudCodeGlow" x1="28" y1="38" x2="28" y2="49" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#00f0ff" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
            </linearGradient>
          </defs>

          {/* Destellos alrededor */}
          <circle className="hud-spark sp1" cx="10" cy="14" r="1.4" fill="#38bdf8" />
          <circle className="hud-spark sp2" cx="46" cy="13" r="1.5" fill="#00f0ff" />
          <circle className="hud-spark sp3" cx="45" cy="39" r="1.3" fill="#ffffff" />
          <circle className="hud-spark sp4" cx="11" cy="38" r="1.4" fill="#00f0ff" />

          <g className="hud-rocket-body">
            {/* Haz de energía inferior */}
            <path
              className="hud-rocket-flame"
              d="M22 39H34L31 48H25L22 39Z"
              fill="url(#hudCodeGlow)"
            />
            {/* Ventana de código / app */}
            <rect
              x="12"
              y="14"
              width="32"
              height="24"
              rx="4.5"
              fill="#00f0ff"
              fillOpacity="0.16"
              stroke="#00f0ff"
              strokeWidth="1.7"
              style={{ filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.5))' }}
            />
            {/* Barra superior de ventana */}
            <line x1="12" y1="20.5" x2="44" y2="20.5" stroke="#38bdf8" strokeWidth="1.2" strokeOpacity="0.55" />
            <circle cx="16.5" cy="17.2" r="1.1" fill="#ffffff" />
            <circle cx="20.5" cy="17.2" r="1.1" fill="#38bdf8" />
            {/* Símbolo < /> */}
            <path
              d="M22 25.5L18.5 29L22 32.5"
              stroke="#ffffff"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M34 25.5L37.5 29L34 32.5"
              stroke="#ffffff"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <line x1="29.5" y1="24.5" x2="26.5" y2="33.5" stroke="#00f0ff" strokeWidth="1.7" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {/* 2. Integración de IA: Núcleo neuronal + órbita giratoria + onda de pulso IA */}
      {type === 'ai' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          {/* Onda expansiva de inteligencia */}
          <circle
            className="hud-radar-ring"
            cx="28"
            cy="28"
            r="12"
            stroke="#60a5fa"
            strokeWidth="1.5"
          />
          {/* Anillo orbital exterior */}
          <circle
            cx="28"
            cy="28"
            r="19"
            fill="#60a5fa"
            fillOpacity="0.12"
            stroke="#60a5fa"
            strokeWidth="1.4"
            strokeDasharray="3 3"
          />
          {/* Arco orbital giratorio con nodo IA */}
          <g className="hud-radar-hand">
            <path
              d="M28 9A19 19 0 0 1 47 28"
              stroke="#93c5fd"
              strokeWidth="1.8"
              strokeLinecap="round"
              style={{ filter: 'drop-shadow(0 0 5px #60a5fa)' }}
            />
            <circle cx="28" cy="9" r="2.1" fill="#ffffff" />
          </g>
          {/* Chip / Núcleo neuronal central */}
          <rect
            x="20.5"
            y="20.5"
            width="15"
            height="15"
            rx="3.5"
            fill="#020617"
            stroke="#60a5fa"
            strokeWidth="1.7"
            style={{ filter: 'drop-shadow(0 0 5px rgba(96, 165, 250, 0.5))' }}
          />
          {/* Pines del procesador IA */}
          <line x1="25" y1="17" x2="25" y2="20.5" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="31" y1="17" x2="31" y2="20.5" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="25" y1="35.5" x2="25" y2="39" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="31" y1="35.5" x2="31" y2="39" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="17" y1="25" x2="20.5" y2="25" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="17" y1="31" x2="20.5" y2="31" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="35.5" y1="25" x2="39" y2="25" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          <line x1="35.5" y1="31" x2="39" y2="31" stroke="#93c5fd" strokeWidth="1.4" strokeLinecap="round" />
          {/* Chispa central IA */}
          <path
            d="M28 24L29.2 26.8L32 28L29.2 29.2L28 32L26.8 29.2L24 28L26.8 26.8L28 24Z"
            fill="#ffffff"
          />
        </svg>
      )}

      {/* 3. Infraestructura & DevOps: Clúster de contenedores y nube con flujo de datos */}
      {type === 'devops' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          {/* Onda central de sincronización */}
          <circle
            className="hud-net-wave"
            cx="28"
            cy="28"
            r="4"
            stroke="#2dd4bf"
            strokeWidth="1.4"
          />
          {/* Líneas de flujo de datos entre nube/orquestador y contenedores */}
          <line
            className="hud-net-line l1"
            x1="28"
            y1="17"
            x2="15"
            y2="37"
            stroke="#14b8a6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
          <line
            className="hud-net-line l2"
            x1="28"
            y1="17"
            x2="41"
            y2="37"
            stroke="#2dd4bf"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
          <line
            className="hud-net-line l3"
            x1="17"
            y1="40"
            x2="39"
            y2="40"
            stroke="#14b8a6"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeDasharray="4 3"
          />
          {/* Nodo superior: Servidor / Orquestador Cloud */}
          <g className="hud-net-node n1">
            <rect
              x="20"
              y="10"
              width="16"
              height="9"
              rx="2.5"
              fill="#2dd4bf"
              fillOpacity="0.22"
              stroke="#2dd4bf"
              strokeWidth="1.6"
              style={{ filter: 'drop-shadow(0 0 4px rgba(45, 212, 191, 0.5))' }}
            />
            <circle cx="24" cy="14.5" r="1.2" fill="#ffffff" />
            <line x1="27.5" y1="14.5" x2="32.5" y2="14.5" stroke="#2dd4bf" strokeWidth="1.3" strokeLinecap="round" />
          </g>
          {/* Contenedor inferior izquierdo */}
          <g className="hud-net-node n2">
            <rect
              x="9"
              y="35"
              width="13"
              height="10"
              rx="2.5"
              fill="#020617"
              stroke="#2dd4bf"
              strokeWidth="1.6"
              style={{ filter: 'drop-shadow(0 0 4px rgba(45, 212, 191, 0.45))' }}
            />
            <circle cx="13" cy="40" r="1.3" fill="#ffffff" />
            <line x1="16" y1="40" x2="19" y2="40" stroke="#14b8a6" strokeWidth="1.3" strokeLinecap="round" />
          </g>
          {/* Contenedor inferior derecho */}
          <g className="hud-net-node n3">
            <rect
              x="34"
              y="35"
              width="13"
              height="10"
              rx="2.5"
              fill="#020617"
              stroke="#2dd4bf"
              strokeWidth="1.6"
              style={{ filter: 'drop-shadow(0 0 4px rgba(45, 212, 191, 0.45))' }}
            />
            <circle cx="38" cy="40" r="1.3" fill="#ffffff" />
            <line x1="41" y1="40" x2="44" y2="40" stroke="#14b8a6" strokeWidth="1.3" strokeLinecap="round" />
          </g>
        </svg>
      )}

      {/* 4. Liderazgo Ágil & IoT: Módulo IoT / Sensores con escaneo láser vertical */}
      {type === 'iot' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          {/* Ondas de señal IoT */}
          <path
            d="M21 12.5C25 9.5 31 9.5 35 12.5"
            stroke="#6ee7b7"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeOpacity="0.7"
          />
          <path
            d="M24 15.5C26.5 13.8 29.5 13.8 32 15.5"
            stroke="#34d399"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          {/* Placa / Módulo IoT */}
          <rect
            x="16"
            y="19"
            width="24"
            height="22"
            rx="4"
            fill="rgba(52, 211, 153, 0.18)"
            stroke="#34d399"
            strokeWidth="1.7"
            style={{ filter: 'drop-shadow(0 0 5px rgba(52, 211, 153, 0.45))' }}
          />
          {/* Pines laterales */}
          <line x1="12" y1="25" x2="16" y2="25" stroke="#6ee7b7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="30" x2="16" y2="30" stroke="#6ee7b7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="12" y1="35" x2="16" y2="35" stroke="#6ee7b7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="25" x2="44" y2="25" stroke="#6ee7b7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="30" x2="44" y2="30" stroke="#6ee7b7" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="40" y1="35" x2="44" y2="35" stroke="#6ee7b7" strokeWidth="1.5" strokeLinecap="round" />
          {/* Núcleo interno del sensor */}
          <rect
            x="22"
            y="24"
            width="12"
            height="12"
            rx="2.5"
            fill="#064e3b"
            fillOpacity="0.8"
            stroke="#6ee7b7"
            strokeWidth="1.2"
            strokeOpacity="0.55"
          />
          <circle cx="28" cy="30" r="2" fill="#ffffff" />
          {/* Línea láser vertical */}
          <line
            className="hud-shield-laser"
            x1="18"
            y1="30"
            x2="38"
            y2="30"
            stroke="#6ee7b7"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      )}

      {/* 5. 13+ Proyectos Reales: Cohete HUD flotante con propulsión y destellos */}
      {type === 'projects' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          <defs>
            <linearGradient id="hudProjFlame" x1="28" y1="36" x2="28" y2="50" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#ffffff" />
              <stop offset="45%" stopColor="#00f0ff" />
              <stop offset="100%" stopColor="#00f0ff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <circle className="hud-spark sp1" cx="12" cy="18" r="1.4" fill="#38bdf8" />
          <circle className="hud-spark sp2" cx="44" cy="14" r="1.6" fill="#00f0ff" />
          <circle className="hud-spark sp3" cx="43" cy="34" r="1.2" fill="#ffffff" />
          <circle className="hud-spark sp4" cx="13" cy="36" r="1.5" fill="#00f0ff" />
          <g className="hud-rocket-body">
            <path className="hud-rocket-flame" d="M24 37C24 41.5 26 47 28 49C30 47 32 41.5 32 37H24Z" fill="url(#hudProjFlame)" />
            <path d="M21 29L15 35L21 36V29Z" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M35 29L41 35L35 36V29Z" fill="#38bdf8" fillOpacity="0.28" stroke="#38bdf8" strokeWidth="1.5" strokeLinejoin="round" />
            <path d="M28 8C23 13 21 21 21 34H35C35 21 33 13 28 8Z" fill="#00f0ff" fillOpacity="0.18" stroke="#00f0ff" strokeWidth="1.7" strokeLinejoin="round" style={{ filter: 'drop-shadow(0 0 5px rgba(0, 240, 255, 0.55))' }} />
            <circle cx="28" cy="22" r="4.2" fill="#020617" stroke="#38bdf8" strokeWidth="1.5" />
            <circle cx="28" cy="22" r="1.5" fill="#ffffff" />
          </g>
        </svg>
      )}

      {/* 6. 2 - 6 Liderazgo Ágil: Nodos de equipo conectados con flujo */}
      {type === 'team' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          <circle className="hud-net-wave" cx="28" cy="29" r="4" stroke="#2dd4bf" strokeWidth="1.4" />
          <line className="hud-net-line l1" x1="28" y1="15" x2="15" y2="39" stroke="#14b8a6" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 3" />
          <line className="hud-net-line l2" x1="28" y1="15" x2="41" y2="39" stroke="#2dd4bf" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 3" />
          <line className="hud-net-line l3" x1="15" y1="39" x2="41" y2="39" stroke="#14b8a6" strokeWidth="1.6" strokeLinecap="round" strokeDasharray="4 3" />
          <g className="hud-net-node n1">
            <circle cx="28" cy="14" r="5" fill="#2dd4bf" fillOpacity="0.24" stroke="#2dd4bf" strokeWidth="1.6" style={{ filter: 'drop-shadow(0 0 4px rgba(45, 212, 191, 0.5))' }} />
            <circle cx="28" cy="14" r="1.7" fill="#ffffff" />
          </g>
          <g className="hud-net-node n2">
            <circle cx="15" cy="39" r="4.6" fill="#020617" stroke="#2dd4bf" strokeWidth="1.6" />
            <circle cx="15" cy="39" r="1.5" fill="#ffffff" />
          </g>
          <g className="hud-net-node n3">
            <circle cx="41" cy="39" r="4.6" fill="#020617" stroke="#2dd4bf" strokeWidth="1.6" />
            <circle cx="41" cy="39" r="1.5" fill="#ffffff" />
          </g>
        </svg>
      )}

      {/* 7. 2 Entornos Reales: Maletín / Entorno productivo con onda y órbita */}
      {type === 'work' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          <circle className="hud-radar-ring" cx="28" cy="28" r="12" stroke="#60a5fa" strokeWidth="1.5" />
          <g className="hud-radar-hand">
            <path d="M28 9A19 19 0 0 1 47 28" stroke="#93c5fd" strokeWidth="1.7" strokeLinecap="round" style={{ filter: 'drop-shadow(0 0 4px #60a5fa)' }} />
            <circle cx="28" cy="9" r="1.9" fill="#ffffff" />
          </g>
          <rect x="16" y="21" width="24" height="17" rx="3.5" fill="#60a5fa" fillOpacity="0.16" stroke="#60a5fa" strokeWidth="1.7" style={{ filter: 'drop-shadow(0 0 5px rgba(96, 165, 250, 0.45))' }} />
          <path d="M23 21V18.5C23 17.4 23.9 16.5 25 16.5H31C32.1 16.5 33 17.4 33 18.5V21" stroke="#93c5fd" strokeWidth="1.6" />
          <line x1="16" y1="28.5" x2="40" y2="28.5" stroke="#93c5fd" strokeWidth="1.3" strokeOpacity="0.6" />
          <circle cx="28" cy="28.5" r="2" fill="#ffffff" />
        </svg>
      )}

      {/* 8. 100% Disponibilidad: Energía / Rayo activo con escaneo láser */}
      {type === 'availability' && (
        <svg viewBox="0 0 56 56" width="32" height="32" fill="none">
          <circle cx="28" cy="28" r="18" fill="rgba(52, 211, 153, 0.16)" stroke="#34d399" strokeWidth="1.7" style={{ filter: 'drop-shadow(0 0 5px rgba(52, 211, 153, 0.45))' }} />
          <circle cx="28" cy="28" r="13" fill="#064e3b" fillOpacity="0.65" stroke="#6ee7b7" strokeWidth="1.1" strokeOpacity="0.45" />
          <path d="M30 16L21 29.5H27.5L26 40L35 26.5H28.5L30 16Z" fill="#34d399" fillOpacity="0.35" stroke="#ffffff" strokeWidth="1.5" strokeLinejoin="round" />
          <line className="hud-shield-laser" x1="15" y1="28" x2="41" y2="28" stroke="#6ee7b7" strokeWidth="1.8" strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};
