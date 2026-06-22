import type { ReactNode } from "react";

export type CalloutVariant = "amber" | "teal" | "blue" | "green";

const VARIANT_CLASSES: Record<CalloutVariant, { box: string; bold: string }> = {
  amber: {
    box: "border-[#f0dcae] border-l-4 border-l-brand-amber bg-brand-amber-soft text-[#5b4310]",
    bold: "text-[#9a6611]",
  },
  teal: {
    box: "border-[#bfe5dc] border-l-4 border-l-brand-teal bg-brand-teal-soft text-[#0e4a44]",
    bold: "text-[#0e6b5f]",
  },
  blue: {
    box: "border-[#c8ddee] border-l-4 border-l-brand-blue bg-brand-blue-soft text-[#0c3a5b]",
    bold: "text-brand-blue-dark",
  },
  green: {
    box: "border-[#bfe6cb] border-l-4 border-l-brand-green bg-brand-green-soft text-[#173d27]",
    bold: "text-[#1f7a44]",
  },
};

export interface CalloutProps {
  variant?: CalloutVariant;
  title?: ReactNode;
  children: ReactNode;
  className?: string;
}

export default function Callout({
  variant = "amber",
  title,
  children,
  className = "",
}: CalloutProps) {
  const v = VARIANT_CLASSES[variant];
  return (
    <div
      className={`rounded-[10px] border px-4 py-3 text-[14px] leading-relaxed ${v.box} ${className}`}
    >
      {title && <b className={`mr-1 font-bold ${v.bold}`}>{title}</b>}
      {children}
    </div>
  );
}
