import { FOOTER_COLUMNS } from "@/components/constants";
import { FooterBrand } from "../footer-brand";
import { FooterLinkColumn } from "../footer-link-column";
import { FooterSocialLinks } from "../footer-social-links";
import { FooterBottomBar } from "../footer-bottom-bar";

export function FooterSection() {
  return (
    <div className="bg-[#0D2F2E] w-full px-6 sm:px-10 md:px-16 lg:px-21.25 py-10 md:py-8.25">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row md:justify-between gap-12">
        <FooterBrand />

        <div className="flex flex-wrap gap-y-10">
          {FOOTER_COLUMNS.map((column, index) => (
            <div
              key={column.title}
              className={`px-4 sm:px-8 ${index > 0 ? "border-l border-[#D9E0DE33]" : "pl-0"}`}
            >
              <FooterLinkColumn {...column} />
            </div>
          ))}
          <div className="px-4 sm:px-8 border-l border-[#D9E0DE33]">
            <FooterSocialLinks />
          </div>
        </div>
      </div>

      <FooterBottomBar />
    </div>
  );
}
