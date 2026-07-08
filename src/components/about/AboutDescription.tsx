import { motion } from "framer-motion";
import about from "../../data/about";

export default function AboutDescription() {
  return (
    <motion.p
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
        delay: 0.2,
        duration: 0.8,
      }}
      className="
        mt-8
        max-w-2xl
        text-lg
        leading-9
        text-white/70
      "
    >
      {about.description}
    </motion.p>
  );
}