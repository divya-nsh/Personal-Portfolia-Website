import { skillsMap, TSkill } from "./skills";

export type TExperience = {
  title: string;
  company: string;
  companyLink: string;
  duration: string;
  skills?: TSkill[];
  location: string; //On-Site/Remote/Hybrid (Location)
  description?: string;
};

export const experiences: TExperience[] = [
  {
    title: "Full Stack Developer",
    company: "Pegasua Turnkey solutiom (OPC) pvt",
    companyLink: "https://www.pegasustech.net/",
    duration: "Feb 2025 - Present",
    skills: [
      skillsMap.react,
      skillsMap.node,
      skillsMap.mssql,
      skillsMap.electron,
      skillsMap.tanstackQueryRouter,
    ],
    location: "On-Site (Udaipur, Rajasthan)",
    description: `
Developing and maintaining enterprise-level web and desktop applications using React, TypeScript, Node.js, and SQL databases. My work includes building retail middleware systems, developing responsive business applications, understanding legacy systems, and implementing modern backend solutions.
  
      `,
  },
];

// Responsible for end-to-end development, including requirement analysis, system design, development, testing, deployment, and production support.
