const Footer = () => {
  return (
    <footer className="w-full bg-black/90 backdrop-blur-md border-t border-[#FF851B]/20 py-4">
      <div className="w-full px-4 sm:px-8">
        <div className="text-center flex flex-col md:flex-row items-center justify-center md:items-end-safe gap-2">
          <p className="text-white/70 text-xs">
            Desenvolvido com <span className="text-[#FF851B]">Astro</span> e{" "}
            <span className="text-[#FF851B]">React</span>.
          </p>
          <p className="text-white/50 text-xs">
            Este site não utiliza cookies ou coleta dados pessoais
          </p>{" "}
          <p className="text-white/50 text-xs">
            Imagem:{" "}
            <a
              href="https://unsplash.com/@carlosaranda?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"
              className="text-[#FF851B]"
            >
              carlos aranda
            </a>{" "}
            via{" "}
            <a
              href="https://unsplash.com/photos/high-rise-buildings-during-daytime-qFIK_CPUwRI?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash"
              className="text-[#FF851B]"
            >
              Unsplash
            </a>
            .
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
