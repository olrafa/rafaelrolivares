import type { SectionProps } from "../components/Section";
import foto from "../assets/DSC02228.jpg";

const PLANNING = {
  title: "Sobre Mim",
  menu: "Sobre Mim",
  anchor: "sobre-mim",
  imageSrc: foto.src,
  content: `Sou geógrafo e desenvolvedor com experiência internacional em multinacionais, startups e projetos <i>ad-hoc</i>. Sou especialista em dados espaciais e aplicações Full-Stack com TypeScript, React, Node, Python e PostgreSQL/PostGIS.

Já estive dos dois lados do balcão, por isso compreendo a importância de entregas com qualidade e dentro dos prazos. Se você procura um desenvolvedor confiável, que une expertise em desenvolvimento web moderno e conhecimento em geotecnologias, entre em contato para descobrirmos como posso ajudar no seu projeto.`,
};

const HISTORY = {
  title: "Histórico",
  menu: "Histórico",
  anchor: "histórico",
  type: "history",

  content: `Desenvolvimento Full-Stack: Especializado em criar aplicações web completas, desde o front-end com React e TypeScript até o back-end com Node.js e Python. Experiência em bancos de dados relacionais e NoSQL.

GIS e Dados Espaciais: Desenvolvimento de aplicações de mapeamento interativo, análise geoespacial e sistemas de informação geográfica. Trabalho com PostGIS, Leaflet, MapBox e outras tecnologias geoespaciais.

Projetos Inovadores: Criação de soluções personalizadas que integram dados espaciais com aplicações web modernas, oferecendo insights valiosos para tomada de decisões estratégicas.
`,
};

const CONTACT = {
  title: "Contato",
  menu: "Contato",
  anchor: "contato",
  type: "contact",
};

// Function to create sections with Google Sheets content
export const getSections = (): SectionProps[] => {
  return [PLANNING, HISTORY, CONTACT];
};
