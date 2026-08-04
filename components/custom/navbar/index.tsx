"use client";

import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "../logo";
import { NAV_ITEMS } from "@/components/constants";
import { CtaButton } from "../reusable-cta";

// same green used on the "Join the waitlist" button
const ACTIVE_LINK_CLASS = "text-[#1D7A6E]";

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string>(NAV_ITEMS[0].href);

  // highlight whichever section is currently scrolled into view
  useEffect(() => {
    const sections = NAV_ITEMS
      .map((item) => document.getElementById(item.href.slice(1)))
      .filter((section): section is HTMLElement => section !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveHref(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-40% 0px -55% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const scrollToSection = (href: string) => {
    document.getElementById(href.slice(1))?.scrollIntoView({ behavior: "smooth", block: "start" });
    setActiveHref(href);
    setIsOpen(false);
  };

  return (
    <nav className="relative max-w-full border rounded-[32px] lg:rounded-[90px] px-4 py-3 lg:px-[50px] lg:py-[24px] flex justify-between items-center shadow-[0px_4px_4px_0px_#00000040] bg-white">
      {/*logo*/}
      <Logo />

      {/*menu items, desktop*/}
      <ul className="hidden lg:flex items-center gap-8">
        {NAV_ITEMS.map((item) => (
          <li key={item.label}>
            <a
              href={item.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToSection(item.href);
              }}
              className={`font-poppins text-[14px] bold-md transition-colors ${
                activeHref === item.href ? ACTIVE_LINK_CLASS : ""
              }`}
            >
              {item.label}
            </a>
          </li>
        ))}
      </ul>

      {/*buttons, desktop*/}
      <div className="hidden lg:flex gap-6">
        <CtaButton variant="primary">Join the waitlist</CtaButton>
        <CtaButton variant="secondary">Become a provider</CtaButton>
      </div>

      {/*hamburger toggle, mobile/tablet*/}
      <button
        type="button"
        onClick={() => setIsOpen((open) => !open)}
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        className="lg:hidden flex items-center justify-center w-9 h-9 shrink-0 text-[#1C3B3A]"
      >
        {isOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/*mobile menu dropdown*/}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 right-0 mt-2 z-50 bg-white rounded-[24px] shadow-[0px_4px_4px_0px_#00000040] p-6 flex flex-col gap-6">
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.href);
                  }}
                  className={`font-poppins text-[14px] bold-md transition-colors ${
                    activeHref === item.href ? ACTIVE_LINK_CLASS : ""
                  }`}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex flex-col gap-3">
            <CtaButton variant="primary" className="w-full">
              Join the waitlist
            </CtaButton>
            <CtaButton variant="secondary" className="w-full">
              Become a provider
            </CtaButton>
          </div>
        </div>
      )}
    </nav>
  );
}
