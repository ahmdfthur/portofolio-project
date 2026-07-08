import type { ReactNode } from "react";

type BadgeProps = {
  children: ReactNode;
};

export default function Badge({
  children,
}: BadgeProps) {
  return (
    <div
      className="
      inline-flex
      items-center
      rounded-full
      border
      border-white/10
      bg-white/5
      px-4
      py-2
      text-xs
      uppercase
      tracking-[0.3em]
      text-white/70
      backdrop-blur
      "
    >
      {children}
    </div>
  );
}