import { ButtonHTMLAttributes, ReactNode } from "react";

interface CtaButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary";
  children: ReactNode;
}

const VARIANT_STYLES = {
  primary: "bg-[#1D7A6E] hover:bg-[#186358] text-white",
  secondary: "bg-[#D9A94D] hover:bg-[#C9993D] text-white",
} as const;

export function CtaButton({
  variant = "primary",
  children,
  className = "",
  ...props
}: CtaButtonProps) {
  return (
    <button
      className={`
        font-outfit font-semibold text-sm
        px-6 py-3
        rounded-full
        transition-colors duration-200
        ${VARIANT_STYLES[variant]}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
}
