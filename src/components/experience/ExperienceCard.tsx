import { motion } from "framer-motion";

type Props = {
  year: string;
  role: string;
  company: string;
  duration: string;
  description: string;
  technologies: string[];
};

export default function ExperienceCard({
  year,
  role,
  company,
  duration,
  description,
  technologies,
}: Props) {
  return (
    <motion.div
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
        duration: .7,
      }}
      className="relative pl-14"
    >
      {/* Timeline */}

      <div
        className="
          absolute
          left-4
          top-0
          h-full
          w-px
          bg-white/10
        "
      />

      <div
        className="
          absolute
          left-2
          top-2
          h-5
          w-5
          rounded-full
          border-4
          border-black
          bg-cyan-400
        "
      />

      <span
        className="
          text-sm
          uppercase
          tracking-[0.3em]
          text-cyan-400
        "
      >
        {year}
      </span>

      <h3 className="mt-3 text-3xl font-bold">
        {role}
      </h3>

      <p className="mt-2 text-white/60">
        {company} • {duration}
      </p>

      <p className="mt-6 leading-8 text-white/70">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap gap-3">
        {technologies.map((tech) => (
          <span
            key={tech}
            className="
              rounded-full
              border
              border-white/10
              bg-white/5
              px-4
              py-2
              text-sm
            "
          >
            {tech}
          </span>
        ))}
      </div>
    </motion.div>
  );
}