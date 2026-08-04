
import { ReactNode } from "react";

interface BadgePillProps {
  children: ReactNode;
  dotColor?: string;
  className?: string;
}

export function BadgePill({
  children,
  dotColor = "#D9A94D",
  className = "",
}: BadgePillProps) {
  return (
    <div
      className={`
        inline-flex items-center gap-3
        bg-[#E1E7D8]
        px-6 py-3
        rounded-full
        w-fit
        ${className}
      `}
    >
      <span
        className="w-2.5 h-2.5 rounded-full shrink-0"
        style={{ backgroundColor: dotColor }}
      />
      <span className="font-outfit font-semibold text-sm text-[13px] text-[#5B6B45]">
        {children}
      </span>
    </div>
  );
}
