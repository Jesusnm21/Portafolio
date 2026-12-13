import { useState } from 'react';
import { SectionHeader, CurvedHighlight } from './ui/SectionHeader';

export const Contact = () => {
  const [status, setStatus] = useState(''); // '', 'loading', 'success', 'error'
  const [copied, setCopied] = useState(false);

  const email = 'jesusnmartinez3@gmail.com';

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('loading');

    const form = e.target;
    const formData = new FormData(form);

    try {
      const response = await fetch(`https://formsubmit.co/ajax/${email}`, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json',
        },
      });

      if (response.ok) {
        setStatus('success');
        form.reset();
        setTimeout(() => setStatus(''), 5000);
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="section-subtle-dark w-full py-24 relative z-10 overflow-hidden">
      <div className="pointer-events-none absolute -top-24 left-1/3 w-96 h-96 bg-[#38bdf8]/8 rounded-full blur-[140px]" />
      <div className="pointer-events-none absolute bottom-0 right-1/4 w-96 h-96 bg-[#2563eb]/12 rounded-full blur-[140px]" />

      <div className="max-w-7xl mx-auto px-6 sm:px-10 relative z-10">
        <SectionHeader
          eyebrow="Hablemos"
          title={<><CurvedHighlight>Contacto</CurvedHighlight></>}
          subtitle="¿Buscas un Desarrollador Full Stack con experiencia en Python, React, integración de IA y liderazgo ágil? Estoy listo para aportar valor en tu equipo."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-stretch">
          {/* Columna Izquierda: Información + Disponibilidad */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <h3 className="text-xl font-bold text-white mb-4 anim-left delay-1">
                Canales Directos
              </h3>

              {/* Email con botón copiar */}
              <div className="glass-card p-4 flex items-center justify-between gap-3 group anim-left delay-1">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="w-12 h-12 bg-[#38bdf8]/12 border border-[#38bdf8]/25 rounded-xl flex items-center justify-center text-[#38bdf8] shrink-0 group-hover:scale-105 transition-transform">
                    <i className="fa-regular fa-envelope text-xl"></i>
                  </div>
                  <div className="min-w-0">
                    <p className="text-[#94a3b8] text-xs font-mono">Email</p>
                    <a
                      href={`mailto:${email}`}
                      className="text-white font-medium text-sm sm:text-base hover:text-[#38bdf8] transition-colors truncate block"
                    >
                      {email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-[#030a18]/85 border border-[#38bdf8]/25 hover:border-[#38bdf8]/60 text-xs font-mono text-[#38bdf8] hover:text-white transition-all cursor-pointer"
                  title="Copiar correo"
                >
                  {copied ? (
                    <>
                      <i className="fa-solid fa-check mr-1 text-emerald-400"></i>
                      Copiado
                    </>
                  ) : (
                    <>
                      <i className="fa-regular fa-copy mr-1"></i>
                      Copiar
                    </>
                  )}
                </button>
              </div>

              {/* Teléfono / WhatsApp */}
              <div className="glass-card p-4 flex items-center justify-between gap-3 group anim-left delay-2">
                <a
                  href="tel:+525521136635"
                  className="flex items-center gap-4 min-w-0"
                >
                  <div className="w-12 h-12 bg-[#60a5fa]/12 border border-[#60a5fa]/25 rounded-xl flex items-center justify-center text-[#60a5fa] shrink-0 group-hover:scale-105 transition-transform">
                    <i className="fa-solid fa-phone text-lg"></i>
                  </div>
                  <div>
                    <p className="text-[#94a3b8] text-xs font-mono">Teléfono / WhatsApp</p>
                    <p className="text-white font-medium text-sm sm:text-base group-hover:text-[#38bdf8] transition-colors">
                      +52 55 21 13 66 35
                    </p>
                  </div>
                </a>
                <a
                  href="https://wa.me/525521136635?text=Hola%20Jes%C3%BAs%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20contactarte."
                  target="_blank"
                  rel="noopener noreferrer"
                  className="shrink-0 px-3 py-1.5 rounded-lg bg-emerald-500/12 border border-emerald-500/35 hover:border-emerald-400/70 text-xs font-mono text-emerald-400 hover:bg-emerald-500/20 transition-all inline-flex items-center gap-1.5"
                  title="Enviar mensaje por WhatsApp"
                >
                  <i className="fa-brands fa-whatsapp text-sm"></i>
                  <span>WhatsApp</span>
                </a>
              </div>

              {/* Ubicación */}
              <div className="glass-card p-4 flex items-center gap-4 group anim-left delay-3">
                <div className="w-12 h-12 bg-[#2dd4bf]/12 border border-[#2dd4bf]/25 rounded-xl flex items-center justify-center text-[#2dd4bf] shrink-0 group-hover:scale-105 transition-transform">
                  <i className="fa-solid fa-location-dot text-lg"></i>
                </div>
                <div>
                  <p className="text-[#94a3b8] text-xs font-mono">Ubicación</p>
                  <p className="text-white font-medium text-sm sm:text-base">
                    Jilotepec, Estado de México
                  </p>
                </div>
              </div>
            </div>

            {/* Redes Sociales */}
            <div className="anim-bl delay-3">
              <h3 className="text-sm font-mono uppercase tracking-wider text-[#94a3b8] mb-3">
                Redes y Código
              </h3>
              <div className="flex space-x-3">
                <a href="https://www.linkedin.com/in/jesus-navarrete-martinez/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="LinkedIn"><i className="fa-brands fa-linkedin-in"></i></a>
                <a href="https://github.com/Jesusnm21" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="GitHub"><i className="fa-brands fa-github"></i></a>
                <a href="https://wa.me/525521136635" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="WhatsApp"><i className="fa-brands fa-whatsapp"></i></a>
                <a href="https://www.facebook.com/share/1WHfGexh4X/" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Facebook"><i className="fab fa-facebook-f"></i></a>
                <a href="https://www.instagram.com/jesusnavarrete749?igsh=MXcycmgzaHE2eTY1Zg==" target="_blank" rel="noopener noreferrer" className="social-icon" aria-label="Instagram"><i className="fab fa-instagram"></i></a>
              </div>
            </div>

            {/* Banner de Disponibilidad */}
            <div className="glass-card border-emerald-400/30 p-6 relative overflow-hidden anim-bl delay-4">
              <div className="absolute -top-8 -right-8 w-28 h-28 bg-emerald-400/15 blur-[35px] rounded-full"></div>
              <h4 className="text-white font-bold mb-2 flex items-center gap-2.5">
                <span className="w-2.5 h-2.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.9)]"></span>
                Disponibilidad inmediata
              </h4>
              <p className="text-sm text-[#cbd5e1] leading-relaxed mb-4">
                En búsqueda activa de mi primera oportunidad laboral formal para aportar valor desde el día uno.
              </p>
              <div className="flex flex-wrap gap-2 mb-3">
                <span className="font-mono text-[11px] text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-lg">
                  Tiempo completo
                </span>
                <span className="font-mono text-[11px] text-[#38bdf8] bg-[#38bdf8]/10 border border-[#38bdf8]/25 px-2.5 py-1 rounded-lg">
                  Presencial / Híbrido / Remoto
                </span>
              </div>
              <p className="text-xs text-[#38bdf8] font-mono">
                <i className="fa-regular fa-clock mr-1.5"></i>
                Tiempo de respuesta: menos de 24 horas
              </p>
            </div>
          </div>

          {/* Columna Derecha: Formulario estilo ventana */}
          <div className="lg:col-span-7 anim-right delay-2">
            <div className="glass-card overflow-hidden h-full flex flex-col">
              {/* Barra superior */}
              <div data-always-dark className="flex items-center justify-between px-6 py-4 bg-[#030a18]/75 border-b border-[#38bdf8]/15">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400/80"></span>
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/80"></span>
                  <span className="ml-2 font-mono text-xs text-[#94a3b8]">mensaje_directo.form</span>
                </div>
                <span className="font-mono text-[11px] text-[#38bdf8]">AJAX Ready</span>
              </div>

              <div className="p-7 sm:p-10 flex-1">
                <h3 className="text-2xl font-extrabold text-white mb-2">Envíame un mensaje</h3>
                <p className="text-sm text-[#94a3b8] mb-7">
                  Cuéntame sobre la vacante, proyecto o entrevista y me pondré en contacto contigo a la brevedad.
                </p>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <input type="hidden" name="_subject" value="¡Nuevo mensaje desde tu Portafolio!" />
                  <input type="hidden" name="_template" value="table" />
                  <input type="text" name="_honey" style={{ display: 'none' }} tabIndex={-1} autoComplete="off" />

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#cbd5e1] mb-2">
                        Nombre completo
                      </label>
                      <input
                        type="text"
                        name="nombre"
                        required
                        placeholder="Tu nombre o empresa"
                        className="w-full bg-[#030a18]/80 border border-[#38bdf8]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8] transition-all placeholder:text-[#94a3b8]/50"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono uppercase tracking-wider text-[#cbd5e1] mb-2">
                        Email
                      </label>
                      <input
                        type="email"
                        name="email"
                        required
                        placeholder="tu@empresa.com"
                        className="w-full bg-[#030a18]/80 border border-[#38bdf8]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8] transition-all placeholder:text-[#94a3b8]/50"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#cbd5e1] mb-2">
                      Asunto
                    </label>
                    <input
                      type="text"
                      name="asunto"
                      required
                      placeholder="Entrevista / Propuesta laboral / Proyecto"
                      className="w-full bg-[#030a18]/80 border border-[#38bdf8]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8] transition-all placeholder:text-[#94a3b8]/50"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-mono uppercase tracking-wider text-[#cbd5e1] mb-2">
                      Mensaje
                    </label>
                    <textarea
                      name="mensaje"
                      required
                      rows="5"
                      placeholder="Escribe tu mensaje aquí..."
                      className="w-full bg-[#030a18]/80 border border-[#38bdf8]/20 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-[#38bdf8] focus:ring-1 focus:ring-[#38bdf8] transition-all placeholder:text-[#94a3b8]/50 resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    disabled={status === 'loading'}
                    data-keep-white
                    className={`w-full font-extrabold py-4 rounded-full transition-all flex items-center justify-center gap-2 cursor-pointer 
                      ${
                        status === 'success'
                          ? 'bg-emerald-500 text-white shadow-[0_6px_20px_rgba(16,185,129,0.4)]'
                          : status === 'error'
                          ? 'bg-rose-500 text-white shadow-[0_6px_20px_rgba(244,63,94,0.4)]'
                          : 'btn-primary'
                      } ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''}`}
                  >
                    {status === 'loading' ? (
                      <>
                        <i className="fa-solid fa-spinner animate-spin"></i> Enviando...
                      </>
                    ) : status === 'success' ? (
                      <>
                        <i className="fa-solid fa-check"></i> Mensaje Enviado
                      </>
                    ) : status === 'error' ? (
                      <>
                        <i className="fa-solid fa-xmark"></i> Error al enviar
                      </>
                    ) : (
                      <>
                        <i className="fa-regular fa-paper-plane"></i> Enviar Mensaje
                      </>
                    )}
                  </button>

                  {status === 'error' && (
                    <p className="text-xs text-rose-400 text-center font-mono">
                      No se pudo enviar automáticamente. Escríbeme directo a{' '}
                      <a href={`mailto:${email}`} className="underline text-[#38bdf8]">
                        {email}
                      </a>{' '}
                      o por{' '}
                      <a
                        href="https://wa.me/525521136635"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline text-emerald-400"
                      >
                        WhatsApp
                      </a>
                      .
                    </p>
                  )}
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
