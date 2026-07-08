import type { ReactNode } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

type ButtonProps = {
  children: ReactNode;
};

export default function Button({
  children,
}: ButtonProps) {
  return (
    <motion.button
  whileHover={{
    scale: 1.05,
  }}
  whileTap={{
    scale: 0.96,
  }}
      className="
      group
      inline-flex
      items-center
      gap-3
      rounded-full
      bg-white
      px-7
      py-4
      font-medium
      text-black
      transition-all
      duration-300
      hover:scale-105
      active:scale-95
    "
    >
      {children}

      <ArrowUpRight
        size={18}
        className="
        transition-transform
        duration-300
        group-hover:translate-x-1
        group-hover:-translate-y-1
        "
      />
    </motion.button>
  );
}