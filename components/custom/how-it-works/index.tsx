import StepCard from "../step-card"
import { HOW_IT_WORKS_CARDS } from "@/components/constants"

export function HowItWorksPage() {
  return (
    // repeating pattern background
    <div id="how-it-works" className="relative w-full py-10 md:py-15 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-4 items-center" style={{
      backgroundImage: "url('/hiw_bg.png')",
      backgroundRepeat: "repeat",

    }}>
      {/*heading*/}
      <div className="flex w-150 max-w-full flex-col items-center gap-1 text-center">
        <p
          className="m-0 p-0 uppercase text-[#2F7D7A]! font-semibold max-w-155"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 600,
            fontSize: "12px",
            lineHeight: "19.2px",
            letterSpacing: "2.16px",
          }}
        >
          HOW IT WORKS
        </p>

        <h2
          className="m-0 w-full max-w-149.5 text-[#1C3B3A]"
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 400,
            fontSize: "clamp(28px, 6vw, 42px)",
            lineHeight: "47.04px",
            letterSpacing: "-0.42px",
          }}
        >
          How the platform will work
        </h2>

        <p
          className="m-0 w-full max-w-155 mt-4"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 300,
            fontSize: "clamp(15px, 2.4vw, 18px)",
            lineHeight: "27.2px",
            color: "#1C3B3AAD",
          }}
        >
          Simple on both sides of the marketplace — whether you&apos;re booking
          wellness at home or growing your practice.
        </p>
      </div>

      {/* client info card */}
      <div className="w-full flex flex-col md:flex-row justify-center gap-10 mt-8">
        {HOW_IT_WORKS_CARDS.map((card) => (
          <StepCard
            key={card.pillText}
            pillText={card.pillText}
            heading={card.heading}
            accentColor={card.accentColor}
            pillBg={card.pillBg}
            cardBg={card.cardBg}
            ctaText={card.ctaText}
            steps={card.steps}
          />
        ))}
      </div>
    </div>
  )
}
