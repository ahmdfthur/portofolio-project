import Container from "../components/common/Container";

import ExperienceHeading from "../components/experience/ExperienceHeading";
import ExperienceCard from "../components/experience/ExperienceCard";
import TimelineLine from "../components/experience/TimelineLine";

import experience from "../data/experience";

export default function Experience() {
  return (
    <section
      id="experience"
      className="relative overflow-hidden py-32"
    >
      <Container>
        <ExperienceHeading />

        <div className="relative mt-20">
          <TimelineLine />

          <div className="space-y-24">
            {experience.map((item, index) => (
              <ExperienceCard
                key={item.year}
                index={index}
                {...item}
              />
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}