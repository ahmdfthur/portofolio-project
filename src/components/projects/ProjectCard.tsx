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
        duration: .6,
      }}
      whileHover={{
        y: -8,
      }}
      className="
        group
        overflow-hidden
        rounded-[30px]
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

      <div className="relative h-64 overflow-hidden">

        <motion.img
          whileHover={{
            scale: 1.08,
          }}
          transition={{
            duration: .5,
          }}
          src={image}
          alt={title}
          className="h-full w-full object-cover"
        />

        {/* overlay */}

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

        {/* buttons */}

        <div
          className="
            absolute
            bottom-5
            left-5
            flex
            gap-3
            opacity-0
            transition-all
            duration-300
            group-hover:opacity-100
            group-hover:translate-y-0
            translate-y-4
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
              px-4
              py-2
              text-sm
              font-medium
            "
          >
            <ExternalLink size={16} />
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
              px-4
              py-2
              text-sm
            "
          >
            <FaGithub size={16} />
            GitHub
          </a>

        </div>

      </div>

      {/* CONTENT */}

      <div className="p-8">

        <h3 className="text-2xl font-bold">
          {title}
        </h3>

        <p
          className="
            mt-5
            leading-7
            text-white/60
          "
        >
          {description}
        </p>

        <div
          className="
            mt-6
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
                bg-cyan-500/10
                border
                border-cyan-500/20
                px-3
                py-1
                text-xs
                text-cyan-300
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