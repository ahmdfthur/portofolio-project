import { motion } from "framer-motion";

export default function ProjectsHeading() {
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
        duration: .7,
      }}
      className="mb-20 text-center"
    >
      <p
        className="
          uppercase
          tracking-[0.4em]
          text-cyan-400
        "
      >
        PROJECTS
      </p>

      <h2
        className="
          mt-6
          text-5xl
          font-black
        "
      >
        Featured Works
      </h2>

      <p
        className="
          mx-auto
          mt-6
          max-w-2xl
          text-white/60
        "
      >
        Some projects that represent my skills,
        experience and passion for building modern web applications.
      </p>
    </motion.div>
  );
}