import { motion } from "framer-motion";

import HeroBadge from "./HeroBadge";
import HeroHeading from "./HeroHeading";
import HeroDescription from "./HeroDescription";
import HeroButtons from "./HeroButtons";
import HeroStats from "./HeroStats";

import { stagger } from "../../animations/variants";

export default function HeroContent() {
  return (
    <motion.div
      variants={stagger}
      initial="hidden"
      animate="show"
      className="
        relative
        z-20
        max-w-3xl
      "
    >
      <HeroBadge />

      <div className="mt-8">
        <HeroHeading />
      </div>

      <div className="mt-8">
        <HeroDescription />
      </div>

      <div className="mt-10">
        <HeroButtons />
      </div>

      <div className="mt-16">
        <HeroStats />
      </div>
    </motion.div>
  );
}