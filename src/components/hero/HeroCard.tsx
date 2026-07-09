import { motion } from "framer-motion";
import type { ReactNode } from "react";

import personal from "../../data/personal";
import heroSkills from "../../data/heroSkills";

export default function HeroCard() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 60,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      whileHover={{
        rotateX: -4,
        rotateY: 4,
        scale: 1.02,
      }}
      transition={{
        delay: 0.4,
        duration: 0.8,
      }}
      style={{
        transformStyle: "preserve-3d",
      }}
      className="
        hidden
        w-[360px]
        rounded-[32px]
        border
        border-white/10
        bg-white/5
        p-8
        backdrop-blur-2xl
        lg:block
      "
    >
      {/* Profile */}

      <div className="flex items-center gap-5">
        <div
          className="
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-neutral-600
            to-neutral-900
            text-2xl
            font-bold
          "
        >
          AF
        </div>

        <div>
          <h2 className="text-2xl font-bold">
            {personal.name}
          </h2>

          {personal.roles.map((role) => (
            <p
              key={role}
              className="text-white/60"
            >
              {role}
            </p>
          ))}
        </div>
      </div>

      {/* Information */}

      <div className="mt-10 space-y-5">
        <Info
          title="Location"
          value={personal.location}
        />

        <Info
          title="Education"
          value={personal.education}
        />

        <Info
          title="Experience"
          value={personal.experience}
        />
      </div>

      {/* Skills */}

      <div className="mt-10 flex flex-wrap gap-3">
        {heroSkills.map((skill) => (
          <Skill key={skill}>
            {skill}
          </Skill>
        ))}
      </div>

      {/* Status */}

      <div className="mt-10 flex items-center gap-3">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.6, 1, 0.6],
          }}
          transition={{
            duration: 2,
            repeat: Infinity,
          }}
          className="h-2.5 w-2.5 rounded-full bg-green-500"
        />

        <span className="text-green-400">
          {personal.status}
        </span>
      </div>
    </motion.div>
  );
}

type InfoProps = {
  title: string;
  value: string;
};

function Info({
  title,
  value,
}: InfoProps) {
  return (
    <div className="flex justify-between">
      <span className="text-white/50">
        {title}
      </span>

      <span className="text-right">
        {value}
      </span>
    </div>
  );
}

type SkillProps = {
  children: ReactNode;
};

function Skill({
  children,
}: SkillProps) {
  return (
    <motion.div
      whileHover={{
        scale: 1.08,
      }}
      className="
        rounded-full
        border
        border-white/10
        bg-white/5
        px-4
        py-2
        text-sm
        transition
        duration-300
        hover:border-cyan-400/40
        hover:bg-cyan-400/10
      "
    >
      {children}
    </motion.div>
  );
}