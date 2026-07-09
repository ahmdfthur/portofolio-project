import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, XCircle } from "lucide-react";

type Props = {
  show: boolean;
  success: boolean;
  message: string;
};

export default function Toast({
  show,
  success,
  message,
}: Props) {
  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          exit={{
            opacity: 0,
            y: 30,
          }}
          transition={{
            duration: 0.3,
          }}
          className="
            fixed
            bottom-8
            right-8
            z-50
            flex
            items-center
            gap-3
            rounded-2xl
            border
            border-white/10
            bg-neutral-900/90
            px-6
            py-4
            shadow-2xl
            backdrop-blur-xl
          "
        >
          {success ? (
            <CheckCircle2
              className="text-green-400"
              size={22}
            />
          ) : (
            <XCircle
              className="text-red-400"
              size={22}
            />
          )}

          <span>{message}</span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}