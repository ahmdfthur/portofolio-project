import { motion, useMotionValue, useSpring } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { ReactNode, MouseEvent } from "react";

type ButtonProps = {
  children: ReactNode;
};

export default function Button({
  children,
}: ButtonProps) {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const springX = useSpring(x, {
    stiffness: 180,
    damping: 18,
  });

  const springY = useSpring(y, {
    stiffness: 180,
    damping: 18,
  });

  function handleMove(
    e: MouseEvent<HTMLButtonElement>
  ) {
    const rect =
      e.currentTarget.getBoundingClientRect();

    const moveX =
      e.clientX - rect.left - rect.width / 2;

    const moveY =
      e.clientY - rect.top - rect.height / 2;

    x.set(moveX * 0.18);
    y.set(moveY * 0.18);
  }

  function handleLeave() {
    x.set(0);
    y.set(0);
  }

  return (
    <motion.button
      onMouseMove={handleMove}
      onMouseLeave={handleLeave}
      style={{
        x: springX,
        y: springY,
      }}
      whileTap={{
        scale: 0.96,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-full
        bg-white
        px-8
        py-4
        font-semibold
        text-black
        transition
      "
    >
      {/* Glow */}

      <motion.div
        className="
          absolute
          inset-0
          bg-gradient-to-r
          from-cyan-300
          via-white
          to-cyan-300
          opacity-0
          blur-xl
          transition
          duration-500
          group-hover:opacity-30
        "
      />

      <span
        className="
          relative
          z-10
          flex
          items-center
          gap-3
        "
      >
        {children}

        <motion.div
          whileHover={{
            x: 3,
            y: -3,
          }}
        >
          <ArrowUpRight
            size={18}
          />
        </motion.div>
      </span>
    </motion.button>
  );
}