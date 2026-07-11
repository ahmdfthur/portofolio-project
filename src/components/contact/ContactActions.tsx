import { useState } from "react";
import personal from "../../data/personal";

import {
  Copy,
  Download,
} from "lucide-react";

import Toast from "./Toast";

export default function ContactActions() {
  const [showToast, setShowToast] =
    useState(false);

  const [success, setSuccess] =
    useState(true);

  const [message, setMessage] =
    useState("");

  async function handleCopy() {
    try {
      if (!navigator.clipboard) {
        throw new Error();
      }

      await navigator.clipboard.writeText(
        personal.email
      );

      setSuccess(true);

      setMessage("Email copied!");

    } catch {
      setSuccess(false);

      setMessage("Failed to copy email.");
    }

    setShowToast(true);

    setTimeout(() => {
      setShowToast(false);
    }, 2200);
  }

  return (
    <>
      <div className="space-y-5">
        {/* Copy */}

        <button
          onClick={handleCopy}
          className="
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-2xl
            border
            border-cyan-500/30
            bg-cyan-500/10
            px-6
            py-4
            font-semibold
            transition-all
            duration-300
            hover:bg-cyan-500/20
            active:scale-[0.98]
          "
        >
          <Copy size={20} />

          Copy Email
        </button>

        {/* CV */}

        <a
          href={personal.cv}
          download
          className="
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-2xl
            border
            border-white/10
            bg-white/5
            px-6
            py-4
            font-semibold
            transition-all
            duration-300
            hover:bg-white/10
            hover:border-white/20
            active:scale-[0.98]
          "
        >
          <Download size={20} />

          Download CV
        </a>
      </div>

      <Toast
        show={showToast}
        success={success}
        message={message}
      />
    </>
  );
}