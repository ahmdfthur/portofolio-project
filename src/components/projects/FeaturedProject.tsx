import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

import type { Project } from "../../types/project";

type Props = {
  project: Project;
};

export default function FeaturedProject({
  project,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 50,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.7,
      }}
      className="
        mb-16
        overflow-hidden
        rounded-[36px]
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
      "
    >
      <div className="grid lg:grid-cols-2">

        <div className="overflow-hidden">

          <motion.img
            whileHover={{
              scale: 1.05,
            }}
            transition={{
              duration: .4,
            }}
            src={project.image}
            alt={project.title}
            className="h-full w-full object-cover"
          />

        </div>

        <div className="flex flex-col justify-center p-10">

          <p
            className="
              text-sm
              uppercase
              tracking-[0.3em]
              text-cyan-400
            "
          >
            Featured Project
          </p>

          <h2
            className="
              mt-4
              text-4xl
              font-black
            "
          >
            {project.title}
          </h2>

          <p
            className="
              mt-6
              leading-8
              text-white/70
            "
          >
            {project.description}
          </p>

          <div className="mt-8 flex flex-wrap gap-3">

            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="
                  rounded-full
                  border
                  border-cyan-500/20
                  bg-cyan-500/10
                  px-4
                  py-2
                  text-sm
                  text-cyan-300
                "
              >
                {tech}
              </span>
            ))}

          </div>

          <div className="mt-10 flex gap-4">

            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-full
                bg-cyan-500
                px-6
                py-3
                font-medium
              "
            >
              <ExternalLink size={18} />
              Live Demo
            </a>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="
                flex
                items-center
                gap-2
                rounded-full
                border
                border-white/20
                px-6
                py-3
              "
            >
              <FaGithub size={18} />
              GitHub
            </a>

          </div>

        </div>

      </div>
    </motion.div>
  );
}