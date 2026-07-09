import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Mail,
} from "lucide-react";

import {
  FaGithub,
  FaLinkedin,
} from "react-icons/fa6";

type Props = {
  name: string;
  username: string;
  url: string;
};

export default function ContactSocialCard({
  name,
  username,
  url,
}: Props) {
  const Icon =
    name === "GitHub"
      ? FaGithub
      : name === "LinkedIn"
      ? FaLinkedin
      : Mail;

  return (
    <motion.a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      variants={{
        hidden: {
          opacity: 0,
          y: 30,
        },
        show: {
          opacity: 1,
          y: 0,
        },
      }}
      whileHover={{
        y: -6,
        scale: 1.02,
      }}
      transition={{
        duration: 0.35,
      }}
      className="
        group
        relative
        overflow-hidden
        rounded-[28px]
        border
        border-white/10
        bg-white/5
        p-6
        backdrop-blur-xl
        transition-all
        duration-300
        hover:border-cyan-400/40
        hover:shadow-[0_0_40px_rgba(34,211,238,.18)]
      "
    >
      {/* Background Glow */}

      <div
        className="
          absolute
          -right-16
          -top-16
          h-40
          w-40
          rounded-full
          bg-cyan-500/10
          blur-3xl
          transition-opacity
          duration-500
          group-hover:opacity-100
          opacity-60
        "
      />

      <div className="relative flex items-center justify-between">
        <div className="flex items-center gap-5">
          {/* Icon */}

          <div
            className="
              flex
              h-14
              w-14
              items-center
              justify-center
              rounded-2xl
              bg-cyan-500/10
              transition-colors
              duration-300
              group-hover:bg-cyan-500/20
            "
          >
            <Icon
              size={26}
              className="text-cyan-400"
            />
          </div>

          {/* Text */}

          <div>
            <h3 className="text-lg font-semibold">
              {name}
            </h3>

            <p className="mt-1 text-sm text-white/50">
              {username}
            </p>
          </div>
        </div>

        {/* Arrow */}

        <ArrowUpRight
          size={22}
          className="
            text-white/40
            transition-all
            duration-300
            group-hover:-translate-y-1
            group-hover:translate-x-1
            group-hover:text-cyan-400
          "
        />
      </div>
    </motion.a>
  );
}