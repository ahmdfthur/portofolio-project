import { motion } from "framer-motion";
import { fadeUp } from "../../animations/variants";

export default function HeroDescription() {
  return (
    <motion.p
      variants={fadeUp}
      className="
        max-w-xl
        text-lg
        leading-8
        text-white/70
      "
    >
      I design and build modern digital products with{" "}
      <span className="font-semibold text-white">
        React
      </span>
      ,{" "}
      <span className="font-semibold text-white">
        TypeScript
      </span>
      ,{" "}
      <span className="font-semibold text-white">
        Laravel
      </span>{" "}
      and scalable backend technologies for businesses and startups.
    </motion.p>
  );
}