import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";

import SkillsGrid from "../components/skills/SkillsGrid";

export default function Skills() {
  return (
    <section
      id="skills"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="Skills"
          subtitle="Technologies and tools that I use to build modern web applications and solve real-world problems."
        />

        <div className="mt-20">
          <SkillsGrid />
        </div>
      </Container>
    </section>
  );
}