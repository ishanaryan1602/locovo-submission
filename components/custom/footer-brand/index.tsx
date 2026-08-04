import { Logo } from "../logo";

export function FooterBrand() {
  return (
    <div className="max-w-[320px]">
      <Logo />
      <p
        className="font-poppins font-normal mt-4"
        style={{ maxWidth: "288px", fontSize: "13.5px", lineHeight: "150%", color: "#D9E0DE" }}
      >
        Join the early access list and help decide where Locovo launches first.
      </p>
    </div>
  );
}
