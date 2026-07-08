import Container from "../components/common/Container";
import HeroBackground from "../components/hero/HeroBackground";
import HeroCard from "../components/hero/HeroCard";
import HeroContent from "../components/hero/HeroContent";

export default function Hero() {
  return (
    <section className="relative h-screen overflow-hidden">

      <HeroBackground />

      <div className="relative z-10 flex h-full items-center">

        <Container className="flex items-center justify-between gap-20">

          <HeroContent />

          <HeroCard />

        </Container>

      </div>

    </section>
  );
}