import { motion } from "framer-motion";

const links = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export default function FooterLinks() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ delay: 0.2 }}
    >
      <h3 className="mb-6 text-lg font-semibold">
        Navigation
      </h3>

      <div className="space-y-4">
        {links.map((link) => (
          <a
            key={link.label}
            href={link.href}
            className="
              group
              inline-block
              text-white/60
              transition-colors
              duration-300
              hover:text-cyan-400
            "
          >
            {link.label}

            <div
              className="
                h-[2px]
                w-0
                bg-cyan-400
                transition-all
                duration-300
                group-hover:w-full
              "
            />
          </a>
        ))}
      </div>
    </motion.div>
  );
}