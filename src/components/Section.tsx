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
    <section className="relative py-20 md:py-24" id={anchor}>
      {/* Background pattern */}
      <div className="absolute inset-0 map-grid opacity-5"></div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        {/* Section Header */}
        <div className="mb-16 text-center">
          <div className="inline-block">
            <h2 className="text-4xl font-bold text-[#FF851B] uppercase md:text-5xl tracking-wider mb-4">
              {title}
            </h2>
            <div className="flex items-center justify-center space-x-4">
              <div className="w-16 h-1 bg-gradient-to-r from-transparent to-[#FF851B]"></div>
              <div className="w-3 h-3 bg-[#FF851B] transform rotate-45"></div>
              <div className="w-16 h-1 bg-gradient-to-l from-transparent to-[#FF851B]"></div>
            </div>
          </div>
        </div>

        {/* Content */}
        <div className="relative">
          {imageSrc ? (
            // Layout with image - modern side by side
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              {/* Image/Map Placeholder */}
              <div
                className={`order-${index % 2 === 0 ? "1" : "2"} lg:order-${index % 2 === 0 ? "1" : "2"}`}
              >
                <div className="relative group">
                  <div className="map-placeholder h-80 w-full relative overflow-hidden">
                    <img
                      src={imageSrc}
                      alt={title}
                      className="absolute inset-0 w-full h-full object-cover opacity-80"
                    />
                    <div className="absolute inset-0 bg-gradient-to-br from-black/20 to-transparent"></div>

                    {/* Map overlay effect */}
                    {/* <div className="absolute inset-0 bg-gradient-to-br from-transparent via-[#FF851B]/10 to-[#FF851B]/20"></div> */}

                    {/* Tech overlay */}
                    <div className="absolute bottom-2 right-2 bg-black/80 px-3 py-1 border border-[#FF851B]/30">
                      <span className="text-[#FF851B] text-xs font-mono tracking-wider">
                      <a href="https://unsplash.com/@glenncarstenspeters?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Glenn Carstens-Peters</a> - <a href="https://unsplash.com/photos/person-writing-on-white-paper-ZWD3Dx6aUJg?utm_content=creditCopyText&utm_medium=referral&utm_source=unsplash">Unsplash</a>
      
                      </span>
                    </div>
                  </div>

                  {/* Floating elements */}
                  <div className="absolute -top-4 -right-4 w-8 h-8 bg-[#FF851B] transform rotate-45 opacity-60"></div>
                  <div className="absolute -bottom-4 -left-4 w-6 h-6 border border-[#FF851B] transform rotate-12 opacity-40"></div>
                </div>
              </div>

              {/* Content */}
              <div
                className={`order-${index % 2 === 0 ? "2" : "1"} lg:order-${index % 2 === 0 ? "2" : "1"}`}
              >
                <div className="modern-card p-8 relative">
                  <div className="space-y-6">
                    <p className="text-white text-lg leading-relaxed font-light">
                      {content}
                    </p>

                    {/* Tech tags */}
                    <div className="flex flex-wrap gap-2 pt-4">
                      {title === "Sobre Mim" &&
                        ["Full-Stack", "GIS", "React", "Python"].map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 bg-[#FF851B]/20 border border-[#FF851B]/30 text-[#FF851B] text-sm font-mono uppercase tracking-wider"
                          >
                            {tag}
                          </span>
                        ))}
                      {title === "Experiência" &&
                        ["PostGIS", "Leaflet", "MapBox", "Node.js"].map(
                          (tag) => (
                            <span
                              key={tag}
                              className="px-3 py-1 bg-[#FF851B]/20 border border-[#FF851B]/30 text-[#FF851B] text-sm font-mono uppercase tracking-wider"
                            >
                              {tag}
                            </span>
                          )
                        )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            // Default layout without image
            <div className="max-w-4xl mx-auto">
              <div className="modern-card p-8 relative">
                <div className="space-y-6">
                  <p className="text-white text-lg leading-relaxed font-light">
                    {content}
                  </p>

                  {/* Tech tags */}
                  <div className="flex flex-wrap gap-2 pt-4">
                    {title === "Sobre Mim" &&
                      ["Full-Stack", "GIS", "React", "Python"].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-[#FF851B]/20 border border-[#FF851B]/30 text-[#FF851B] text-sm font-mono uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                    {title === "Experiência" &&
                      ["PostGIS", "Leaflet", "MapBox", "Node.js"].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1 bg-[#FF851B]/20 border border-[#FF851B]/30 text-[#FF851B] text-sm font-mono uppercase tracking-wider"
                        >
                          {tag}
                        </span>
                      ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
};

export default Section;
