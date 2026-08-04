import { ReactNode } from "react";

interface FeatureCardProps {
  icon: ReactNode;
  text: string;
  className?: string;
}

export function FeatureCard({ icon, text, className = "" }: FeatureCardProps) {
  return (
    <div
      className={`inline-flex items-center gap-6 bg-white rounded-3xl px-[36] py-[19.5] shadow-sm ${className}`}
    >
        {icon}
      <span className="font-outfit font-medium text-[#1C3B3A] leading-snug text-[14px] max-w-45.5">
        {text}
      </span>
    </div>
  );
}
