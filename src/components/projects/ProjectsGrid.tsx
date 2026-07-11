import { AnimatePresence, motion } from "framer-motion";

import FeaturedProject from "./FeaturedProject";
import ProjectCard from "./ProjectCard";
import ProjectFilter from "./ProjectFilter";

import useProjectFilter from "../../hooks/useProjectFilter";

export default function ProjectsGrid() {
  const {
    active,
    setActive,
    filters,
    filteredProjects,
    featured,
  } = useProjectFilter();

  return (
    <>
      {featured && (
        <FeaturedProject project={featured} />
      )}

      <ProjectFilter
        filters={filters}
        active={active}
        onChange={setActive}
      />

      <motion.div
        layout
        className="
          mt-10
          grid
          gap-6
          lg:grid-cols-2
          lg:gap-10
        "
      >
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <motion.div
              key={project.title}
              layout
              initial={{
                opacity: 0,
                scale: 0.95,
              }}
              animate={{
                opacity: 1,
                scale: 1,
              }}
              exit={{
                opacity: 0,
                scale: 0.95,
              }}
            >
              <ProjectCard {...project} />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>
    </>
  );
}