import { useMemo, useState } from "react";

import projects from "../data/projects";

export default function useProjectFilter() {
  const [active, setActive] = useState("All");

  const filters = useMemo(() => {
    const techs = new Set<string>();

    projects.forEach((project) => {
      project.technologies.forEach((tech) => techs.add(tech));
    });

    return ["All", ...techs];
  }, []);

  const filteredProjects = useMemo(() => {
    if (active === "All") {
      return projects.filter((project) => !project.featured);
    }

    return projects.filter(
      (project) =>
        !project.featured &&
        project.technologies.includes(active),
    );
  }, [active]);

  return {
    active,
    setActive,
    filters,
    filteredProjects,
    featured: projects.find((project) => project.featured),
  };
}