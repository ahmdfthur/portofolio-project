import { motion } from "framer-motion";

export default function AboutImage() {
  return (
    <motion.div
      initial={{
        opacity: 0,
        x: -40,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.8,
      }}
      className="
        relative
        mx-auto
        w-full
        max-w-sm
      "
    >
      {/* Glow */}
      <div
        className="
          absolute
          inset-0
          rounded-[32px]
          bg-cyan-500/20
          blur-3xl
        "
      />

      {/* Card */}
      <div
        className="
          relative
          overflow-hidden
          rounded-[32px]
          border
          border-white/10
          bg-white/5
          backdrop-blur-xl
        "
      >
        <img
          src="/profile.jpg"
          alt="Ahmad Fathur"
          className="
            h-[480px]
            w-full
            object-cover
          "
        />
      </div>
    </motion.div>
  );
}