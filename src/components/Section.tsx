import Contact from "./Contact";

export type SectionProps = {
  title: string;
  anchor: string;
  content?: string;
  imageSrc?: string;
  index?: number;
  type?: string;
  menu: string;
};

const Section = ({
  title,
  anchor,
  content,
  imageSrc,
  index = 0,
  type,
}: SectionProps) => {
  if (type === "contact") {
    return <Contact />;
  }

  // Default content section
  return (
    <section className="relative px-4 py-12 sm:px-8 md:py-16" id={anchor}>
      <div className="relative z-10 mx-auto max-w-6xl">
        <div className="mb-12 text-center">
          <h2 className="relative mb-4 text-3xl font-bold text-[#FF851B] uppercase md:text-4xl">
            {title}
            <div className="absolute -bottom-2 left-1/2 h-1 w-16 -translate-x-1/2 transform rounded-full bg-white"></div>
          </h2>
        </div>

        <div className="relative">
          {imageSrc ? (
            // Layout with image - side by side on desktop, stacked on mobile
            <div className="flex flex-col items-center gap-4 lg:flex-row lg:items-center">
              {/* Image */}
              <div className="order-1 lg:flex-[2]">
                <div className="relative">
                  <img
                    src={imageSrc}
                    alt={title}
                    className="h-auto w-full rounded-2xl object-cover shadow-lg"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="order-2 lg:flex-[3]">
                <div
                  className={`rounded-2xl p-6 md:p-8 ${"border border-[#FF851B]/20 bg-black/80 shadow-lg backdrop-blur-sm"}`}
                >
                  <p className="text-left text-base leading-relaxed font-light whitespace-pre-line text-white md:text-lg">
                    {content}
                  </p>
                </div>
              </div>
            </div>
          ) : (
            // Default layout without image
            <div
              className={`rounded-2xl p-6 md:p-8 ${"border border-[#FF851B]/20 bg-black/80 shadow-lg backdrop-blur-sm"}`}
            >
              <p className="text-left text-base leading-relaxed font-light whitespace-pre-line text-white md:text-lg">
                {content}
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Section;
