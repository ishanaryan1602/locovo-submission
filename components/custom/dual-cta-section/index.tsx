import { CTA_PANELS } from "@/components/constants";
import { CtaPanel } from "@/components/custom/cta-panel";

export function DualCtaSection() {
  const [customerPanel, providerPanel] = CTA_PANELS;

  return (
    <div className="relative w-full flex flex-col md:flex-row items-center justify-center gap-16 md:gap-24 py-16 px-6">
      <CtaPanel {...customerPanel} />

      {/* divider */}
      <div className="relative hidden md:flex flex-col items-center self-stretch">
        <div className="absolute top-0 bottom-0 w-px bg-[#1C3B3A26]" />
        <span className="relative z-10 top-1/2 -translate-y-1/2 w-11 h-11 rounded-full bg-white border border-[#1C3B3A26] flex items-center justify-center font-outfit text-xs font-medium text-[#1C3B3A]">
          OR
        </span>
      </div>

      <CtaPanel {...providerPanel} />
    </div>
  );
}
