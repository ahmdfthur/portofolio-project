import { motion } from "framer-motion";

export default function FooterBrand() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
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
      className="space-y-4"
    >
      <h2
        className="
          inline-block
          bg-gradient-to-r
          from-cyan-400
          via-white
          to-cyan-400
          bg-clip-text
          text-3xl
          font-black
          tracking-[0.25em]
          text-transparent
        "
      >
        ALPACCA
      </h2>

      <p
        className="
          max-w-sm
          leading-8
          text-white/60
        "
      >
        Crafting modern digital experiences with
        React, Laravel, TypeScript, and clean UI.
      </p>
    </motion.div>
  );
}