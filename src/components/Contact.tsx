const Contact = () => {
  return (
    <section className="relative py-16 md:py-12" id="contato">
      <div className="relative z-10 mx-auto max-w-xl px-4 sm:px-8">
        <div className="mb-12 text-center">
          <h2 className="relative mb-4 text-3xl font-bold text-[#FF851B] uppercase md:text-4xl">
            Entre em contato
            <div className="absolute -bottom-2 left-1/2 h-1 w-16 -translate-x-1/2 transform rounded-full bg-white"></div>
          </h2>
        </div>

        <div className="flex justify-center"></div>
        <div className="text-center">
          <p className="text-white">
            <a
              href="mailto:rafael@rafaelolivares.com.br"
              className="font-semibold text-[#FF851B] hover:text-white hover:underline"
            >
              rafael@rafaelolivares.com.br
            </a>
          </p>
        </div>
      </div>
    </section>
  );
};

export default Contact;
