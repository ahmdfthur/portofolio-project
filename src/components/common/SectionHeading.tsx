import { motion } from "framer-motion";

import type { SectionHeadingProps } from "../../types/common";

export default function SectionHeading({
  title,
  subtitle,
}: SectionHeadingProps) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 40,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.8,
      }}
      className="mb-24 text-center"
    >
      <p
        className="
          uppercase
          tracking-[0.4em]
          text-cyan-400
        "
      >
        {subtitle}
      </p>

      <h2
        className="
          mt-5
          text-5xl
          font-black
          sm:text-6xl
        "
      >
        {title}
      </h2>

      <div
        className="
          mx-auto
          mt-8
          h-px
          w-40
          bg-gradient-to-r
          from-transparent
          via-cyan-400
          to-transparent
        "
      />
    </motion.div>
  );
}