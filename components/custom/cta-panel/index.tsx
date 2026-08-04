import Image from "next/image";
import { CtaButton } from "../reusable-cta";
import { CtaPanelConfig } from "@/components/constants";

interface CtaPanelProps extends CtaPanelConfig {
  className?: string;
}

export function CtaPanel({
  iconSrc,
  iconAlt,
  iconBg,
  heading,
  description,
  buttonText,
  buttonVariant,
  noteText,
  noteIconBg,
  className = "",
}: CtaPanelProps) {
  return (
    <div className={`flex flex-col items-center text-center ${className}`}>
      {/* icon */}
      <div
        className={`w-16 h-16 rounded-full flex items-center justify-center mb-5 ${iconBg}`}
      >
        <Image
          src={iconSrc}
          alt={iconAlt}
          width={32}
          height={32}
          className="object-contain"
        />
      </div>

      {/* heading */}
      <h3
        className="font-outfit font-semibold text-center text-[#1C3B3A] mx-auto"
        style={{ maxWidth: "304.26px", fontSize: "24px", lineHeight: "26.57px" }}
      >
        {heading}
      </h3>

      {/* description */}
      <p
        className="font-outfit font-light text-center mx-auto mt-4"
        style={{
          maxWidth: "305px",
          fontSize: "18px",
          lineHeight: "15.57px",
          color: "#1C3B3A99",
        }}
      >
        {description}
      </p>

      {/* CTA */}
      <CtaButton variant={buttonVariant} className="mt-7 w-full max-w-[280px]">
        {buttonText}
      </CtaButton>

      {/* reassurance note */}
      <div className="flex items-center gap-2 mt-4">
        <span
          className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center ${noteIconBg}`}
        >
          <svg width="10" height="10" viewBox="0 0 24 24" fill="none">
            <path
              d="M20 6L9 17l-5-5"
              stroke="#1C3B3A"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
        <span className="font-outfit text-xs text-[#1C3B3A80]">{noteText}</span>
      </div>
    </div>
  );
}
