export const NAV_ITEMS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "How it works", href: "#how-it-works" },
  { label: "Services", href: "#services" },
  { label: "For Customers", href: "#for-customers" },
  { label: "For Professionals", href: "#for-professionals" },
] as const;
export type NavItem = (typeof NAV_ITEMS)[number];

export const SERVICES = [
  {
    title: "Massage Therapy",
    description: "Relaxation, recovery, and wellness-focused massage services at home.",
    pillColor: "#2F7D7A",
    imageSrc: "/service_1.png",
  },
  {
    title: "Beauty Services",
    description: "Personal care and beauty treatments delivered with convenience.",
    pillColor: "#D9A94D",
    imageSrc: "/service_2.png",
  },
  {
    title: "Hair Styling",
    description: "At-home styling support for everyday needs and special occasions.",
    pillColor: "#8FA872",
    imageSrc: "/service_3.png",
  },
  {
    title: "Skincare",
    description: "Personalized skincare and facial wellness services.",
    pillColor: "#2F7D7A",
    imageSrc: "/service_4.png",
  },
  {
    title: "Nails",
    description: "Convenient nail care services from experienced professionals.",
    pillColor: "#D9A94D",
    imageSrc: "/service_5.png",
  },
  {
    title: "Future Services",
    description: "Physiotherapy, chiropractic, yoga, personal training, acupuncture, and more.",
    pillColor: "#8FA872",
    imageSrc: "/service_6.png",
  },
] as const;
export type Service = (typeof SERVICES)[number];

export const HOW_IT_WORKS_CARDS = [
  {
    pillText: "For Customers",
    heading: "Find wellness that fits your routine",
    accentColor: "#1C7C74",
    pillBg: "#A9C9C4",
    cardBg: "#DCEAE8",
    ctaText: "Join early access",
    steps: [
      {
        title: "Explore Services",
        description: "Browse massage, beauty, skincare, nails and more.",
      },
      {
        title: "Join the waitlist",
        description: "Tell us your city and the services you want the most.",
      },
      {
        title: "Get launch updates",
        description: "We'll notify you when Locovo becomes available near you.",
      },
      {
        title: "Book with confidence",
        description:
          "Once we launch, you'll be able to book with verified professionals.",
      },
    ],
  },
  {
    pillText: "For Professionals",
    heading: "Grow a practice with confidence",
    accentColor: "#D9A94D",
    pillBg: "#EAD6A4",
    cardBg: "#F5EDE3",
    ctaText: "Become a provider",
    steps: [
      {
        title: "Apply as a provider",
        description: "Share your services, location, and professional background.",
      },
      {
        title: "Complete verification",
        description: "Submit relevant details for review.",
      },
      {
        title: "Set your service area",
        description: "Choose where and when you'd like to work.",
      },
      {
        title: "Prepare for launch",
        description:
          "Connect with customers once provider onboarding opens after launch.",
      },
    ],
  },
] as const;

export type HowItWorksCard = (typeof HOW_IT_WORKS_CARDS)[number];

export const WHY_LOCOVO_FEATURES = [
  {
    iconSrc: "/wl11.png",
    iconAlt: "Convenient",
    title: "Convenient",
    description: "Book wellness services without travelling across the city.",
    iconBg: "bg-teal-50",
  },
  {
    iconSrc: "/wl12.png",
    iconAlt: "Trust-focused",
    title: "Trust-focused",
    description: "Professionals go through a verification process before joining.",
    iconBg: "bg-sky-50",
  },
  {
    iconSrc: "/wl13.png",
    iconAlt: "Human & personal",
    title: "Human & personal",
    description: "Designed around comfort, safety, and a quality experience.",
    iconBg: "bg-orange-50",
  },
  {
    iconSrc: "/wl14.png",
    iconAlt: "Built for Canada",
    title: "Built for Canada",
    description: "Launching region by region based on customer and provider demand.",
    iconBg: "bg-teal-50",
  },
];

export type WhyLocovoFeature = (typeof WHY_LOCOVO_FEATURES)[number];

