import { FaqList } from "../faq-list";
import { SectionEyebrow, SectionHeading } from "../section-heading";

export function FAQPage() {
  return (
    // repeating pattern background
    <div
      className="relative w-full py-16 md:py-30 px-5 sm:px-8 md:px-16 lg:px-24 xl:px-40 flex flex-col justify-start gap-10 items-center md:min-h-222.5"
      style={{
        backgroundColor: "#F8F7F3",
        backgroundImage: "url('/faq.png')",
        backgroundRepeat: "repeat",
        backgroundSize:"1200px 470px",
      }}
    >
      {/*heading*/}
      <div className="flex flex-col gap-4 items-end">
        <SectionEyebrow label="FAQ" className="justify-center w-fit mx-auto mb-3" />
        <SectionHeading className="text-right">
          Questions, answered
        </SectionHeading>
      </div>

      {/*FAQ list*/}
      <FaqList />
    </div>
  );
}
