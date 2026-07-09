import { motion } from "framer-motion";

import socials from "../../data/socials";
import ContactSocialCard from "./ContactSocialCard";

export default function ContactSocials() {
  return (
    <motion.div
      variants={{
        hidden: {},
        show: {
          transition: {
            staggerChildren: 0.15,
          },
        },
      }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true }}
      className="space-y-6"
    >
      {socials.map((social) => (
        <ContactSocialCard
          key={social.name}
          {...social}
        />
      ))}
    </motion.div>
  );
}