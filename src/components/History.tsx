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
      case "Projeto":
        return "bg-green-500/20 border-green-500/30 text-green-400";
      case "Contrato":
        return "bg-purple-500/20 border-purple-500/30 text-purple-400";
      case "Estudante":
        return "bg-yellow-500/20 border-yellow-500/30 text-yellow-400";
      default:
        return "bg-[#FF851B]/20 border-[#FF851B]/30 text-[#FF851B]";
    }
  };

  const getLocationIcon = (location: string) => {
    switch (location) {
      case "BR":
        return "🇧🇷";
      case "NL":
        return "🇳🇱";
      case "Remote":
        return "🌍";
      default:
        return "📍";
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
        <div className="relative max-w-4xl mx-auto">
          {/* Timeline line */}
          <div className="absolute left-8 top-0 w-1 h-full bg-gradient-to-b from-[#FF851B]/30 via-[#FF851B]/20 to-[#FF851B]/30"></div>

          <div className="space-y-4">
            {HISTORY.map((project, index) => (
              <div
                key={`${project.company}-${project.years}`}
                className="relative"
              >
                {/* Timeline dot */}
                <div className="absolute left-6 w-3 h-3 bg-[#FF851B] rounded-full border-2 border-black z-10"></div>

                {/* Content card */}
                <div className="ml-14">
                  <div className="modern-card p-4 relative group hover:scale-102 transition-transform duration-300">
                    {/* Header row with logos, company, years, and type */}
                    <div className="flex items-start gap-3 mb-3">
                      {/* Logos container */}
                      <div className="flex items-center gap-2 flex-shrink-0">
                        {/* Company logo */}
                        {project.img && (
                          <img
                            src={project.img}
                            alt={`${project.company} logo`}
                            className="h-8 w-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                          />
                        )}
                        {/* Contractor logo */}
                        {project.contractor?.img && (
                          <img
                            src={project.contractor.img}
                            alt={`${project.contractor.name} logo`}
                            className="h-8 w-8 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                          />
                        )}
                      </div>

                      {/* Company info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1">
                          <div className="flex items-center gap-2">
                            {/* Company name or Company/Client */}
                            {project.contractor ? (
                              <div className="flex items-center gap-2">
                                <h3 className="text-lg font-bold text-white group-hover:text-[#FF851B] transition-colors">
                                  <a
                                    href={project.link}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="hover:underline"
                                  >
                                    {project.company}
                                  </a>
                                </h3>
                                <span className="text-gray-400 text-sm">/</span>
                                <a
                                  href={project.contractor.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="text-lg font-bold text-white hover:text-[#FF851B] hover:underline transition-colors"
                                >
                                  {project.contractor.name}
                                </a>
                              </div>
                            ) : (
                              <h3 className="text-lg font-bold text-white group-hover:text-[#FF851B] transition-colors">
                                <a
                                  href={project.link}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="hover:underline"
                                >
                                  {project.company}
                                </a>
                              </h3>
                            )}
                          </div>
                          <div className="flex items-center gap-2">
                            <span className="text-xs text-gray-400 font-mono">
                              {project.years}
                            </span>

                            {project.type && (
                              <span
                                className={`px-2 py-0.5 text-xs font-mono uppercase tracking-wider border ${getTypeColor(project.type)}`}
                              >
                                {project.type}
                              </span>
                            )}
                            <span className="text-sm">
                              {getLocationIcon(project.location)}
                            </span>
                          </div>
                        </div>

                        {/* Role */}
                        <p className="text-[#FF851B] font-medium text-sm mt-2">
                          {project.role}
                        </p>

                        {/* Description */}
                        {project.description && (
                          <p className="text-gray-300 text-xs mt-1">
                            {project.description}
                          </p>
                        )}
                      </div>
                    </div>

                    {/* Tech stack */}
                    {project.stack.length > 0 && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 bg-gray-800/50 border border-gray-700 text-gray-300 text-xs font-mono rounded"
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
