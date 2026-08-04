import { CtaButton } from "../reusable-cta"
import { SAFETY_NOTES } from "@/components/constants"
import { FeatureCard } from "../feature-card"
import Image from 'next/image'

export function SafetyAndVerificationPage() {
  return (
    <div className="relative w-full py-10 md:py-15 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-4 items-center overflow-hidden">

      {/* left decoration, desktop only */}
      <div
        className="hidden lg:block absolute pointer-events-none"
        style={{
          width: "434.60418701171875px",
          height: "305.6494140625px",
          top: "59.55px",
          left: "-57.74px",
          opacity: 0.45,
        }}
      >
        <Image
          src="/svls.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/* right decoration, desktop only */}
      <div
        className="hidden lg:block absolute pointer-events-none"
        style={{
          width: "373.1164855957031px",
          height: "282.2221984863281px",
          top: "17.09px",
          right: "-20px",
          opacity: 0.45,
        }}
      >
        <Image
          src="/svrs.png"
          alt=""
          fill
          className="object-contain"
        />
      </div>

      {/*heading*/}
      <div className="flex w-150 max-w-full flex-col items-center gap-6 text-center">
        <p
          className="m-0 p-0 text-[#D4A24C] uppercase font-semibold max-w-155"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 600,
            fontSize: "12px",
            lineHeight: "19.2px",
            letterSpacing: "2.16px",
          }}
        >
          Safety & verification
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
          Safety and trust are built
          into the platform.
        </h2>

        <p
          className="m-0 w-full max-w-155"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 300,
            fontSize: "clamp(15px, 2.4vw, 18px)",
            lineHeight: "27.2px",
            color: "#1C3B3AAD",
          }}
        >
          Before launching the marketplace, we&apos;re building a verification-
          first foundation for both customers and providers.
        </p>


        {/* cta button */}
        <CtaButton variant="secondary" className="w-full sm:w-116 px-5!" style={{ boxShadow: "0px 8px 24px 0px #D4A24C52" }} >Learn about safety</CtaButton>
      </div>

      {/* client info card */}
      <div className="w-full max-w-[956px] mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mt-10 justify-items-center">
        {SAFETY_NOTES.map((note) => (
          <FeatureCard
            key={note.title}
            className="max-w-[300px] w-full"
            icon={
              <div
                className={`w-15 h-15 shrink-0 rounded-full flex items-center justify-center ${note.iconBg}`}
              >
                <Image
                  src={note.iconSrc}
                  alt={note.iconAlt}
                  width={22}
                  height={22}
                  className="object-contain w-7.25 h-7.25"
                />
              </div>
            }
            text={note.title}
          />
        ))}
      </div>
    </div>
  )
}
