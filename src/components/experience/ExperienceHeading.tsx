import { motion } from "framer-motion";

export default function ExperienceHeading() {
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
        duration: .8,
      }}
      className="mb-20 text-center"
    >
      <p
        className="
          uppercase
          tracking-[0.35em]
          text-cyan-400
        "
      >
        EXPERIENCE
      </p>

      <h2
        className="
          mt-6
          text-5xl
          font-black
        "
      >
        My Journey
      </h2>
    </motion.div>
  );
}