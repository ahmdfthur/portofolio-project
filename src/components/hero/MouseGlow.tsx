import { motion } from "framer-motion";

import useMousePosition from "../../hooks/useMousePosition";

export default function MouseGlow() {
  const { x, y } = useMousePosition();

  return (
    <motion.div
      animate={{
        x: x - 250,
        y: y - 250,
      }}
      transition={{
        type: "spring",
        stiffness: 120,
        damping: 22,
        mass: 0.6,
      }}
      className="
        pointer-events-none
        fixed
        left-0
        top-0
        z-10
      "
    >
      {/* Blue Glow */}

      <div
        className="
          absolute
          h-[500px]
          w-[500px]
          rounded-full
          bg-cyan-400/20
          blur-[150px]
        "
      />

      {/* Purple Glow */}

      <div
        className="
          absolute
          left-24
          top-20
          h-[300px]
          w-[300px]
          rounded-full
          bg-violet-500/20
          blur-[120px]
        "
      />

      {/* White Highlight */}

      <div
        className="
          absolute
          left-32
          top-32
          h-28
          w-28
          rounded-full
          bg-white/20
          blur-3xl
        "
      />
    </motion.div>
  );
}