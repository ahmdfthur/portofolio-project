import Container from "../components/common/Container";

import ExperienceHeading from "../components/experience/ExperienceHeading";
import ExperienceCard from "../components/experience/ExperienceCard";

import experience from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-32"
    >
      <Container>
        <ExperienceHeading />

        <div className="space-y-20">
          {experience.map((item) => (
            <ExperienceCard
              key={item.year}
              {...item}
            />
          ))}
        </div>
      </Container>
    </section>
  );
}