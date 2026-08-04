import { FaInstagram, FaWhatsapp, FaXTwitter, FaLinkedin } from "react-icons/fa6";
import { SOCIAL_LINKS, SocialPlatform } from "@/components/constants";

const SOCIAL_ICONS: Record<SocialPlatform, typeof FaInstagram> = {
  instagram: FaInstagram,
  whatsapp: FaWhatsapp,
  twitter: FaXTwitter,
  linkedin: FaLinkedin,
};

export function FooterSocialLinks() {
  return (
    <div className="flex flex-col gap-3">
      <h4
        className="font-poppins font-semibold"
        style={{ fontSize: "14.4px", lineHeight: "100%", color: "#E0AA5A" }}
      >
        Social Links
      </h4>
      <div className="flex items-center gap-4">
        {SOCIAL_LINKS.map((social) => {
          const Icon = SOCIAL_ICONS[social.platform];
          return (
            <a
              key={social.platform}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.platform}
              className="text-[#D9E0DE] hover:text-white transition-colors"
            >
              <Icon size={24} />
            </a>
          );
        })}
      </div>
    </div>
  );
}
