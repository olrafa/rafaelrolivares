import upsight from "../assets/upsight.png";
import tetratech from "../assets/tetra_tech_logo.jpg";
import pickle from "../assets/jobswithpickle_logo.jpeg";
import cazulLogo from "../assets/cazul_logo.jpeg";
import oceanPactLogo from "../assets/oceanpact_logo.jpeg";
import deliverect from "../assets/deliverecthq_logo.jpeg";
import stantec from "../assets/stantec_logo.jpeg";
import eur from "../assets/erasmus_university_rotterdam_logo.jpeg";
import here from "../assets/here_logo.jpeg";
import usp from "../assets/uspoficial_logo.jpeg";
import codaisseur from "../assets/development_bootcamp_logo.jpeg";
import portoCentral from "../assets/porto_central.jpeg";

type Project = {
  company: string;
  link: string;
  type?: string;
  role: string;
  img?: string;
  stack: string[];
  years: string;
  location: string;
  description?: string;
  contractor?: {
    name: string;
    link: string;
    img?: string;
  };
};

export const HISTORY: Project[] = [
  {
    years: "2025",
    company: "Upsight App",
    link: "https://www.upsight.space/",
    type: "Projeto",
    role: "Backend",
    img: upsight.src,
    stack: ["Node", "ExpressJS", "Prisma", "Supabase", "PostgreSQL", "PostGIS"],
    location: "Remote",
  },
  {
    years: "2025",
    company: "TetraTech",
    link: "https://www.tetratech.com.br/",
    type: "Projeto",
    role: "Frontend",
    img: tetratech.src,
    stack: ["React", "Python", "FastAPI", "Mapbox", "PostgreSQL"],
    location: "BR",
    description: "Portal de gestão de dragagem",
    contractor: {
      name: "Porto Central",
      link: "https://www.portocentral.com.br/",
      img: portoCentral.src,
    },
  },
  {
    years: "2025",
    company: "TetraTech",
    link: "https://www.tetratech.com.br/",
    type: "Projeto",
    role: "Full-Stack",
    img: tetratech.src,
    stack: ["React", "Python", "FastAPI", "Mapbox", "PostgreSQL"],
    location: "BR",
  },

  {
    years: "2024-2025",
    company: "Pickle",
    link: "https://www.withpickle.com/",
    type: "Tempo integral",
    role: "Full-Stack",
    img: pickle.src,
    stack: [
      "React",
      "NextJS",
      "Supabase",
      "PostgreSQL",
      "PostGIS",
      "Python",
      "FastAPI",
    ],
    location: "Remote",
  },

  {
    years: "2024",
    company: "Plataforma Cazul",
    link: "https://www.plataformacazul.com.br/",
    type: "Projeto",
    role: "Full-Stack",
    img: cazulLogo.src,
    stack: [
      "React",
      "NextJS",
      "ExpressJS",
      "PostgreSQL",
      "PostGIS",
      "OpenLayers",
    ],
    location: "BR",
  },
  {
    years: "2023",
    company: "OceanPact",
    link: "https://oceanpact.com/",
    type: "Projeto",
    img: oceanPactLogo.src,
    role: "Frontend",
    stack: ["React", "NextJS"],
    location: "BR",
  },
  {
    years: "2023",
    company: "TetraTech",
    link: "https://www.tetratech.com.br/",
    type: "Projeto",
    role: "Frontend",
    img: tetratech.src,
    stack: ["React", "Python", "FastAPI", "Mapbox", "PostgreSQL"],
    location: "BR",
  },
  {
    years: "2021-2022",
    company: "Deliverect",
    link: "https://www.deliverect.com/",
    type: "Tempo integral",
    role: "Frontend",
    img: deliverect.src,
    stack: ["React", "Node", "MongoDB"],
    location: "NL",
  },
  {
    years: "2019-2021",
    company: "Stantec",
    link: "https://www.stantec.com/",
    type: "Tempo integral",
    role: "Frontend",
    img: stantec.src,
    stack: ["React", "Node", "PostgreSQL", "PostGIS", "ArcGIS"],
    location: "NL",
  },
  {
    years: "2019",
    company: "Codaisseur",
    link: "https://www.linkedin.com/school/development-bootcamp/",
    type: "Estudante",
    img: codaisseur.src,
    role: "Full-Stack development bootcamp",
    stack: ["React", "Node", "ExpressJS", "PostgreSQL"],
    location: "NL",
  },
  {
    years: "2017-2018",
    company: "Erasmus University Rotterdam",
    link: "https://www.eur.nl/",
    type: "Estudante",
    img: eur.src,
    role: "Mestrado - Sociologia Urbana",
    stack: ["QGIS", "Tableau"],
    location: "NL",
  },
  {
    years: "2007-2017",
    company: "HERE Technologies",
    link: "https://www.here.com/",
    type: "Tempo integral",
    img: here.src,
    role: "Analista, Líder de equipe, Líder de projeto",
    stack: ["ArcGIS", "QGIS", "Tableau", "PostgreSQL"],
    location: "BR",
  },
  {
    years: "2002-2006",
    company: "Universidade de São Paulo",
    link: "https://www5.usp.br/",
    type: "Estudante",
    img: usp.src,
    role: "Bacharelado - Geografia",
    stack: [],
    location: "BR",
  },
];
