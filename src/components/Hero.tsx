const Hero = () => (
  <section className="relative py-8 md:py-16">
    <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-8">
      <div className="space-y-6">
        <h1 className="text-4xl leading-tight font-bold text-[#FF851B] uppercase md:text-5xl lg:text-6xl">
          Desenvolvimento Full-Stack
          <span className="mt-2 block text-2xl font-light text-white normal-case md:text-3xl lg:text-4xl">
            com Rafael Olivares
          </span>
        </h1>

        <p className="mx-auto max-w-2xl text-lg leading-relaxed text-white/80 md:text-xl">
          Soluções tecnológicas inovadoras para análise geoespacial,
          desenvolvimento web e aplicações de mapeamento.
        </p>

        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <a
            href="#contato"
            className="rounded-full bg-[#FF851B] px-8 py-3 font-medium tracking-wide text-black uppercase shadow-lg transition-colors duration-200 hover:bg-white hover:shadow-xl"
          >
            Entre em contato
          </a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
