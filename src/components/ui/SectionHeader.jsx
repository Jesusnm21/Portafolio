/**
 * Resalta una palabra clave con subrayado curvo orgánico en cyan eléctrico.
 */
export const CurvedHighlight = ({ children }) => {
  return (
    <span className="lp-curved-highlight lp-highlight">
      {children}
      <svg
        className="lp-curved-underline"
        viewBox="0 0 160 12"
        fill="none"
        aria-hidden="true"
        preserveAspectRatio="none"
      >
        <path d="M4 8.5C45 3 115 3 156 6.5" />
      </svg>
    </span>
  );
};

/**
 * Cabecera estándar de sección con eyebrow flanqueado, título y subtítulo opcional.
 */
export const SectionHeader = ({ eyebrow, title, subtitle }) => {
  return (
    <div className="text-center mb-16 anim-up">
      {eyebrow && <div className="lp-eyebrow">{eyebrow}</div>}
      <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-white">
        {title}
      </h2>
      {subtitle && (
        <p className="text-[#94a3b8] max-w-2xl mx-auto mt-5 text-base md:text-lg leading-relaxed">
          {subtitle}
        </p>
      )}
    </div>
  );
};
