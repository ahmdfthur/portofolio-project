import { motion } from "framer-motion";
import about from "../../data/about";

export default function AboutHeading() {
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
    >
      <p
        className="
          text-sm
          uppercase
          tracking-[0.35em]
          text-cyan-400
        "
      >
        {about.title}
      </p>

      <h2
        className="
          mt-5
          text-4xl
          font-black
          leading-tight
          sm:text-5xl
        "
      >
        {about.subtitle}
      </h2>
    </motion.div>
  );
}