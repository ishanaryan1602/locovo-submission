import { PROVIDER_BENEFITS } from "@/components/constants";
import { BenefitCard } from "@/components/custom/benefit-card";

export function ProviderBenefits() {
  const [first, second, third, fourth, fifth] = PROVIDER_BENEFITS;

  return (
    <div className="w-full flex flex-col gap-4">
      <div className="flex flex-wrap gap-4">
        <BenefitCard text={first.text} />
        <BenefitCard text={second.text} />
      </div>
      <div className="flex flex-wrap gap-4">
        <BenefitCard text={third.text} />
        <BenefitCard text={fourth.text} />
      </div>
      <BenefitCard text={fifth.text} className="w-full h-auto min-h-[86px]" />
    </div>
  );
}
