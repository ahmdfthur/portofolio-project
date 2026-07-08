import { motion } from "framer-motion";

import Button from "../common/Button";

import { fadeUp } from "../../animations/variants";

export default function HeroButtons() {
  return (
    <motion.div
      variants={fadeUp}
      className="mt-10 flex flex-wrap items-center gap-5"
    >
      <Button>
        View Projects
      </Button>

      <motion.a
        whileHover={{
          x: 5,
        }}
        href="#contact"
        className="
          uppercase
          tracking-[0.25em]
          text-white/70
          transition
          hover:text-white
        "
      >
        Contact Me →
      </motion.a>
    </motion.div>
  );
}