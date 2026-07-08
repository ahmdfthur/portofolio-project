import { motion } from "framer-motion";

export default function HeroCard() {
  return (
    <motion.div
    initial={{
      opacity: 0,
      x: 80,
      scale: 0.95,
    }}
    animate={{
      opacity: 1,
      x: 0,
      scale: 1,
    }}
    transition={{
      duration: 0.8,
      delay: 0.6,
    }}
      className="
      hidden
      lg:block
      w-[340px]
      rounded-[32px]
      border
      border-white/10
      bg-white/5
      p-8
      backdrop-blur-xl
    "
    >
      <div className="flex items-center gap-4">

        <div
          className="
          h-16
          w-16
          rounded-full
          bg-white/20
        "
        />

        <div>

          <h3 className="text-xl font-bold">
            ALPACCA
          </h3>

          <p className="text-white/60">
            Full Stack Developer
          </p>

        </div>

      </div>

      <div className="mt-8 space-y-4">

        <div className="flex justify-between">

          <span className="text-white/50">
            Location
          </span>

          <span>Indonesia 🇮🇩</span>

        </div>

        <div className="flex justify-between">

          <span className="text-white/50">
            Experience
          </span>

          <span>3+ Years</span>

        </div>

        <div className="flex justify-between">

          <span className="text-white/50">
            Stack
          </span>

          <span>React</span>

        </div>

      </div>

      <div className="mt-8">

        <div className="flex items-center gap-2">

          <div className="h-2 w-2 rounded-full bg-green-500" />

          <span className="text-sm text-green-400">
            Available for Work
          </span>

        </div>

      </div>

    </motion.div>
  );
}