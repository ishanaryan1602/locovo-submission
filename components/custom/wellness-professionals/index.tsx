import Image from "next/image";
import { ProviderBenefits } from "../provider-benefits";
import { CtaButton } from "../reusable-cta";
import { SectionEyebrow, SectionHeading, SectionSubtext } from "../section-heading";

export function WellnessProfessionalsPage() {
  return (
    <div id="for-professionals" className="relative w-full px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-10 lg:py-5 lg:pt-0 flex flex-col lg:flex-row justify-center gap-10 items-center bg-[#F8F7F3]">

      {/*absolute image, left side, desktop only*/}
      <Image
        src="/wp.png"
        alt=""
        width={220}
        height={495.363525390625}
        className="hidden lg:block absolute"
        style={{
          left: "0px",
          top:"50px"
        }}
      />

      {/*provider benefits*/}
      <div className="order-2 lg:order-1 flex justify-center py-6 lg:py-16 px-4">
        <ProviderBenefits />
      </div>

      {/*heading*/}
      <div className="order-1 lg:order-2 flex flex-col gap-4 items-end">
        <SectionEyebrow label="For wellness professionals" className="justify-center w-fit" />

        <SectionHeading className="text-right">
          Are you a wellness
          <br />
          professional?
        </SectionHeading>

        <SectionSubtext className="max-w-106 text-right">
          Join early and help shape a trusted at-home wellness
          marketplace in Canada.
        </SectionSubtext>

        <CtaButton className="w-full sm:w-61">Become and early provider</CtaButton>
      </div>
    </div>
  )
}
