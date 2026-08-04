import { FeatureCard } from "@/components/custom/feature-card";

interface BenefitCardProps {
  text: string;
  className?: string;
}

export function BenefitCard({ text, className = "" }: BenefitCardProps) {
  return (
    <FeatureCard
      icon={null}
      text={text}
      className={`justify-center w-[213px] h-[86px] rounded-[22px] text-center border border-[#1C3B3A1A] shadow-[0px_2px_4px_0px_#00000040] ${className}`}
    />
  );
}
