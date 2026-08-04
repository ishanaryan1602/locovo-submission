import { InputHTMLAttributes, SelectHTMLAttributes, ReactNode } from "react";

interface FormFieldProps {
  label: string;
  children: ReactNode;
  className?: string;
}

export function FormField({ label, children, className = "" }: FormFieldProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="font-outfit font-semibold text-[12.5px] leading-5 tracking-[0.5px] text-[#1C3B3ABF]">
        {label}
      </label>
      {children}
    </div>
  );
}

const inputBaseClasses =
  "w-full h-[49px] rounded-[13px] border border-[#1C3B3A1A] bg-[#F7F5F0] px-4 font-outfit text-sm text-[#1C3B3A] placeholder:text-[#1C3B3A66] focus:outline-none focus:ring-2 focus:ring-[#2F7D7A40] transition-shadow";

export function FormInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input className={inputBaseClasses} {...props} />;
}

export function FormSelect({
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select className={`${inputBaseClasses} appearance-none`} {...props}>
      {children}
    </select>
  );
}
