export function FooterBottomBar() {
  return (
    <div className="max-w-6xl mx-auto border-t border-[#D9E0DE1A] mt-12 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">
      <p
        className="font-poppins"
        style={{ fontSize: "18.75px", lineHeight: "36px", letterSpacing: "2%", color: "#D9E0DE" }}
      >
        Product experience powered by{" "}
        <span
          className="font-syne font-bold underline"
          style={{ fontSize: "20px", lineHeight: "36px", color: "#D9E0DE" }}
        >
          STRIX
        </span>
      </p>

      <p
        className="font-poppins font-normal"
        style={{ fontSize: "12.6px", lineHeight: "100%", color: "#D9E0DE" }}
      >
        © 2026 Locovo. All rights reserved.
      </p>
    </div>
  );
}
