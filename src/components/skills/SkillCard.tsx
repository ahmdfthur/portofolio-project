import { motion } from "framer-motion";
import { Icons } from "../../lib/icons";

export type SkillName = keyof typeof Icons;

type Props = {
  name: SkillName;
  level: number;
  color: string;
};

export default function SkillCard({
  name,
  level,
  color,
}: Props) {
  const Icon = Icons[name];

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
      whileHover={{
        y: -8,
        scale: 1.02,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[30px]
        border
        border-white/10
        bg-white/5
        p-7
        backdrop-blur-xl
      "
    >
      <div
        className="
          absolute
          inset-0
          opacity-0
          blur-3xl
          transition
          duration-500
          group-hover:opacity-30
        "
        style={{
          background: color,
        }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Icon
              size={34}
              color={color}
              className="
                transition-transform
                duration-300
                group-hover:scale-125
                group-hover:rotate-6
              "
            />

            <h3 className="text-xl font-semibold">
              {name}
            </h3>
          </div>

          <span
            className="font-bold"
            style={{
              color,
            }}
          >
            {level}%
          </span>
        </div>

        <div
          className="
            mt-8
            h-2
            overflow-hidden
            rounded-full
            bg-white/10
          "
        >
          <motion.div
            initial={{
              width: 0,
            }}
            whileInView={{
              width: `${level}%`,
            }}
            viewport={{
              once: true,
            }}
            transition={{
              duration: 1.2,
            }}
            className="relative h-full rounded-full"
            style={{
              background: color,
            }}
          >
            <motion.div
              animate={{
                x: ["-100%", "250%"],
              }}
              transition={{
                repeat: Infinity,
                duration: 2,
                ease: "linear",
              }}
              className="
                absolute
                inset-y-0
                w-10
                bg-white/50
                blur-sm
              "
            />
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
}