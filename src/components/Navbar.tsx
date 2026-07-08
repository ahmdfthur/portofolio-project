import { motion } from "framer-motion";
import Container from "./common/Container";
import { NAVIGATION } from "../constants/navigation";

export default function Navbar() {
  return (
  <motion.header
    initial={{
      y: -60,
      opacity: 0,
    }}
    animate={{
      y: 0,
      opacity: 1,
    }}
    transition={{
      duration: 0.8,
      ease: "easeOut",
    }} className="absolute inset-x-0 top-0 z-50">

      <Container className="flex h-24 items-center justify-between">

        <h1 className="text-2xl font-bold tracking-[0.25em]">
          ALPACCA
        </h1>

        <nav className="hidden gap-10 md:flex">
          {NAVIGATION.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className="
              text-sm
              uppercase
              tracking-[0.2em]
              text-white/70
              transition
              hover:text-white
              "
            >
              {item.label}
            </a>
          ))}
        </nav>

      </Container>

    </motion.header>
  );
}