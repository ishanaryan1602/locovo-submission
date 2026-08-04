import { ServiceCard } from "../service-card"
import { SERVICES } from "@/components/constants"
import { InfoNote } from "../info-note"
import Image from "next/image"
import { SectionEyebrow, SectionHeading, SectionSubtext } from "../section-heading"

export function ServicePage() {
  return (
    <div id="services" className="relative w-full py-10 md:py-15 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-4">

      {/*absolute image, top right (mirrored), desktop only*/}
      <Image
        src="/wp.png"
        alt=""
        width={220}
        height={495.363525390625}
        className="hidden lg:block absolute"
        style={{
          right: "0px",
          top: "0px",
          transform: "scaleX(-1) scaleY(-1)",
          height: "344px"
        }}
      />

      {/*heading*/}
      <div className="flex flex-col gap-4">
        <SectionEyebrow label="Service categories" />

        <SectionHeading>
          Wellness services designed
          <br />
          around your home and
          <br />
          schedule.
        </SectionHeading>

        <SectionSubtext className="max-w-147" fontSize="24px">
          Explore the categories planned for launch — and tell us what you&apos;d like to see in
          <br />
          your city.
        </SectionSubtext>
      </div>

      {/*flex box cards*/}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5.5 mt-8">
        {SERVICES.map((service) => (
          <ServiceCard key={service.title} {...service} />
        ))}
      </div>

      {/*info note*/}

      <InfoNote text="Availability may vary by city, province, provider eligibility, and launch phase." />
    </div>
  )
}
