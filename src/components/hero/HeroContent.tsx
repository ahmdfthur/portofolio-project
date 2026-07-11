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
        mx-auto
        max-w-3xl
        text-center
        lg:mx-0
        lg:text-left
      "
    >
      <HeroBadge />

      <div className="mt-6">
        <HeroHeading />
      </div>

      <div className="mt-6">
        <HeroDescription />
      </div>

      <div
        className="
          mt-8
          flex
          justify-center
          lg:justify-start
        "
      >
        <HeroButtons />
      </div>

      <div className="mt-10">
        <HeroStats />
      </div>
    </motion.div>
  );
}