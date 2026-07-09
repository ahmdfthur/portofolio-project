import Container from "../components/common/Container";

import ExperienceHeading from "../components/experience/ExperienceHeading";
import ExperienceTimeline from "../components/experience/ExperienceTimeline";

export default function Experience() {
  return (
    <section
      id="experience"
      className="py-32"
    >
      <Container>
        <ExperienceHeading />

        <ExperienceTimeline />
      </Container>
    </section>
  );
}