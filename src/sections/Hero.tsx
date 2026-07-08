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
          h-full
          items-center
          justify-between
          gap-20
        "
      >
        <HeroContent />

        <HeroCard />
      </Container>
    </HeroBackground>
  );
}