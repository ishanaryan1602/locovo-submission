import Image from "next/image";

interface ServiceCardProps {
  imageSrc: string;
  pillColor?: string;
  title: string;
  description: string;
  className?: string;
}

export function ServiceCard({
  imageSrc,
  pillColor = "#D9A94D",
  title,
  description,
  className = "",
}: ServiceCardProps) {
  return (
    <div className={`bg-white relative overflow-hidden ${className}`}  style={{
          transform: "rotate(0deg)",
          opacity: 1,
          borderRadius: "22px",
          borderWidth: "1px",
          borderStyle: "solid",
          borderColor: "#1C3B3A1A",
          boxShadow: "0px 2px 4px 0px #00000040",
        }}
>
      {/* color accent pill, top left */}
      <div
        className="absolute -top-1 left-8 z-10 w-16 h-3 rounded-full"
        style={{ backgroundColor: pillColor }}
      />
      <div
        className="relative bg-white overflow-hidden px-8 pt-10 pb-8 flex flex-col gap-2.5"
      >
        {/* service icon */}
        <div className="relative w-16 h-16">
          <Image
            src={imageSrc}
            alt={title}
            fill
            className="object-contain"
          />
        </div>
        <h3 className="font-fraunces text-6 text-[#1C3B3A]">
          {title}
        </h3>
        <p className="font-outfit text-[#1C3B3A99] font-light text-base leading-snug">
          {description}
        </p>
      </div>
    </div>
  );
}
