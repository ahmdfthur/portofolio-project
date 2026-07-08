import { motion } from "framer-motion";

import about from "../../data/about";

export default function AboutStats() {
  return (
    <div
      className="
        mt-16
        grid
        gap-6
        sm:grid-cols-2
        lg:grid-cols-4
      "
    >
      {about.stats.map((item) => (
        <motion.div
          key={item.label}
          whileHover={{
            y: -6,
          }}
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-8
            text-center
            backdrop-blur-xl
          "
        >
          <h3
            className="
              text-5xl
              font-black
              text-cyan-400
            "
          >
            {item.value}
          </h3>

          <p className="mt-3 text-white/60">
            {item.label}
          </p>
        </motion.div>
      ))}
    </div>
  );
}