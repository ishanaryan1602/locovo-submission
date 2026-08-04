import Image from "next/image";
import { DualCtaSection } from "../dual-cta-section";

export function ComingSoonPage() {
  return (
    <div className="relative w-full py-10 md:py-15 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col gap-4 items-center bg-white">

      {/* bottom-left decoration, desktop only */}
      <Image
        src="/csbl.png"
        alt=""
        width={160}
        height={160}
        className="hidden lg:block absolute bottom-0 left-0 object-contain pointer-events-none z-99"
        style={{
          width:'220px',
          bottom:'20px'
        }}
      />

      {/* bottom-right decoration, desktop only */}
      <Image
        src="/csbr.png"
        alt=""
        width={160}
        height={160}
        className="hidden lg:block absolute bottom-0 right-0 object-contain pointer-events-none z-99"
        style={{
          width:'220px',
          bottom:'20px'
        }}
      />

      {/* colored box */}
      <div className="bg-[#F4EFE9] w-[95%] h-[95%] absolute top-1/2 left-1/2 -translate-1/2 rounded-lg "></div>

      {/*heading*/}
      <div className="flex w-150 max-w-full flex-col items-center gap-1 text-center z-[999]">

        <h2
          className="m-0 w-full max-w-96 text-[#1C3B3A]"
          style={{
            fontFamily: "Fraunces, serif",
            fontWeight: 400,
            fontSize: "clamp(28px, 6vw, 42px)",
            lineHeight: "47.04px",
            letterSpacing: "-0.42px",
          }}
        >
          Wellness, your way. Coming soon.
        </h2>

        <p
          className="m-0 w-full max-w-100 mt-4"
          style={{
            fontFamily: "Outfit, sans-serif",
            fontWeight: 300,
            fontSize: "clamp(15px, 2.4vw, 18px)",
            lineHeight: "27.2px",
            color: "#1C3B3AAD",
          }}
        >
          Personalized wellness services at home and exclusive experience at premium destinations.
        </p>
      </div>

      {/*find services card*/}
      <div>
        <DualCtaSection />
      </div>
    </div>
  )
}
