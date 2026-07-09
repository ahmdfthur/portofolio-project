import { motion } from "framer-motion";

type Props = {
  title: string;
  subtitle: string;
  center?: boolean;
};

export default function SectionTitle({
  title,
  subtitle,
  center = false,
}: Props) {
  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 30,
      }}
      whileInView={{
        opacity: 1,
        y: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.6,
      }}
      className={center ? "text-center" : ""}
    >
      <p
        className="
          text-sm
          uppercase
          tracking-[0.3em]
          text-cyan-400
        "
      >
        Explore
      </p>

      <h2
        className="
          mt-4
          text-4xl
          font-black
          md:text-5xl
        "
      >
        {title}
      </h2>

      <p
        className="
          mt-6
          max-w-2xl
          leading-8
          text-white/60
        "
      >
        {subtitle}
      </p>
    </motion.div>
  );
}