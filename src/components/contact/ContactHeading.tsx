import { motion } from "framer-motion";

export default function ContactHeading() {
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
      transition={{
        duration: 0.8,
      }}
      className="text-center"
    >
      <p
        className="
          uppercase
          tracking-[0.4em]
          text-cyan-400
        "
      >
        CONTACT
      </p>

      <h2
        className="
          mt-5
          text-5xl
          font-black
          sm:text-6xl
        "
      >
        Let's Work Together
      </h2>

      <p
        className="
          mx-auto
          mt-8
          max-w-2xl
          leading-8
          text-white/60
        "
      >
        I'm open to new opportunities as an IT Support or Web Developer.
        Feel free to reach out if you'd like to collaborate or discuss a project.
      </p>

      <div
        className="
          mx-auto
          mt-8
          h-px
          w-40
          bg-gradient-to-r
          from-transparent
          via-cyan-400
          to-transparent
        "
      />
    </motion.div>
  );
}