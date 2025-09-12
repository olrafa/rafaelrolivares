const Hero = () => (
  <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
    {/* Background Map Grid */}
    <div className="absolute inset-0 map-grid opacity-20"></div>

    {/* Floating geometric elements */}
    <div className="absolute top-20 left-10 w-32 h-32 border border-[#FF851B] opacity-20 transform rotate-45"></div>
    <div className="absolute bottom-20 right-10 w-24 h-24 border border-[#FF851B] opacity-20 transform rotate-12"></div>
    <div className="absolute top-1/2 left-1/4 w-16 h-16 border border-[#FF851B] opacity-30 transform rotate-45"></div>

    <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-8">
      <div className="space-y-8">
        {/* Welcome Message */}

        {/* Main Title with Angular Design */}
        <div className="relative">
          <h1 className="text-5xl leading-tight font-bold text-[#FF851B] uppercase md:text-6xl lg:text-7xl tracking-wider">
            <span className="block angular-border bg-gradient-to-r from-[#FF851B] to-[#ff9a3d] bg-clip-text text-transparent">
              Rafael Olivares
            </span>
            <span className="mt-4 block text-3xl font-light text-white normal-case md:text-4xl lg:text-5xl tracking-normal">
              Desenvolvedor Full-Stack & GIS
            </span>
          </h1>

          {/* Tech accent line */}
          <div className="absolute -bottom-4 left-1/2 transform -translate-x-1/2 w-32 h-1 bg-gradient-to-r from-transparent via-[#FF851B] to-transparent"></div>
        </div>

        {/* Subtitle with modern styling */}
        <div className="max-w-4xl mx-auto">
          <p className="text-xl leading-relaxed text-white/90 md:text-2xl font-light">
            Geógrafo e desenvolvedor especializado em
            <span className="text-[#FF851B] font-semibold"> GIS</span> e
            <span className="text-[#FF851B] font-semibold">
              {" "}
              dados espaciais
            </span>
          </p>
        </div>

        {/* Map Image Section */}
        <div className="mt-12 max-w-4xl mx-auto">
          <div className="relative overflow-hidden rounded-2xl border border-[#FF851B]/20 shadow-2xl">
            <img
              src="/src/assets/map-unsplash.jpg"
              alt="Aerial city map"
              className="w-full h-64 md:h-80 object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>
            <div className="absolute bottom-4 left-4 bg-black/80 px-4 py-2 rounded-lg border border-[#FF851B]/30">
              <span className="text-[#FF851B] text-sm font-mono uppercase tracking-wider">
                Visualização de Dados Espaciais
              </span>
            </div>
          </div>
        </div>

        {/* Tech Stack Visualization */}
        {/*         <div className="flex flex-wrap justify-center gap-4 mt-12">
          {["React", "Node.js", "Python", "FastAPI", "Prisma", "PostGIS", "Leaflet", "MapBox", "OpenLayers"].map(
            (tech, index) => (
              <div
                key={tech}
                className="px-4 py-2 bg-black/50 border border-[#FF851B]/30 text-[#FF851B] font-mono text-sm uppercase tracking-wider glow-effect"
              >
                {tech}
              </div>
            )
          )}
        </div> */}

        {/* CTA Button */}
        <div className="mt-12">
          <a
            href="#contato"
            className="btn-primary inline-block px-12 py-4 text-lg font-bold uppercase tracking-wider hover:transform hover:scale-105 transition-all duration-300"
          >
            Entre em Contato
          </a>
        </div>

        {/* Scroll indicator */}
        {/*         <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-6 h-10 border-2 border-[#FF851B] rounded-full flex justify-center">
            <div className="w-1 h-3 bg-[#FF851B] rounded-full mt-2 animate-pulse"></div>
          </div>
        </div> */}
      </div>
    </div>
  </section>
);

export default Hero;
