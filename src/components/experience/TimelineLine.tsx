import { motion } from "framer-motion";

export default function TimelineLine() {
  return (
    <motion.div
      initial={{
        scaleY: 0,
      }}
      whileInView={{
        scaleY: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 1.2,
      }}
      style={{
        transformOrigin: "top",
      }}
      className="
        absolute
        left-1/2
        top-0
        hidden
        h-full
        w-[2px]
        -translate-x-1/2
        bg-gradient-to-b
        from-cyan-400
        via-cyan-300
        to-transparent
        lg:block
      "
    />
  );
}