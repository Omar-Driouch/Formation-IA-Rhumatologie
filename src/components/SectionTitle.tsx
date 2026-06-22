import type { ReactNode } from "react";

export default function SectionTitle({ children }: { children: ReactNode }) {
  return (
    <h2 className="mb-3 text-[22px] font-bold text-brand-blue-dark">{children}</h2>
  );
}
