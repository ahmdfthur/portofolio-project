import Container from "../components/common/Container";
import SectionTitle from "../components/common/SectionTitle";

import AboutDescription from "../components/about/AboutDescription";
import AboutCards from "../components/about/AboutCards";
import AboutImage from "../components/about/AboutImage";

export default function About() {
  return (
    <section
      id="about"
      className="py-32"
    >
      <Container>
        <SectionTitle
          title="About Me"
          subtitle="Passionate Informatics Engineering graduate with experience in Web Development and IT Support. I enjoy building clean, responsive, and user-friendly applications."
        />

        <div
          className="
            mt-20
            grid
            items-center
            gap-16
            lg:grid-cols-2
          "
        >
          <AboutDescription />

          <AboutImage />
        </div>

        <div className="mt-20">
          <AboutCards />
        </div>
      </Container>
    </section>
  );
}