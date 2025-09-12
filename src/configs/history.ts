import upsight from "../assets/upsight.png";

type Project = {
  company: string;
  link: string;
  type?: string;
  role: string;
  img?: string;
  stack: string[];
  years: string;
};

export const HISTORY: Project[] = [
  {
    years: "2025",
    company: "Upsight App",
    link: "https://www.upsight.space/",
    type: "Freelance",
    role: "Backend",
    img: upsight.src,
    stack: ["Node", "ExpressJS", "Prisma", "Supabase", "PostGIS"],
  },

  {
    years: "2024-2025",
    company: "Pickle",
    link: "https://www.withpickle.com/",
    type: "Tempo integral",
    role: "Full-Stack",
    img: undefined,
    stack: ["React", "NextJS", "Supabase", "PostgreSQL", "Python", "FastAPI"],
  },
  {
    years: "2023-2025",
    company: "TetraTech",
    link: "https://www.tetratech.com.br/",
    type: "Freelance",
    role: "Full-Stack",
    img: undefined,
    stack: ["React", "Python", "FastAPI", "Mapbox", "PostgreSQL"],
  },
  {
    years: "2024",
    company: "Plataforma Cazul",
    link: "https://www.plataformacazul.com.br/",
    type: "Freelance",
    role: "Desenvolvimento e lançamento end-to-end (Full-Stack)",
    stack: ["React", "NextJS", "PostgreSQL", "OpenLayers"],
  },
  {
    years: "2023",
    company: "OceanPact",
    link: "https://oceanpact.com/",
    type: "Freelance",
    role: "Frontend",
    stack: ["React", "NextJS"],
  },
  {
    years: "2021-2022",
    company: "Deliverect",
    link: "https://www.deliverect.com/",
    type: "Tempo integral",
    role: "Frontend",
    stack: ["React", "Node", "MongoDB"],
  },
  {
    years: "2019-2021",
    company: "Stantec",
    link: "https://www.stantec.com/",
    type: "Tempo integral",
    role: "Frontend",
    stack: ["React", "Node", "PostgreSQL", "PostGIS", "ArcGIS"],
  },
  {
    years: "2019",
    company: "Codaisseur",
    link: "https://www.linkedin.com/school/development-bootcamp/",
    type: "Estudante",
    role: "Full-Stack development bootcamp",
    stack: ["React", "Node", "ExpressJS", "PostgreSQL"],
  },
  {
    years: "2017-2018",
    company: "Erasmus University Rotterdam",
    link: "https://www.eur.nl/",
    type: "Estudante",
    role: "Mestrado - Sociologia Urbana",
    stack: ["QGIS", "Tableau"],
  },
  {
    years: "2007-2017",
    company: "HERE Technologies",
    link: "https://www.here.com/",
    type: "Tempo integral",
    role: "Analista, Líder de equipe, Líder de projeto",
    stack: ["ArcGIS", "QGIS", "Tableau", "PostgreSQL"],
  },
  {
    years: "2002-2006",
    company: "Universidade de São Paulo",
    link: "https://www5.usp.br/",
    type: "Estudante",
    role: "Bacharelado - Geografia",
    stack: [],
  },
];
