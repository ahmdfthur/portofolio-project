import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { Project } from "../../types/project";

export default function ProjectCard({
  title,
  image,
  description,
  technologies,
  github,
  demo,
}: Project) {
  return (
    <motion.article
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
        duration: 0.6,
      }}
      whileHover={{
        y: -8,
      }}
      className="
        group
        overflow-hidden
        rounded-[24px]
        border
        border-white/10
        bg-white/[0.04]
        transition-all
        duration-500
        hover:border-cyan-400/40
        hover:shadow-[0_0_50px_rgba(34,211,238,.15)]
      "
    >
      {/* IMAGE */}

      <div
        className="
          relative
          h-48
          overflow-hidden
          sm:h-56
          lg:h-64
        "
      >
        <motion.img
          src={image}
          alt={title}
          whileHover={{
            scale: 1.08,
          }}
          transition={{
            duration: 0.5,
          }}
          className="h-full w-full object-cover"
        />

        <div
          className="
            absolute
            inset-0
            bg-gradient-to-t
            from-black
            via-black/40
            to-transparent
          "
        />

        <div
          className="
            absolute
            bottom-4
            left-4
            flex
            gap-2
            translate-y-4
            opacity-0
            transition-all
            duration-300
            group-hover:translate-y-0
            group-hover:opacity-100
          "
        >
          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              gap-2
              rounded-full
              bg-cyan-500
              px-3
              py-2
              text-xs
              font-semibold
              sm:px-4
              sm:text-sm
            "
          >
            <ExternalLink size={15} />
            Demo
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="
              flex
              items-center
              gap-2
              rounded-full
              border
              border-white/20
              bg-black/40
              px-3
              py-2
              text-xs
              sm:px-4
              sm:text-sm
            "
          >
            <FaGithub size={15} />
            GitHub
          </a>
        </div>
      </div>

      {/* CONTENT */}

      <div
        className="
          p-5
          sm:p-6
          lg:p-8
        "
      >
        <h3
          className="
            text-xl
            font-bold
            sm:text-2xl
          "
        >
          {title}
        </h3>

        <p
          className="
            mt-4
            text-sm
            leading-7
            text-white/60
            sm:text-base
          "
        >
          {description}
        </p>

        <div
          className="
            mt-5
            flex
            flex-wrap
            gap-2
          "
        >
          {technologies.map((tech) => (
            <span
              key={tech}
              className="
                rounded-full
                border
                border-cyan-500/20
                bg-cyan-500/10
                px-3
                py-1
                text-[11px]
                font-medium
                text-cyan-300
                sm:text-xs
              "
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}