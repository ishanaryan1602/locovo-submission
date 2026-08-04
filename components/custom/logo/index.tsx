import { LogoIcon } from "./logoicon";

interface LogoProps {
  className?: string;
  showText?: boolean;
}

export function Logo({ className = "", showText = true }: LogoProps) {
  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <LogoIcon />
      {showText && (
        <span
          className="font-outfit font-bold text-foreground"
          style={{ fontSize: "22.4px", opacity: 1 }}
        >
          LOCOVO
        </span>
      )}
    </div>
  );
}
