import { Info } from "lucide-react";

interface InfoNoteProps {
  text: string;
  className?: string;
}

export function InfoNote({ text, className = "" }: InfoNoteProps) {
  return (
    <div className={`inline-flex items-center gap-2 ${className}`}>
      <Info size={16} color="#1C3B3A" className="shrink-0 mt-1.5" />
      <p
        className="font-outfit mt-2"
        style={{
          fontWeight: 400,
          fontSize: "12px",
          lineHeight: "20.8px",
          letterSpacing: "0%",
          verticalAlign: "middle",
          color: "#1C3B3A",
        }}
      >
        {text}
      </p>
    </div>
  );
}
