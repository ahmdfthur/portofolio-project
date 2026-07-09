import { motion } from "framer-motion";

type Props = {
  index: number;
  year: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  technologies: string[];
};

export default function ExperienceCard({
  index,
  year,
  role,
  company,
  duration,
  description,
  technologies,
}: Props) {
  const isLeft = index % 2 === 0;

  return (
    <div
      className={`relative flex ${
        isLeft ? "justify-start" : "justify-end"
      }`}
    >
      <motion.div
        initial={{
          opacity: 0,
          x: isLeft ? -80 : 80,
        }}
        whileInView={{
          opacity: 1,
          x: 0,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          duration: 0.7,
        }}
        whileHover={{
          y: -10,
          scale: 1.02,
        }}
        className="
          relative
          w-full
          max-w-xl
          rounded-[32px]
          border
          border-white/10
          bg-white/5
          p-8
          backdrop-blur-xl
          transition-all
        "
      >
        {/* Glow */}
        <div
          className="
            absolute
            inset-0
            rounded-[32px]
            bg-cyan-500/5
            opacity-0
            blur-xl
            transition
            duration-300
            hover:opacity-100
          "
        />

        <div className="relative z-10">
          <span className="text-sm tracking-[0.3em] text-cyan-400">
            {year}
          </span>

          <h3 className="mt-4 text-3xl font-bold">
            {role}
          </h3>

          <p className="mt-2 text-white/60">
            {company} • {duration}
          </p>

          <p className="mt-6 leading-8 text-white/70">
            {description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            {technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-cyan-400/20
                  bg-cyan-500/10
                  px-4
                  py-2
                  text-sm
                "
              >
                {tech}
              </span>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Timeline Dot */}
      <motion.div
        animate={{
          scale: [1, 1.25, 1],
          boxShadow: [
            "0 0 0px rgba(34,211,238,.4)",
            "0 0 20px rgba(34,211,238,.9)",
            "0 0 0px rgba(34,211,238,.4)",
          ],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
        }}
        className="
          absolute
          left-1/2
          top-10
          h-5
          w-5
          -translate-x-1/2
          rounded-full
          border-4
          border-black
          bg-cyan-400
        "
      />
    </div>
  );
}