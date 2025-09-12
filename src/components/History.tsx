import { HISTORY } from "../configs/history";
import ExperienceCard from "./ExperienceCard";

export type HistoryProps = {
  title: string;
  anchor: string;
};

const History = ({ title, anchor }: HistoryProps) => {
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
            {HISTORY.map((project) => (
              <ExperienceCard
                key={`${project.company}-${project.years}`}
                project={project}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default History;
