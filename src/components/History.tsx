import { HISTORY } from "../configs/history";

export type HistoryProps = {
  title: string;
  anchor: string;
};

const History = ({ title, anchor }: HistoryProps) => {
  const getTypeColor = (type: string) => {
    switch (type) {
      case "Tempo integral":
        return "bg-blue-500/20 border-blue-500/30 text-blue-400";
      case "Freelance":
        return "bg-green-500/20 border-green-500/30 text-green-400";
      case "Contract":
        return "bg-purple-500/20 border-purple-500/30 text-purple-400";
      case "Estudante":
        return "bg-yellow-500/20 border-yellow-500/30 text-yellow-400";
      default:
        return "bg-[#FF851B]/20 border-[#FF851B]/30 text-[#FF851B]";
    }
  };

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

        {/* Timeline */}
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-1/2 transform -translate-x-1/2 w-1 h-full bg-gradient-to-b from-[#FF851B]/30 via-[#FF851B]/20 to-[#FF851B]/30"></div>

          <div className="space-y-12">
            {HISTORY.map((project, index) => (
              <div
                key={`${project.company}-${project.years}`}
                className={`relative flex items-center ${
                  index % 2 === 0 ? "flex-row" : "flex-row-reverse"
                }`}
              >
                {/* Timeline dot */}
                <div className="absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-[#FF851B] rounded-full border-4 border-black z-10"></div>

                {/* Content card */}
                <div className={`w-5/12 ${index % 2 === 0 ? "pr-8" : "pl-8"}`}>
                  <div className="modern-card p-6 relative group hover:scale-105 transition-transform duration-300">
                    {/* Company logo placeholder */}
                    {project.img && (
                      <div className="mb-4">
                        <img
                          src={project.img}
                          alt={`${project.company} logo`}
                          className="h-12 w-auto object-contain opacity-80"
                        />
                      </div>
                    )}

                    {/* Company and years */}
                    <div className="flex items-center justify-between mb-3">
                      <h3 className="text-xl font-bold text-white group-hover:text-[#FF851B] transition-colors">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:underline"
                        >
                          {project.company}
                        </a>
                      </h3>
                      <span className="text-sm text-gray-400 font-mono">
                        {project.years}
                      </span>
                    </div>

                    {/* Role */}
                    <p className="text-[#FF851B] font-medium mb-3">
                      {project.role}
                    </p>

                    {/* Type badge */}
                    {project.type && (
                      <div className="mb-4">
                        <span
                          className={`px-3 py-1 text-xs font-mono uppercase tracking-wider border ${getTypeColor(project.type)}`}
                        >
                          {project.type}
                        </span>
                      </div>
                    )}

                    {/* Tech stack */}
                    {project.stack.length > 0 && (
                      <div className="flex flex-wrap gap-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-1 bg-gray-800/50 border border-gray-700 text-gray-300 text-xs font-mono rounded"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
