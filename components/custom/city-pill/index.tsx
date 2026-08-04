interface CityPillProps {
  label: string;
  active?: boolean;
  className?: string;
}

export function CityPill({ label, active = false, className = "" }: CityPillProps) {
  return (
    <span
      className={`inline-flex items-center justify-center rounded-full px-6 py-3 font-outfit text-sm font-medium whitespace-nowrap transition-colors ${
        active
          ? "bg-[#F0D9AE] text-[#1C3B3A]"
          : "bg-white text-[#1C3B3A] border border-[#1C3B3A1A]"
      } ${className}`}
    >
      {label}
    </span>
  );
}
