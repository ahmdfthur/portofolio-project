import { motion } from "framer-motion";

export default function SkillsHeading() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: .8 }}
      className="mb-20 text-center"
    >
      <p
        className="
        uppercase
        tracking-[0.35em]
        text-cyan-400
      "
      >
        SKILLS
      </p>

      <h2
        className="
        mt-6
        text-5xl
        font-black
      "
      >
        Technologies I Use
      </h2>

      <p
        className="
        mx-auto
        mt-6
        max-w-2xl
        text-white/60
      "
      >
        Modern technologies I use to build scalable,
        responsive and high-performance applications.
      </p>
    </motion.div>
  );
}