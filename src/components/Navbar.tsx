import { motion } from "framer-motion";
import Container from "./common/Container";
import { NAVIGATION } from "../constants/navigation";
import MobileMenu from "./MobileMenu";
import { useState } from "react";

export default function Navbar() {

  const [menuOpen, setMenuOpen] = useState(false);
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
                
        <button
          onClick={() => setMenuOpen(true)}
          className="
          flex
          flex-col
          gap-1.5
          md:hidden
          "
        >

          <span className="h-0.5 w-6 bg-white"/>

          <span className="h-0.5 w-6 bg-white"/>

          <span className="h-0.5 w-4 bg-white"/>

        </button>
      </Container>
        <MobileMenu
          open={menuOpen}
          onClose={() => setMenuOpen(false)}
      />
    </motion.header>
  );
}