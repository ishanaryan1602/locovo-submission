import type { ReactNode, CSSProperties } from "react";

interface SectionEyebrowProps {
  label: string;
  className?: string;
}

// small dash + uppercase label used above section headings
export function SectionEyebrow({ label, className = "" }: SectionEyebrowProps) {
  return (
    <div className={`flex items-center gap-2.5 ${className}`}>
      <span
        style={{
          width: "26px",
          height: "2px",
          backgroundColor: "#D4A24C",
          display: "inline-block",
        }}
      />
      <span
        className="font-outfit uppercase"
        style={{
          fontWeight: 600,
          fontSize: "12px",
          lineHeight: "19.2px",
          letterSpacing: "2.16px",
          color: "#2F7D7A",
        }}
      >
        {label}
      </span>
    </div>
  );
}

interface SectionHeadingProps {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
}

export function SectionHeading({ children, className = "", style }: SectionHeadingProps) {
  return (
    <h2
      className={`font-fraunces ${className}`}
      style={{
        fontWeight: 400,
        fontSize: "clamp(28px, 6vw, 42px)",
        lineHeight: "47.04px",
        letterSpacing: "-0.42px",
        color: "#1C3B3A",
        ...style,
      }}
    >
      {children}
    </h2>
  );
}

interface SectionSubtextProps {
  children: ReactNode;
  className?: string;
  fontSize?: string;
}

// desktop font size -> fluid clamp() equivalent
const FLUID_SUBTEXT_SIZES: Record<string, string> = {
  "18px": "clamp(15px, 2.4vw, 18px)",
  "24px": "clamp(17px, 3.2vw, 24px)",
};

export function SectionSubtext({ children, className = "", fontSize = "18px" }: SectionSubtextProps) {
  return (
    <p
      className={`font-outfit ${className}`}
      style={{
        fontWeight: 300,
        fontSize: FLUID_SUBTEXT_SIZES[fontSize] ?? fontSize,
        lineHeight: "27.2px",
        letterSpacing: "0%",
        color: "#1C3B3AAD",
      }}
    >
      {children}
    </p>
  );
}
