import { motion } from "framer-motion";

import socials from "../../data/socials";

export default function FooterSocials() {
  return (
    <motion.div
      initial={{
        opacity: 0,
      }}
      whileInView={{
        opacity: 1,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        delay: .4,
      }}
    >
      <h3
        className="
          mb-6
          text-lg
          font-semibold
        "
      >
        Connect
      </h3>

      <div className="space-y-4">
        {socials.map((social) => (
          <a
            key={social.name}
            href={social.url}
            target="_blank"
            rel="noopener noreferrer"
            className="
              block
              text-white/60
              transition
              duration-300
              hover:text-cyan-400
            "
          >
            {social.name}
          </a>
        ))}
      </div>
    </motion.div>
  );
}