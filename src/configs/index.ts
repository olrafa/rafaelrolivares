import type { SectionProps } from "../components/Section";
import foto from "../assets/map-unsplash.jpg";

const PLANNING = {
  title: "Sobre Mim",
  menu: "Sobre Mim",
  anchor: "sobre-mim",
  imageSrc: foto.src,
  content: `Sou Rafael Olivares, desenvolvedor Full-Stack com especialização em GIS e dados espaciais. Minha paixão é criar soluções tecnológicas inovadoras que transformam dados geoespaciais em insights valiosos para empresas e organizações.

Com experiência em desenvolvimento web moderno, trabalho com tecnologias como React, Node.js, Python e bancos de dados espaciais. Minha expertise em GIS me permite desenvolver aplicações de mapeamento, análise geoespacial e sistemas de informação geográfica personalizados.`,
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
