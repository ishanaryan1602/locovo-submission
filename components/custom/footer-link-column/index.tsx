import { FooterColumn } from "@/components/constants";

export function FooterLinkColumn({ title, links }: FooterColumn) {
  return (
    <div className="flex flex-col gap-3">
      <h4
        className="font-poppins font-semibold"
        style={{ fontSize: "14.4px", lineHeight: "100%", color: "#E0AA5A" }}
      >
        {title}
      </h4>
      <ul className="flex flex-col gap-3">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="font-poppins font-normal hover:text-white transition-colors"
              style={{ fontSize: "13.5px", lineHeight: "100%", color: "#D9E0DE" }}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
