import { motion } from "framer-motion";
import type { Experience } from "../../types/experience";

type Props = {
  experience: Experience;
  index: number;
};

export default function ExperienceCard({
  experience,
  index,
}: Props) {
  const isLeft = index % 2 === 0;

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: isLeft ? -60 : 60,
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
      className={`
        relative
        flex
        w-full
        ${isLeft ? "lg:justify-start" : "lg:justify-end"}
      `}
    >
      {/* Timeline Dot */}
      <div
        className="
          absolute
          left-1/2
          top-12
          hidden
          h-5
          w-5
          -translate-x-1/2
          rounded-full
          border-4
          border-black
          bg-cyan-400
          shadow-[0_0_25px_rgba(34,211,238,.9)]
          lg:block
        "
      />

      {/* Connector */}
      <div
        className={`
          absolute
          top-14
          hidden
          h-[2px]
          bg-cyan-400/40
          lg:block
          ${
            isLeft
              ? "left-[46%] w-[4%]"
              : "right-[46%] w-[4%]"
          }
        `}
      />

      {/* Card */}
      <div
        className="
          w-full
          rounded-[28px]
          border
          border-white/10
          bg-white/5
          p-8
          backdrop-blur-xl
          transition-all
          duration-300
          hover:-translate-y-2
          hover:border-cyan-400/40
          hover:bg-white/10
          hover:shadow-[0_0_40px_rgba(34,211,238,.15)]
          lg:w-[44%]
        "
      >
        <span
          className="
            text-sm
            uppercase
            tracking-[0.3em]
            text-cyan-400
          "
        >
          {experience.year}
        </span>

        <h3 className="mt-4 text-2xl font-bold">
          {experience.title}
        </h3>

        <p className="mt-2 text-white/70">
          {experience.company}
        </p>

        <p className="mt-6 leading-8 text-white/60">
          {experience.description}
        </p>
      </div>
    </motion.div>
  );
}