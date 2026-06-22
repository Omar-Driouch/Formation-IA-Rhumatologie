import type { HTMLAttributes, ReactNode } from "react";

export interface PanelProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

export default function Panel({ children, className = "", ...rest }: PanelProps) {
  return (
    <div className={`panel ${className}`} {...rest}>
      {children}
    </div>
  );
}
