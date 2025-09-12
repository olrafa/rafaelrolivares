import type { SectionProps } from "./Section";
import Header from "./Header";
import Hero from "./Hero";
import Section from "./Section";
import Footer from "./Footer";

interface LandingProps {
  sections: SectionProps[];
}

const Landing = ({ sections }: LandingProps) => (
  <main className="archivo flex h-full flex-col items-center">
    <Header sections={sections} />
    <Hero />
    <div className="mx-auto w-full">
      {sections.map((section, index) => (
        <Section key={section.anchor} {...section} index={index} />
      ))}
    </div>
    <Footer />
  </main>
);

export default Landing;
