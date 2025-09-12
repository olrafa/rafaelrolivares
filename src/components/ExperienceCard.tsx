import type { Project } from "../configs/history";

type ExperienceCardProps = {
  project: Project;
};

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
    case "US":
      return "🇺🇸";
    case "Remote":
      return "🌍";
    default:
      return "📍";
  }
};

const ExperienceCard = ({ project }: ExperienceCardProps) => {
  return (
    <div className="relative">
      {/* Timeline dot - adjusted for mobile */}

      {/* Content card - reduced left margin on mobile */}
      <div>
        <div className="modern-card p-4 relative group hover:scale-102 transition-transform duration-300">
          {/* Mobile: simplified layout, Desktop: original layout */}
          <div className="block sm:hidden">
            {/* Mobile layout */}
            <div className="space-y-2">
              {/* Header with company info */}
              <div className="flex items-start justify-between gap-2">
                <div className="flex-1 min-w-0">
                  {/* Company name(s) - simplified for mobile */}
                  {project.contractor ? (
                    <div className="space-y-1">
                      <h3 className="text-base font-bold text-white leading-tight">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#FF851B] hover:underline transition-colors duration-200"
                        >
                          {project.company}
                        </a>
                      </h3>
                      <div className="flex items-center gap-2 text-sm">
                        <span className="text-gray-400">para</span>
                        <a
                          href={project.contractor.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="font-bold text-white hover:text-[#FF851B] hover:underline transition-colors duration-200"
                        >
                          {project.contractor.name}
                        </a>
                      </div>
                    </div>
                  ) : (
                    <h3 className="text-base font-bold text-white leading-tight">
                      <a
                        href={project.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-[#FF851B] hover:underline transition-colors duration-200"
                      >
                        {project.company}
                      </a>
                    </h3>
                  )}
                </div>

                {/* Logos - top right on mobile */}
                <div className="flex items-center gap-1.5 flex-shrink-0">
                  {project.img && (
                    <img
                      src={project.img}
                      alt={`${project.company} logo`}
                      className="h-6 w-6 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  )}
                  {project.contractor?.img && (
                    <img
                      src={project.contractor.img}
                      alt={`${project.contractor.name} logo`}
                      className="h-6 w-6 object-contain opacity-80 group-hover:opacity-100 transition-opacity"
                    />
                  )}
                </div>
              </div>

              {/* Role */}
              <p className="text-[#FF851B] font-medium text-sm">
                {project.role}
              </p>

              {/* Description */}
              {project.description && (
                <p className="text-gray-300 text-xs leading-relaxed">
                  {project.description}
                </p>
              )}

              {/* Metadata row */}
              <div className="flex flex-wrap items-center gap-2 pt-1">
                <span className="text-xs text-gray-400 font-mono">
                  {project.years}
                </span>

                {project.type && (
                  <span
                    className={`px-1.5 py-0.5 text-xs font-mono uppercase tracking-wider border rounded ${getTypeColor(project.type)}`}
                  >
                    {project.type}
                  </span>
                )}

                <span className="text-sm">
                  {getLocationIcon(project.location)}
                </span>
              </div>

              {/* Tech stack */}
              {project.stack.length > 0 && (
                <div className="flex flex-wrap gap-1 pt-1">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="px-1.5 py-0.5 bg-gray-800/50 border border-gray-700 text-gray-300 text-xs font-mono rounded"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Desktop layout - original */}
          <div className="hidden sm:block">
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
                        <h3 className="text-lg font-bold text-white">
                          <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-[#FF851B] hover:underline transition-colors duration-200"
                          >
                            {project.company}
                          </a>
                        </h3>
                        <span className="text-gray-400 text-sm">para</span>
                        <a
                          href={project.contractor.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-lg font-bold text-white hover:text-[#FF851B] hover:underline transition-colors duration-200"
                        >
                          {project.contractor.name}
                        </a>
                      </div>
                    ) : (
                      <h3 className="text-lg font-bold text-white">
                        <a
                          href={project.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="hover:text-[#FF851B] hover:underline transition-colors duration-200"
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
    </div>
  );
};

export default ExperienceCard;
