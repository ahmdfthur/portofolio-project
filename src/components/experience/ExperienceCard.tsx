import { motion } from "framer-motion";
import {
  BriefcaseBusiness,
  GraduationCap,
} from "lucide-react";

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

  const isWork =
    experience.type === "work";

  const Icon = isWork
    ? BriefcaseBusiness
    : GraduationCap;

  return (
    <motion.div
      variants={{
        hidden: {
          opacity: 0,
          x: isLeft ? -60 : 60,
        },
        show: {
          opacity: 1,
          x: 0,
        },
      }}
      className={`
        relative
        flex
        w-full
        ${isLeft
          ? "lg:justify-start"
          : "lg:justify-end"}
      `}
    >
      {/* Timeline Dot */}

      <motion.div
        initial={{
          scale: 0,
        }}
        whileInView={{
          scale: 1,
        }}
        viewport={{
          once: true,
        }}
        transition={{
          delay: .3,
          duration: .4,
        }}
        className="
          absolute
          left-1/2
          top-12
          hidden
          h-14
          w-14
          -translate-x-1/2
          items-center
          justify-center
          rounded-full
          border
          border-cyan-400/30
          bg-neutral-950
          shadow-[0_0_40px_rgba(34,211,238,.35)]
          lg:flex
        "
      >
        <Icon
          size={24}
          className="text-cyan-400"
        />
      </motion.div>

      {/* Connector */}

      <div
        className={`
          absolute
          top-[54px]
          hidden
          h-[2px]
          bg-cyan-400/30
          lg:block
          ${
            isLeft
              ? "left-[46%] w-[5%]"
              : "right-[46%] w-[5%]"
          }
        `}
      />

      {/* Card */}

      <motion.div
        whileHover={{
          y: -8,
          scale: 1.01,
        }}
        className="
          relative
          w-full
          overflow-hidden
          rounded-[30px]
          border
          border-white/10
          bg-white/[0.04]
          p-8
          backdrop-blur-xl
          transition-all
          duration-300
          hover:border-cyan-400/30
          hover:shadow-[0_0_60px_rgba(34,211,238,.15)]
          lg:w-[44%]
        "
      >
        {/* Glow */}

        <div
          className="
            absolute
            -right-20
            -top-20
            h-44
            w-44
            rounded-full
            bg-cyan-500/10
            blur-3xl
          "
        />

        {/* Badge */}

        <span
          className={`
            inline-flex
            items-center
            gap-2
            rounded-full
            border
            px-4
            py-2
            text-xs
            uppercase
            tracking-[0.25em]

            ${
              isWork
                ? "border-cyan-500/30 bg-cyan-500/10 text-cyan-300"
                : "border-violet-500/30 bg-violet-500/10 text-violet-300"
            }
          `}
        >
          <Icon size={14} />

          {experience.type}
        </span>

        {/* Year */}

        <p
          className="
            mt-8
            text-sm
            uppercase
            tracking-[0.35em]
            text-cyan-400
          "
        >
          {experience.year}
        </p>

        {/* Title */}

        <h3
          className="
            mt-3
            text-3xl
            font-black
          "
        >
          {experience.title}
        </h3>

        {/* Company */}

        <p
          className="
            mt-3
            text-lg
            text-white/70
          "
        >
          {experience.company}
        </p>

        {/* Description */}

        <p
          className="
            mt-8
            leading-8
            text-white/60
          "
        >
          {experience.description}
        </p>
      </motion.div>
    </motion.div>
  );
}