import { motion } from "framer-motion";
import about from "../../data/about";

export default function AboutCards() {
  return (
    <div
      className="
        mt-24
        grid
        gap-6
        sm:grid-cols-2
        lg:grid-cols-4
      "
    >
      {about.highlights.map((item, index) => (
        <motion.div
          key={item.title}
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
            delay: index * 0.1,
            duration: 0.6,
          }}
          whileHover={{
            y: -8,
            scale: 1.02,
          }}
          className="
            rounded-3xl
            border
            border-white/10
            bg-white/5
            p-8
            backdrop-blur-xl
            transition-all
          "
        >
          <p
            className="
              text-sm
              uppercase
              tracking-wider
              text-white/40
            "
          >
            {item.title}
          </p>

          <h3
            className="
              mt-4
              text-xl
              font-semibold
            "
          >
            {item.value}
          </h3>
        </motion.div>
      ))}
    </div>
  );
}