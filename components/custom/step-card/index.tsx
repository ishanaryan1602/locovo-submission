import { CtaButton } from "@/components/custom/reusable-cta";

interface Step {
  title: string;
  description: string;
}

interface StepCardProps {
  accentColor?: string;
  pillBg?: string;
  pillText: string;
  heading: string;
  steps: readonly Step[];
  ctaText: string;
  onCtaClick?: () => void;
  cardBg?: string;
}

export default function StepCard({
  accentColor = "#1C7C74",
  pillBg = "#A9C9C4",
  pillText,
  heading,
  steps,
  ctaText,
  onCtaClick,
  cardBg = "#DCEAE8",
}: StepCardProps) {
  return (
    <div
      className="w-full max-w-120 rounded-3xl p-8 shadow-sm"
      style={{ backgroundColor: cardBg }}
    >
      {/* Pill badge */}
      <span
        className="inline-block rounded-full px-4 py-1.5 text-xs font-semibold uppercase tracking-wider"
        style={{ backgroundColor: pillBg, color: accentColor }}
      >
        {pillText}
      </span>

      {/* Heading */}
      <h3
        className="mt-6 text-[28px] font-normal leading-tight"
        style={{
          fontFamily: "Fraunces, serif",
          color: "#1C3B3A",
        }}
      >
        {heading}
      </h3>

      {/* Steps */}
      <div className="mt-6">
        {steps.map((step, index) => {
          const isLast = index === steps.length - 1;
          return (
            <div key={index} className="relative flex gap-4 pb-6">
              {/* Number circle + connecting line */}
              <div className="relative flex flex-col items-center">
                <div
                  className="z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-semibold text-white"
                  style={{
                    backgroundColor: accentColor,
                    fontFamily: "Fraunces, serif",
                  }}
                >
                  {index + 1}
                </div>
                {!isLast && (
                  <div
                    className="absolute top-9 h-full w-[2px]"
                    style={{ backgroundColor: accentColor, opacity: 0.5 }}
                  />
                )}
              </div>

              {/* Step text */}
              <div className="pt-1">
                <h4 className="text-[15px] font-semibold text-[#1C3B3A]">
                  {step.title}
                </h4>
                <p className="mt-1 text-[14px] font-light leading-relaxed text-[#1C3B3A]/70">
                  {step.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>

      {/* CTA */}
      <div className="mt-2">
        <CtaButton
          className="px-6.75 py-[18.5px] text-[16px]"
          style={{ backgroundColor: accentColor }}
          onClick={onCtaClick}
        >
          {ctaText}
        </CtaButton>
      </div>
    </div>
  );
}
