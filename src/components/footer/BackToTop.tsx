import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  function handleClick() {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  }

  return (
    <motion.button
      whileHover={{
        y: -4,
        scale: 1.05,
      }}
      whileTap={{
        scale: 0.95,
      }}
      onClick={handleClick}
      className="
        group
        mx-auto
        mt-14
        flex
        items-center
        gap-3
        rounded-full
        border
        border-cyan-400/30
        bg-cyan-500/10
        px-6
        py-3
        transition-all
        duration-300
        hover:bg-cyan-500/20
      "
    >
      <ArrowUp
        size={18}
        className="
          transition-transform
          duration-300
          group-hover:-translate-y-1
        "
      />

      <span>Back to Top</span>
    </motion.button>
  );
}