import type { SectionProps } from "./Section";
import Header from "./Header";
import Hero from "./Hero";
import Section from "./Section";

interface LandingProps {
  sections: SectionProps[];
}

const Landing = ({ sections }: LandingProps) => (
  <main className="archivo flex h-full flex-col items-center">
    
    <Header sections={sections} />
    <Hero />
    {/* <div className="mx-auto w-full">
      {sections.map((section, index) => (
        <Section key={section.anchor} {...section} index={index} />
      ))}
    </div> */}
  </main>
);

export default Landing;
