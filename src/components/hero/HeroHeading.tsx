import { motion } from "framer-motion";
import { fadeUp } from "../../animations/variants";

export default function HeroHeading() {
  return (
    <motion.div
      variants={fadeUp}
      className="relative"
    >
      {/* Background Text */}

      <span
        className="
          pointer-events-none
          absolute
          -top-10
          left-0
          text-[8rem]
          font-black
          leading-none
          tracking-tight
          text-white/[0.03]
          blur-[1px]
          select-none
          lg:text-[12rem]
        "
      >
        ALPACCA
      </span>

      {/* Main Heading */}

      <h1
        className="
          relative
          z-10
          text-6xl
          font-black
          leading-[0.88]
          tracking-tight
          sm:text-7xl
          lg:text-[7rem]
          xl:text-[8rem]
        "
      >
        BUILD.

        <br />

        CREATE.

        <br />

        INSPIRE.
      </h1>
    </motion.div>
  );
}