const Contact = () => {
  return (
    <section className="relative py-20 md:py-24" id="contato">
      {/* Background pattern */}
      <div className="absolute inset-0 map-grid opacity-5"></div>

      <div className="relative z-10 mx-auto max-w-4xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-block">
            <h2 className="text-4xl font-bold text-[#FF851B] uppercase md:text-5xl tracking-wider mb-4">
              Entre em Contato
            </h2>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-1 bg-gradient-to-r from-transparent to-[#FF851B]"></div>
              <div className="w-3 h-3 bg-[#FF851B] transform rotate-45"></div>
              <div className="w-16 h-1 bg-gradient-to-l from-transparent to-[#FF851B]"></div>
            </div>
          </div>
        </div>

        {/* Contact Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {/* Contact Info */}
          <div className="space-y-8">
            <div className="modern-card p-8">
              <h3 className="text-2xl font-bold text-[#FF851B] mb-6 uppercase tracking-wider">
                Vamos Conversar
              </h3>
              <p className="text-white/80 text-lg leading-relaxed mb-8">
                Pronto para transformar suas ideias em soluções tecnológicas
                inovadoras? Vamos discutir como posso ajudar com seu projeto GIS
                ou desenvolvimento web.
              </p>

              {/* Contact Methods */}
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#FF851B]/20 border border-[#FF851B]/30 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[#FF851B]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M20 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm uppercase tracking-wider">
                      Email
                    </p>
                    <a
                      href="mailto:rafael@rafaelolivares.com.br"
                      className="text-[#FF851B] font-semibold hover:text-white transition-colors duration-300"
                    >
                      rafael@rafaelolivares.com.br
                    </a>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-[#FF851B]/20 border border-[#FF851B]/30 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-[#FF851B]"
                      fill="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-white/60 text-sm uppercase tracking-wider">
                      Disponibilidade
                    </p>
                    <p className="text-white font-semibold">
                      Projetos Freelance
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Map Placeholder */}
          <div className="relative">
            <div className="map-placeholder h-96 w-full relative overflow-hidden">
              {/* Map visualization placeholder */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] flex items-center justify-center">
                <div className="text-center">
                  <div className="text-6xl mb-4 opacity-30">🗺️</div>
                  <p className="text-[#FF851B] font-mono uppercase tracking-wider text-sm">
                    Interactive Map Coming Soon
                  </p>
                </div>
              </div>

              {/* Map grid overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FF851B]/5 to-[#FF851B]/10"></div>

              {/* Tech overlay */}
              <div className="absolute top-4 left-4 bg-black/80 px-3 py-1 border border-[#FF851B]/30">
                <span className="text-[#FF851B] text-xs font-mono uppercase tracking-wider">
                  GIS Solutions
                </span>
              </div>

              {/* Coordinates display */}
              <div className="absolute bottom-4 right-4 bg-black/80 px-3 py-1 border border-[#FF851B]/30">
                <span className="text-[#FF851B] text-xs font-mono">
                  -23.5505° -46.6333°
                </span>
              </div>
            </div>

            {/* Floating elements */}
            <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#FF851B] transform rotate-45 opacity-60"></div>
            <div className="absolute -bottom-4 -left-4 w-6 h-6 border border-[#FF851B] transform rotate-12 opacity-40"></div>
          </div>
        </div>

        {/* CTA Section */}
        <div className="mt-16 text-center">
          <div className="modern-card p-8 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-[#FF851B] mb-4 uppercase tracking-wider">
              Pronto para Começar?
            </h3>
            <p className="text-white/80 mb-6">
              Vamos discutir como posso ajudar a transformar suas ideias em
              realidade
            </p>
            <a
              href="mailto:rafael@rafaelolivares.com.br"
              className="btn-primary inline-block px-8 py-3 text-lg font-bold uppercase tracking-wider hover:transform hover:scale-105 transition-all duration-300"
            >
              Enviar Mensagem
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
