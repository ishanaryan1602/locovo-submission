interface FaqItemProps {
  question: string;
  answer: string;
  isOpen: boolean;
  onToggle: () => void;
}

export function FaqItem({ question, answer, isOpen, onToggle }: FaqItemProps) {
  return (
    <div className="w-full bg-white rounded-2xl border border-[#1C3B3A1A] shadow-[0px_2px_4px_0px_#00000010] overflow-hidden transition-all">
      <button
        type="button"
        onClick={onToggle}
        className="w-full flex items-center justify-between gap-4 px-8 py-5 text-left"
      >
        <span className="font-outfit font-semibold text-[15px] text-[#1C3B3A]">
          {question}
        </span>
        <span
          className={`shrink-0 w-7 h-7 rounded-full flex items-center justify-center font-outfit text-base transition-colors ${
            isOpen ? "bg-[#F0D9AE] text-[#1C3B3A]" : "bg-[#E4EAE3] text-[#1C3B3A]"
          }`}
        >
          {isOpen ? "×" : "+"}
        </span>
      </button>

      <div
        className={`grid transition-all duration-300 ease-in-out ${
          isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
        }`}
      >
        <div className="overflow-hidden">
          <p className="px-8 pb-5 font-outfit text-sm text-[#1C3B3A99] leading-relaxed">
            {answer}
          </p>
        </div>
      </div>
    </div>
  );
}
