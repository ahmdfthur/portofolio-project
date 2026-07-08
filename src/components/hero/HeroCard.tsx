import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import type { ReactNode, MouseEvent } from "react";

import HeroReflection from "./HeroReflection";

import personal from "../../data/personal";
import skills from "../../data/skills";

export default function HeroCard() {
  const rotateX = useMotionValue(0);
  const rotateY = useMotionValue(0);

  const smoothRotateX = useSpring(rotateX, {
    stiffness: 180,
    damping: 18,
  });

  const smoothRotateY = useSpring(rotateY, {
    stiffness: 180,
    damping: 18,
  });

  const shadow = useTransform(
    smoothRotateY,
    [-10, 10],
    [
      "0px 30px 80px rgba(0,0,0,.35)",
      "20px 40px 90px rgba(0,0,0,.55)",
    ]
  );

  function handleMouseMove(
    e: MouseEvent<HTMLDivElement>
  ) {
    const rect = e.currentTarget.getBoundingClientRect();

    const x = e.clientX - rect.left;

    const y = e.clientY - rect.top;

    const rotateCardX =
      ((y / rect.height) - 0.5) * -14;

    const rotateCardY =
      ((x / rect.width) - 0.5) * 14;

    rotateX.set(rotateCardX);
    rotateY.set(rotateCardY);
  }

  function handleLeave() {
    rotateX.set(0);
    rotateY.set(0);
  }

  return (
    <motion.div
      initial={{
        opacity: 0,
        x: 80,
      }}
      animate={{
        opacity: 1,
        x: 0,
      }}
      transition={{
        delay: .45,
        duration: .9,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleLeave}
      style={{
        rotateX: smoothRotateX,
        rotateY: smoothRotateY,
        transformStyle: "preserve-3d",
        boxShadow: shadow,
      }}
      className="
        relative
        hidden
        w-[390px]
        overflow-hidden
        rounded-[36px]
        border
        border-white/10
        bg-white/5
        p-10
        backdrop-blur-3xl
        lg:block
      "
    >
      <HeroReflection />

      {/* Glow */}

      <div
        className="
          absolute
          -right-28
          -top-24
          h-56
          w-56
          rounded-full
          bg-cyan-400/10
          blur-[100px]
        "
      />

      {/* Profile */}

      <div
        className="
          relative
          flex
          items-center
          gap-5
        "
      >
        <motion.div
          whileHover={{
            scale: 1.08,
          }}
          className="
            flex
            h-20
            w-20
            items-center
            justify-center
            rounded-full
            bg-gradient-to-br
            from-neutral-500
            via-neutral-700
            to-black
            text-2xl
            font-bold
          "
        >
          AF
        </motion.div>

        <div>
          <h2 className="text-3xl font-bold">
            {personal.name}
          </h2>

          {personal.roles.map(role => (
            <p
              key={role}
              className="text-white/60"
            >
              {role}
            </p>
          ))}
        </div>
      </div>

      {/* Info */}

      <div className="relative mt-12 space-y-6">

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

      <div className="relative mt-12 flex flex-wrap gap-3">

        {skills.map(skill => (

          <Skill key={skill}>
            {skill}
          </Skill>

        ))}

      </div>

      {/* Status */}

      <div className="relative mt-12 flex items-center gap-3">

        <motion.div
          animate={{
            scale: [1, 1.5, 1],
          }}
          transition={{
            repeat: Infinity,
            duration: 2,
          }}
          className="
            h-2.5
            w-2.5
            rounded-full
            bg-green-400
          "
        />

        <span className="font-medium text-green-400">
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

      <span className="text-white/45">
        {title}
      </span>

      <span className="font-medium text-right">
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
        y: -4,
        scale: 1.04,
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
        hover:border-cyan-400/30
        hover:bg-white/10
      "
    >
      {children}
    </motion.div>
  );
}