import Image from "next/image";

interface WhyLocovoFeatureCardProps {
  iconSrc: string;
  iconAlt: string;
  title: string;
  description: string;
  iconBg?: string;
}

export function WhyLocovoFeatureCard({
  iconSrc,
  iconAlt,
  title,
  description,
  iconBg = "bg-teal-50",
}: WhyLocovoFeatureCardProps) {
  return (
    // gradient border wrapper
    <div
      className="bg-linear-to-t from-gray-100 to-teal-100 p-[2px] max-w-75 overflow-hidden"
      style={{
        borderTopLeftRadius: "120px",
        borderTopRightRadius: "120px",
        borderBottomRightRadius: "20px",
        borderBottomLeftRadius: "20px",
        boxShadow: "0px 2px 4px 0px #00000040"
      }}
    >
      <div className="flex flex-col items-center text-center bg-white  px-6 pt-10 pb-9 gap-3.5 h-full"
        style={{
          borderTopLeftRadius: "120px",
          borderTopRightRadius: "120px",
          borderBottomRightRadius: "20px",
          borderBottomLeftRadius: "20px",
        }}>
        <div
          className={`relative w-14 h-14 rounded-full flex items-center justify-center ${iconBg}`}
        >
          <Image src={iconSrc} alt={iconAlt} width={28} height={28} className="object-contain" />
        </div>
        <h3 className="text-lg font-fraunces font-normal text-[#1C3B3A]">
          {title}
        </h3>
        <p className="text-sm font-light leading-5.25 max-w-51.75">
          {description}
        </p>
      </div>
    </div>
  );
}