export const SAFETY_NOTES = [
  {
    iconSrc: "/wl21.png",
    iconAlt: "Professional background review",
    title: "Professional background review",
    iconBg: "bg-teal-50",
  },
  {
    iconSrc: "/wl22.png",
    iconAlt: "Ratings & reviews after marketplace launch",
    title: "Ratings & reviews after marketplace launch.",
    iconBg: "bg-orange-50",
  },
  {
    iconSrc: "/wl23.png",
    iconAlt: "Licence & certification checks",
    title: "Licence & certification checks.",
    iconBg: "bg-sky-50",
  },
  {
    iconSrc: "/wl24.png",
    iconAlt: "Support & escalation process",
    title: "Support & escalation process",
    iconBg: "bg-sky-50",
  },
  {
    iconSrc: "/wl25.png",
    iconAlt: "Identity verification",
    title: "Identity verification",
    iconBg: "bg-teal-50",
  },
  {
    iconSrc: "/wl26.png",
    iconAlt: "Insurance details where applicable",
    title: "Insurance details where applicable",
    iconBg: "bg-orange-50",
  },
] as const;

export type SafetyNote = (typeof SAFETY_NOTES)[number];

export const CITY_OPTIONS = [
  {
    label: "Toronto",
    active: true,
  },
  {
    label: "Vancouver",
    active: true,
  },
  {
    label: "Calgary",
    active: false,
  },
  {
    label: "Ottawa",
    active: false,
  },
  {
    label: "Montréal",
    active: false,
  },
  {
    label: "Edmonton",
    active: false,
  },
  {
    label: "+ your city",
    active: false,
  },
] as const;

export type CityOption = (typeof CITY_OPTIONS)[number];

export const PROVIDER_BENEFITS = [
  { text: "Reach new customers" },
  { text: "Build your professional profile" },
  { text: "Work on a flexible schedule" },
  { text: "Join before public launch" },
  { text: "Be part of a safety-first marketplace" },
] as const;

export type ProviderBenefit = (typeof PROVIDER_BENEFITS)[number];

export const FAQ_ITEMS = [
  {
    question: "Is the platform live now?",
    answer: "Not yet. This is an early access website to understand demand and prepare for launch.",
  },
  {
    question: "Which cities will you launch in?",
    answer: "We're launching region by region based on customer and provider demand, starting with major Canadian cities.",
  },
  {
    question: "Are providers verified?",
    answer: "Yes. Every professional goes through a verification process, including background review and identity checks, before joining.",
  },
  {
    question: "Can professionals apply now?",
    answer: "Yes! You can apply as a provider today and we'll reach out as onboarding opens in your area.",
  },
  {
    question: "Is joining early access free?",
    answer: "Completely free. It's just a way for us to notify you as soon as Locovo launches in your city.",
  },
] as const;

export type FaqItem = (typeof FAQ_ITEMS)[number];

export interface CtaPanelConfig {
  iconSrc: string;
  iconAlt: string;
  iconBg: string;
  heading: string;
  description: string;
  buttonText: string;
  buttonVariant: "primary" | "secondary";
  noteText: string;
  noteIconBg: string;
}

export const CTA_PANELS: CtaPanelConfig[] = [
  {
    iconSrc: "/cs1.png",
    iconAlt: "Looking for a wellness service",
    iconBg: "bg-[#E4EAE3]",
    heading: "Looking for a wellness service?",
    description:
      "Be the first to access personalized wellness services and exclusive offers.",
    buttonText: "Join early access",
    buttonVariant: "primary",
    noteText: "No spam. Just updates that matter.",
    noteIconBg: "bg-[#CFE0DD]",
  },
  {
    iconSrc: "/cs2.png",
    iconAlt: "Looking to provide a wellness service",
    iconBg: "bg-[#F5E7C8]",
    heading: "Looking to provide a wellness service?",
    description:
      "Be the first to access personalized wellness services and exclusive offers.",
    buttonText: "Become a provider",
    buttonVariant: "secondary",
    noteText: "Quick application. We'll be in touch.",
    noteIconBg: "bg-[#F0D9AE]",
  },
];

export interface FooterLink {
  label: string;
  href: string;
}

export interface FooterColumn {
  title: string;
  links: FooterLink[];
}

export const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "Company",
    links: [
      { label: "About", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Service", href: "/terms-of-service" },
    ],
  },
  {
    title: "Trust",
    links: [{ label: "Safety & Verification", href: "/safety" }],
  },
];

export type SocialPlatform = "instagram" | "whatsapp" | "twitter" | "linkedin";

export interface SocialLink {
  platform: SocialPlatform;
  href: string;
}

export const SOCIAL_LINKS: SocialLink[] = [
  { platform: "instagram", href: "https://instagram.com" },
  { platform: "whatsapp", href: "https://wa.me/" },
  { platform: "twitter", href: "https://x.com" },
  { platform: "linkedin", href: "https://linkedin.com" },
];
