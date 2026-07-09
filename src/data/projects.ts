import type { Project } from "../types/project";

import portfolio from "../assets/images/projects/portfolio.webp";
import weather from "../assets/images/projects/weather.webp";
import quote from "../assets/images/projects/quote-machine.webp";

const projects: Project[] = [
  {
    title: "Portfolio Website",

    image: portfolio,

    description:
      "Modern portfolio website built using React, TypeScript, Tailwind CSS and Framer Motion.",

    technologies: [
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Framer Motion",
    ],

    github: "https://github.com/ahmdfthur/portofolio-project",

    demo: "#",

    featured: true,
  },

  {
    title: "Weather App",

    image: weather,

    description:
      "Realtime weather application using public weather API with responsive design.",

    technologies: [
      "React",
      "API",
      "Tailwind CSS",
    ],

    github: "https://github.com/ahmdfthur",

    demo: "#",

    featured: false,
  },

  {
    title: "Random Quote Machine",

    image: quote,

    description:
      "FreeCodeCamp Random Quote Machine built with React and external API.",

    technologies: [
      "React",
      "TypeScript",
      "API",
    ],

    github: "https://github.com/ahmdfthur",

    demo: "#",

    featured: false,
  },
];

export default projects;