import { EarlyAccessForm } from "../early-access-form"
import { CityPillList } from "@/components/custom/city-pill-list";
import { SectionEyebrow, SectionHeading, SectionSubtext } from "../section-heading";

export function LaunchCitiesPage() {
  return (
    <div id="for-customers" className="relative w-full px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 py-10 lg:py-0 flex flex-col lg:flex-row justify-center gap-10 items-center bg-[#E4E9DA]">
      {/*heading*/}
      <div className="flex flex-col gap-4">
        <SectionEyebrow label="LAUNCH CITIES" className="mb-4" />

        <SectionHeading>
          Where should we launch
          <br />
          first?
        </SectionHeading>

        <SectionSubtext className="max-w-147">
          Join early access and tell us which city you&apos;re located in. Your interest
          will help decide our first launch regions.
        </SectionSubtext>

        <CityPillList />
      </div>

      <div className="flex justify-center py-10 lg:py-20 px-4">
        <EarlyAccessForm />
      </div>
    </div>
  )
}
