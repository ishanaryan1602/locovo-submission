import { BadgePill } from "../badge-pill"
import { CtaButton } from "../reusable-cta"
import Image from 'next/image'
import { FeatureCard } from "../feature-card"
import { CheckCircleIcon } from "@/components/svg/check-circle-icon"
import { HomeIcon } from "@/components/svg/home-icon"
import { ShieldCheckIcon } from "@/components/svg/shield-icon"
import { StarIcon } from "@/components/svg/star-icon"

export function HeroPage() {
  return (
    <div id="home" className="flex flex-col w-full h-auto lg:h-[910px] overflow-hidden">

      {/*absolute image right side, desktop only*/}
      <Image
        src="/hero-img.png"
        width={400}
        height={669}
        alt="hero-image-png"
        className="hidden lg:block absolute opacity-[0.43] min-h-167.25 object-cover"
        style={{
          top: "200px",
          right: "0px",
        }}
      />

      <div className="relative w-full py-5 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-6 md:gap-10">

        {/*badge pill*/}
        <BadgePill>Coming soon to selected Canadian cities</BadgePill>

        {/*hero text*/}
        <h1 className="text-[36px] sm:text-[44px] md:text-[56px] lg:text-[64px] max-w-142.5 font-fraunces font-normal leading-tight lg:leading-17.25 tracking-[-0.6px] text-[#1C3B3A]">
          Trusted at-home
          <br />
          wellness, delivered
          <br />
          by <i className="font-normal text-[#2F7D7A] tracking-[-0.6px]">verified</i>
          <br />
          professionals.
        </h1>

        {/*sub heading*/}
        <p className="text-[#1C3B3AB2] w-full max-w-120 text-4.5">
          Book massage, beauty, skincare, nails, hair styling, and more from trusted professionals—conveniently delivered to your home.
        </p>

        {/*cta buttons*/}
        <div className="flex flex-col sm:flex-row gap-4 sm:gap-6">
          <CtaButton variant="primary" className="w-full sm:w-auto px-6.75 py-[18.5px] text-[16px]">Join early access</CtaButton>
          <CtaButton variant="secondary" className="w-full sm:w-auto px-6.75 py-[18.5px] text-[16px]">Become a provider</CtaButton>
        </div>


        {/*trust note*/}
        <div className="inline-flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#D9A94D] shrink-0" />
          <span
            className="font-outfit align-middle"
            style={{
              fontWeight: 400,
              fontSize: "12px",
              lineHeight: "21.6px",
              letterSpacing: "0%",
              color: "#1C3B3A"
            }}
          >
            Be among the first to know when we launch in your city.
          </span>
        </div>


      </div>

      {/*feature card section*/}
      <div className="w-full p-4 py-8 md:py-10 flex flex-wrap justify-center gap-4 md:gap-8 mt-10 lg:mt-20 bg-[#E4E9DA8C]">
        <FeatureCard
          icon={<CheckCircleIcon size={20} color="#1C3B3A" />}
          text="Verified wellness professionals"
        />

        <FeatureCard
          icon={<HomeIcon size={20} color="#1C3B3A" />}
          text="at-home convinience"
        />

        <FeatureCard
          icon={<ShieldCheckIcon size={20} color="#1C3B3A" />}
          text="Safety-first onboarding"
        />

        <FeatureCard
          icon={<StarIcon size={20} color="#1C3B3A" />}
          text="Launching across selected
Canadian regions"
        />
      </div>
    </div>
  )
}
