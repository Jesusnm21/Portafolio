import { HudIcon } from './HudIcon';

const ACCENT_STYLES = {
  cyan: {
    glow: 'group-hover:bg-[#00f0ff]/15',
    badge: 'text-[#38bdf8]/90 bg-[#38bdf8]/10 border-[#38bdf8]/25',
  },
  blue: {
    glow: 'group-hover:bg-[#60a5fa]/15',
    badge: 'text-[#93c5fd]/90 bg-[#60a5fa]/12 border-[#60a5fa]/25',
  },
  teal: {
    glow: 'group-hover:bg-[#2dd4bf]/15',
    badge: 'text-[#2dd4bf]/90 bg-[#2dd4bf]/10 border-[#2dd4bf]/25',
  },
  emerald: {
    glow: 'group-hover:bg-[#34d399]/15',
    badge: 'text-[#6ee7b7]/90 bg-[#34d399]/10 border-[#34d399]/25',
  },
};

export const FeatureCard = ({
  hudType = 'rocket',
  title,
  description,
  badge,
  tags = [],
  accent = 'cyan',
  delayClass = '',
}) => {
  const style = ACCENT_STYLES[accent] || ACCENT_STYLES.cyan;

  return (
    <div className={`feature-card p-6 flex flex-col relative overflow-hidden group ${delayClass}`}>
      {/* Resplandor sutil en la esquina superior derecha al hacer hover */}
      <div className={`pointer-events-none absolute -top-12 -right-12 w-32 h-32 rounded-full bg-transparent ${style.glow} blur-2xl transition-all duration-500`} />

      <div className="flex items-start justify-between gap-3 mb-3.5">
        <HudIcon type={hudType} variant={accent} />
        {badge && (
          <span className={`font-mono text-[11px] font-semibold tracking-wider border px-2.5 py-1 rounded-full ${style.badge}`}>
            {badge}
          </span>
        )}
      </div>

      <h4 className="text-lg font-bold text-white mb-2 group-hover:text-[#38bdf8] transition-colors duration-300">
        {title}
      </h4>
      <p className="text-sm text-[#94a3b8] leading-relaxed">
        {description}
      </p>

      {tags.length > 0 && (
        <div className="flex flex-wrap gap-1.5 mt-4 pt-3.5 border-t border-[#38bdf8]/15">
          {tags.map((tag, idx) => {
            const label = typeof tag === 'string' ? tag : tag.name;
            const iconUrl = typeof tag === 'object' ? tag.icon : null;
            const faIcon = typeof tag === 'object' ? tag.faIcon : null;

            return (
              <div
                key={label}
                style={{ transitionDelay: `${idx * 25}ms` }}
                className="group/pill inline-flex items-center gap-1.5 bg-[#030a18]/85 hover:bg-[#0c1a36] border border-[#38bdf8]/20 hover:border-[#38bdf8]/60 px-2 py-1 rounded-lg shadow-[0_2px_8px_rgba(2,7,22,0.45)] hover:shadow-[0_4px_14px_rgba(56,189,248,0.28)] hover:-translate-y-0.5 group-hover:border-[#38bdf8]/35 transition-all duration-300 cursor-default"
              >
                <span data-always-dark-pill className="w-5 h-5 rounded-md bg-[#0d1930] border border-[#38bdf8]/20 flex items-center justify-center shrink-0 group-hover/pill:border-[#38bdf8]/50 group-hover/pill:bg-[#38bdf8]/15 group-hover/pill:scale-110 transition-all duration-300">
                  {iconUrl ? (
                    <img
                      src={iconUrl}
                      alt={label}
                      className="w-3.5 h-3.5 object-contain"
                    />
                  ) : faIcon ? (
                    <i className={`fa-solid ${faIcon} text-[#38bdf8] text-[10px]`}></i>
                  ) : null}
                </span>
                <span className="text-[11px] font-mono font-medium text-[#cbd5e1] group-hover/pill:text-white transition-colors">
                  {label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};
