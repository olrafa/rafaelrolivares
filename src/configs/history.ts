import upsight from "../assets/upsight_1.png";
import tetratech from "../assets/tetra.png";
import pickle from "../assets/jobswithpickle_logo.jpeg";
import cazulLogo from "../assets/cazul.png";
import oceanPactLogo from "../assets/oceanpact.png";
import deliverect from "../assets/deliverect.png";
import stantec from "../assets/stantec.png";
import eur from "../assets/eur.png";
import here from "../assets/here_logo.jpeg";
import usp from "../assets/uspoficial_logo.jpeg";
import codaisseur from "../assets/development_bootcamp_logo.jpeg";
import portoCentral from "../assets/portocentral.png";
import portoSantos from "../assets/portosantos.png";
import guardioes from "../assets/guardioes2.jpg";
import portoAcu from "../assets/portoacu.png";
import petrobras from "../assets/petrobras.png";
import cineperto from "../assets/cineperto.png";
import environ from "../assets/environ.png";

export type Project = {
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
    years: "2025-2026",
    company: "CinePerto",
    link: "http://www.cineperto.com.br",
    type: "Projeto",
    role: "Full-Stack",
    location: "BR",
    description:
      "Agregador de sessões de cinema próximas ao usuário — concepção e execução",
    img: cineperto.src,
    stack: ["React", "NextJS", "Supabase", "PostgreSQL", "Playwright"],
  },
  {
    years: "2025-2026",
    company: "TetraTech",
    link: "https://www.tetratech.com.br/",
    type: "Projeto",
    role: "Frontend",
    img: tetratech.src,
    stack: ["React", "Python", "FastAPI", "Mapbox", "PostgreSQL"],
    location: "BR",
    description: "Criação de portal de gestão de dragagem",
    contractor: {
      name: "Porto Central",
      link: "https://www.portocentral.com.br/",
      img: portoCentral.src,
    },
  },
  {
    years: "2025-2026",
    company: "EnvironPact",
    link: "https://environpact.com/",
    type: "Projeto",
    img: environ.src,
    role: "Frontend",
    stack: ["React", "NextJS"],
    location: "BR",
    contractor: {
      name: "Porto do Açu",
      link: "https://portodoacu.com.br/",
      img: portoAcu.src,
    },
    description: "Expansão de portal de monitoramento oceanográfico",
  },
  {
    years: "2025",
    company: "Upsight App",
    link: "https://www.upsight.space/",
    type: "Projeto",
    role: "Backend",
    img: upsight.src,
    stack: ["Node", "ExpressJS", "Prisma", "Supabase", "PostgreSQL", "PostGIS"],
    location: "NL",
    description:
      "Criação de banco de dados e API para aplicativo de comunidades locais",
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
    contractor: {
      name: "Porto de Santos",
      link: "https://www.portodesantos.com.br/",
      img: portoSantos.src,
    },
    description: "Criação de portal de monitoramento de dragas",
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
    location: "US",
    description:
      "Criação e manutenção de portal e API de vagas e candidatos da área médica",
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
    description:
      "Criação end-to-end de plataforma de divulgação de pesquisa sobre carbono azul nos manguezais brasileiros",
    contractor: {
      name: "Guardiões do Mar",
      link: "https://guardioesdomar.org.br/",
      img: guardioes.src,
    },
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
    contractor: {
      name: "Porto do Açu",
      link: "https://portodoacu.com.br/",
      img: portoAcu.src,
    },
    description: "Atualização de portal de monitoramento oceanográfico",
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
    contractor: {
      name: "Petrobras",
      link: "https://petrobras.com.br/",
      img: petrobras.src,
    },
    description: "Expansão de portal de previsão meteoceanográfica",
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
    description: "Dispatch - serviço de terceirização de entregas",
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
    description:
      "Manutenção da plataforma Bodemrisicokaart - mapa de risco do solo",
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
    description: "Iniciação de 11 semanas em JavaScript e React",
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
    description: "Estudos sobre smart cities e desigualdades urbanas",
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
    description:
      "Expansão e manutenção de cobertura de dados para a América do Sul",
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
