import type { SectionProps } from "../components/Section";
import foto from "../assets/DSC02228.jpg";

const PLANNING = {
  title: "Sobre Mim",
  menu: "Sobre Mim",
  anchor: "sobre-mim",
  imageSrc: foto.src,
  content: `Ajudo empresas e projetos a construir produtos. Trago experiência internacional como desenvolvedor full‑stack no universo JavaScript/TypeScript (principalmente React e Node) e Python, e com ferramentas, processos e bancos de dados GIS, como PostgreSQL/PostGIS.

Com ampla vivência em cargos de liderança, compreendo a importância de entregar qualidade dentro dos prazos estabelecidos. Sou focado em boas práticas de código, arquitetura escalável e na integração eficiente de dados espaciais.

Se você procura um desenvolvedor confiável, que une expertise em desenvolvimento web moderno e conhecimento em geotecnologias, vamos conversar e descobrir como posso contribuir para o sucesso do seu projeto!`,
};

const CAROL = {
  title: "Experiência",
  menu: "Experiência",
  anchor: "experiencia",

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
  return [PLANNING, CAROL, CONTACT];
};
