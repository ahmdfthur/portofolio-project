import projects from "../../data/projects";

import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";

export default function ProjectsGrid() {
  const featured = projects.find(
    (project) => project.featured,
  );

  const others = projects.filter(
    (project) => !project.featured,
  );

  return (
    <>
      {featured && (
        <FeaturedProject
          project={featured}
        />
      )}

      <div
        className="
          grid
          gap-10
          lg:grid-cols-2
        "
      >
        {others.map((project) => (
          <ProjectCard
            key={project.title}
            {...project}
          />
        ))}
      </div>
    </>
  );
}