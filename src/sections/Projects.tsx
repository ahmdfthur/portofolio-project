import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";

import ProjectsGrid from "../components/projects/ProjectsGrid";

export default function Projects() {
  return (
    <section
      id="projects"
      className="
        py-20
        lg:py-32
      "
    >
      <Container>
        <SectionTitle
          title="Projects"
          subtitle="Selected projects that demonstrate my experience with React, TypeScript, Laravel, APIs, and modern frontend development."
        />

        <div
          className="
            mt-12
            lg:mt-20
          "
        >
          <ProjectsGrid />
        </div>
      </Container>
    </section>
  );
}