import { motion } from "framer-motion";
import Badge from "../common/Badge";
import Button from "../common/Button";
import { fadeUp, stagger } from "../../animations/variants";

export default function HeroContent() {
  return (
    <motion.div
      className="max-w-3xl"
      variants={stagger}
      initial="hidden"
      animate="show"
    >
      <motion.div variants={fadeUp}>
        <Badge>🚀 Available For Work</Badge>
      </motion.div>

      <motion.h1
        variants={fadeUp}
        className="mt-8 text-5xl font-black leading-[0.9] tracking-tight sm:text-7xl lg:text-8xl xl:text-9xl"
      >
        BUILD.
        <br />
        CREATE.
        <br />
        INSPIRE.
      </motion.h1>

      <motion.p
        variants={fadeUp}
        className="mt-8 max-w-xl text-lg leading-relaxed text-white/70"
      >
        I build modern web experiences with React, TypeScript and Laravel.
      </motion.p>

<motion.div
  variants={fadeUp}
  className="mt-20 hidden items-center gap-3 md:flex"
>
        <motion.div
          animate={{
            y: [0, 10, 0],
          }}
          transition={{
            duration: 1.6,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="text-2xl text-white/60"
        >
          ↓
        </motion.div>

        <span
          className="
            text-xs
            uppercase
            tracking-[0.3em]
            text-white/50
          "
        >
          Scroll Down
        </span>
      </motion.div>
    </motion.div>
  );
}