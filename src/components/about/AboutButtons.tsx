import { motion } from "framer-motion";
import Button from "../common/Button";

export default function AboutButtons() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 20,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: 0.3,
        duration: 0.8,
      }}
      className="mt-10 flex flex-wrap gap-4"
    >
      <a
        href="/cv.pdf"
        download
      >
        <Button>
          Download CV
        </Button>
      </a>

      <a
        href="#contact"
        className="
          flex
          items-center
          rounded-full
          border
          border-white/20
          px-7
          py-4
          transition
          hover:bg-white/10
        "
      >
        Contact Me
      </a>
    </motion.div>
  );
}