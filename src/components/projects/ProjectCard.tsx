import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import { FaGithub } from "react-icons/fa";

type Props = {
  title: string;
  image: string;
  description: string;
  technologies: string[];
  github: string;
  demo: string;
};

export default function ProjectCard({
  title,
  image,
  description,
  technologies,
  github,
  demo,
}: Props) {
  return (
    <motion.article
      whileHover={{
        y: -10,
      }}
      className="
        group
        overflow-hidden
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        backdrop-blur-xl
      "
    >
      {/* Image */}

      <div
        className="
          relative
          h-60
          overflow-hidden
        "
      >
        <motion.img
          whileHover={{
            scale: 1.08,
          }}
          transition={{
            duration: .5,
          }}
          src={image}
          alt={title}
          className="
            h-full
            w-full
            object-cover
          "
        />

        <div
          className="
            absolute
            inset-0
            flex
            items-center
            justify-center
            gap-5
            bg-black/70
            opacity-0
            transition
            duration-300
            group-hover:opacity-100
          "
        >
          <a
            href={demo}
            target="_blank"
            rel="noreferrer"
            className="
              rounded-full
              bg-cyan-500
              p-4
              transition
              hover:scale-110
            "
          >
            <ExternalLink size={22} />
          </a>

          <a
            href={github}
            target="_blank"
            rel="noreferrer"
            className="
              rounded-full
              bg-white
              p-4
              text-black
              transition
              hover:scale-110
            "
          >
            <FaGithub size={22} />
          </a>
        </div>
      </div>

      {/* Content */}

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
                border
                border-cyan-400/20
                bg-cyan-400/10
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