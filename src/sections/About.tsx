import Container from "../components/common/Container";

import AboutHeading from "../components/about/AboutHeading";
import AboutDescription from "../components/about/AboutDescription";
import AboutCards from "../components/about/AboutCards";
import AboutImage from "../components/about/AboutImage";
import AboutStats from "../components/about/AboutStats";
import AboutButtons from "../components/about/AboutButtons";

export default function About() {
  return (
    <section
      id="about"
      className="relative py-32"
    >
      <Container>
        <div
          className="
            grid
            items-center
            gap-20
            lg:grid-cols-2
          "
        >
          <AboutImage />

          <div>
            <AboutHeading />

            <AboutDescription />

            <AboutButtons />
          </div>
        </div>

        <AboutStats />

        <AboutCards />
      </Container>
    </section>
  );
}