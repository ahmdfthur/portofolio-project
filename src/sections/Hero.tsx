import Container from "../components/common/Container";

import HeroBackground from "../components/hero/HeroBackground";
import HeroContent from "../components/hero/HeroContent";
import HeroCard from "../components/hero/HeroCard";
import MouseGlow from "../components/hero/MouseGlow";

export default function Hero() {
  return (
    <HeroBackground>
      <MouseGlow />

      <Container
        className="
          relative
          z-20
          flex
          flex-col
          items-center
          justify-center
          gap-12
          pt-24
          pb-16
          lg:h-full
          lg:flex-row
          lg:justify-between
          lg:gap-20
          lg:py-0
        "
      >
        <HeroContent />

        <HeroCard />
      </Container>
    </HeroBackground>
  );
}