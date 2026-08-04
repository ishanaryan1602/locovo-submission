import { WHY_LOCOVO_FEATURES } from "@/components/constants"
import { WhyLocovoFeatureCard } from "../why-locovo-feature-card"
import { GradientCircle } from "../gradient-circle"
import { SectionEyebrow, SectionHeading } from "../section-heading"

export function WhyLocovoPage() {
  return (
    <div id="about" className="relative w-full py-10 md:py-15 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-4">

      {/*gradient circle*/}
      <GradientCircle size={800} className="opacity-25 absolute -top-150 -right-50 z-[-999]" />

      {/*heading*/}
      <div className="flex flex-col gap-4">
        <SectionEyebrow label="WHY LOCOVO" />

        <SectionHeading style={{ maxWidth: "600px" }}>
          A better way to access wellness
          at home.
        </SectionHeading>

      </div>

      {/* feature cards */}
      <div className="mt-12 flex flex-wrap justify-center gap-6 ">
        {WHY_LOCOVO_FEATURES.map((feature) => (
          <WhyLocovoFeatureCard key={feature.title} {...feature} />
        ))}
      </div>


    </div>
  )
}
