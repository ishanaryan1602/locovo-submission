import {Navbar} from "../components/custom/navbar"
import { HeroPage } from "@/components/custom/hero-section"
import { GradientCircle } from "@/components/custom/gradient-circle"
import { ServicePage } from "@/components/custom/service"
import { HowItWorksPage } from "@/components/custom/how-it-works"
import { WhyLocovoPage } from "@/components/custom/why-locovo"
import { SafetyAndVerificationPage } from "@/components/custom/safety-and-verification"
import { LaunchCitiesPage } from "@/components/custom/launch-cities"
import { WellnessProfessionalsPage } from "@/components/custom/wellness-professionals"
import { FAQPage } from "@/components/custom/faq"
import { ComingSoonPage } from "@/components/custom/coming-soon"
import { FooterSection } from "@/components/custom/footer"

export default function Page() {
  return (
    <div className="relative w-full flex flex-col items-center overflow-hidden">
      {/*gradient circle*/}
      <GradientCircle size={800} className="opacity-25 absolute -top-150 z-[-999]" />

      {/*navbar*/}
      <div className="w-full px-4 sm:px-8 md:px-12.5 my-4 md:my-6"><Navbar/></div>

      {/*hero section*/}
      <HeroPage />

      {/*service section*/}
      <ServicePage />

      {/*how it works page*/}
      <HowItWorksPage />

      {/* why locovo page */}
      <WhyLocovoPage />
      
      {/* safety and verification page*/}
      <SafetyAndVerificationPage />

      {/* launch cities */}
      <LaunchCitiesPage />

      {/*wellness professionals page*/}
      <WellnessProfessionalsPage />

      {/*FAQ page*/}
      <FAQPage />

      {/* coming soon page */}
      <ComingSoonPage />

      {/* footer section */}
      <FooterSection />
    </div>
  )
}
