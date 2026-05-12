import { useState } from 'react';

export const Contact = () => {
  // Estado para manejar la animación del botón y el mensaje de éxito
  const [status, setStatus] = useState(''); // Puede ser '', 'loading', 'success' o 'error'

  const handleSubmit = async (e) => {
    e.preventDefault(); // Evita que la página se recargue o te saque de tu portafolio
    setStatus('loading');

    // Recolectamos los datos del formulario
    const form = e.target;
    const formData = new FormData(form);

    try {
      // Usamos el endpoint AJAX de FormSubmit (agregando /ajax/ antes del correo)
      const response = await fetch("https://formsubmit.co/ajax/jesusnmartinez3@gmail.com", {
        method: "POST",
        body: formData,
        headers: {
          'Accept': 'application/json'
        }
      });

      if (response.ok) {
        setStatus('success');
        form.reset(); // Limpiamos los campos del formulario
        
        // Regresamos el botón a la normalidad después de 5 segundos
        setTimeout(() => {
          setStatus('');
        }, 5000);
      } else {
        setStatus('error');
      }
    } catch (error) {
      setStatus('error');
    }
  };

  return (
    <section id="contacto" className="max-w-7xl mx-auto px-10 py-24 relative z-10">
      
      {/* Título de la sección */}
      <div className="text-center mb-16 anim-up">
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">Contacto</h2>
        <div className="w-16 h-1 bg-cyan-500 mx-auto mt-6 mb-6 rounded-full shadow-[0_0_10px_rgba(0,242,255,0.5)]"></div>
        <p className="text-gray-400 max-w-2xl mx-auto">
          ¿Tienes un proyecto en mente o quieres colaborar? No dudes en contactarme.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
        
        {/* Columna Izquierda: Información */}
        <div className="lg:col-span-5 space-y-8 anim-up delay-1">
          
          <div>
            <h3 className="text-xl font-bold text-white mb-6">Información de Contacto</h3>
            <div className="space-y-4">
              
              <div className="flex items-center gap-4 bg-[#161b22] border border-white/5 p-4 rounded-xl hover:border-cyan-500/30 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-cyan-400 shrink-0">
                  <i className="fa-regular fa-envelope text-xl"></i>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Email</p>
                  <p className="text-white font-medium">jesusnmartinez3@gmail.com</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#161b22] border border-white/5 p-4 rounded-xl hover:border-cyan-500/30 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-cyan-400 shrink-0">
                  <i className="fa-solid fa-phone text-lg"></i>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Teléfono</p>
                  <p className="text-white font-medium">+52 55 21 13 66 35</p>
                </div>
              </div>

              <div className="flex items-center gap-4 bg-[#161b22] border border-white/5 p-4 rounded-xl hover:border-cyan-500/30 transition-colors">
                <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-cyan-400 shrink-0">
                  <i className="fa-solid fa-location-dot text-lg"></i>
                </div>
                <div>
                  <p className="text-gray-400 text-sm">Ubicación</p>
                  <p className="text-white font-medium">Jilotepec, Estado de México</p>
                </div>
              </div>

            </div>
          </div>

          {/* Redes Sociales */}
          <div>
            <h3 className="text-lg font-bold text-white mb-4">Sígueme en redes sociales</h3>
            <div className="flex space-x-4">
              <a href="https://github.com/Jesusnm21" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fa-brands fa-github"></i></a>
              <a href="https://www.facebook.com/share/1WHfGexh4X/" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-facebook-f"></i></a>
              <a href="https://www.instagram.com/jesusnavarrete749?igsh=MXcycmgzaHE2eTY1Zg==" target="_blank" rel="noopener noreferrer" className="social-icon"><i className="fab fa-instagram"></i></a>
            </div>
          </div>

          {/* Banner de Disponibilidad */}
          <div className="bg-gradient-to-br from-[#161b22] to-[#0b0d14] border border-cyan-500/30 p-6 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/10 blur-[30px] rounded-full"></div>
            <h4 className="text-white font-bold mb-2 flex items-center gap-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              Disponibilidad
            </h4>
            <p className="text-sm text-gray-400 leading-relaxed mb-3">
              Actualmente disponible para proyectos freelance y oportunidades de colaboración tecnológica.
            </p>
            <p className="text-xs text-cyan-400 font-mono">Tiempo de respuesta: 24-48 horas</p>
          </div>

        </div>

        {/* Columna Derecha: Formulario con AJAX y React */}
        <div className="lg:col-span-7 anim-up delay-2">
          <div className="feature-card p-8 md:p-10 rounded-2xl h-full relative">
            <h3 className="text-2xl font-bold text-white mb-8">Envíame un mensaje</h3>
            
            {/* Cambiamos action y method por onSubmit */}
            <form onSubmit={handleSubmit} className="space-y-6">
              
              <input type="hidden" name="_subject" value="¡Nuevo mensaje desde tu Portafolio!" />
              <input type="hidden" name="_template" value="table" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Nombre completo</label>
                  <input 
                    type="text" 
                    name="nombre" 
                    required 
                    placeholder="Tu nombre" 
                    className="w-full bg-[#0b0d14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-400 mb-2">Email</label>
                  <input 
                    type="email" 
                    name="email" 
                    required 
                    placeholder="tu@email.com" 
                    className="w-full bg-[#0b0d14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Asunto</label>
                <input 
                  type="text" 
                  name="asunto" 
                  required 
                  placeholder="Asunto del mensaje" 
                  className="w-full bg-[#0b0d14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-400 mb-2">Mensaje</label>
                <textarea 
                  name="mensaje" 
                  required 
                  rows="5" 
                  placeholder="Escribe tu mensaje aquí..." 
                  className="w-full bg-[#0b0d14] border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 transition-all placeholder:text-gray-600 resize-none"
                ></textarea>
              </div>

              {/* Botón dinámico según el estado */}
              <button 
                type="submit" 
                disabled={status === 'loading'}
                className={`w-full font-bold py-4 rounded-xl transition-all flex items-center justify-center gap-2 
                  ${status === 'success' 
                    ? 'bg-green-500 text-white shadow-[0_0_15px_rgba(34,197,94,0.4)]' 
                    : status === 'error'
                    ? 'bg-red-500 text-white shadow-[0_0_15px_rgba(239,68,68,0.4)]'
                    : 'bg-cyan-500 hover:bg-cyan-400 text-black shadow-[0_0_15px_rgba(0,242,255,0.3)] hover:shadow-[0_0_25px_rgba(0,242,255,0.5)]'
                  } ${status === 'loading' ? 'opacity-70 cursor-not-allowed' : ''}`}
              >
                {status === 'loading' ? (
                  <><i className="fa-solid fa-spinner animate-spin"></i> Enviando...</>
                ) : status === 'success' ? (
                  <><i className="fa-solid fa-check"></i> Mensaje Enviado</>
                ) : status === 'error' ? (
                  <><i className="fa-solid fa-xmark"></i> Error al enviar</>
                ) : (
                  <><i className="fa-regular fa-paper-plane"></i> Enviar Mensaje</>
                )}
              </button>
            </form>
          </div>
        </div>

      </div>
    </section>
  );
};