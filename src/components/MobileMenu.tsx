import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import { NAVIGATION } from "../constants/navigation";

type Props = {
  open: boolean;
  onClose: () => void;
};

export default function MobileMenu({
  open,
  onClose,
}: Props) {
  return (
    <AnimatePresence>

      {open && (

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: .25 }}
          className="fixed inset-0 z-[100] bg-black"
        >

          <div className="flex items-center justify-between p-6">

            <h2 className="text-2xl font-bold tracking-[0.25em]">
              ALPACCA
            </h2>

            <button onClick={onClose}>

              <X />

            </button>

          </div>

          <nav className="mt-20 flex flex-col items-center gap-10">

            {NAVIGATION.map((item, index) => (

              <motion.a
                key={item.label}
                href={item.href}
                onClick={onClose}
                initial={{
                  opacity: 0,
                  y: 30,
                }}
                animate={{
                  opacity: 1,
                  y: 0,
                }}
                transition={{
                  delay: index * .08,
                }}
                className="
                  text-3xl
                  uppercase
                  tracking-[0.25em]
                "
              >
                {item.label}
              </motion.a>

            ))}

          </nav>

        </motion.div>

      )}

    </AnimatePresence>
  );
}