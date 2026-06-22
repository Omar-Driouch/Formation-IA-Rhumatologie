import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import type { ReactNode } from "react";

export interface HeroChip {
  label: string;
  value: string;
}

export interface HeroCta {
  to: string;
  label: ReactNode;
}

export interface HeroProps {
  eyebrow: string;
  title: ReactNode;
  subtitle?: ReactNode;
  chips?: HeroChip[];
  cta?: HeroCta;
  compact?: boolean;
  children?: ReactNode;
}

export default function Hero({
  eyebrow,
  title,
  subtitle,
  chips,
  cta,
  compact = false,
  children,
}: HeroProps) {
  return (
    <header
      className={`bg-hero text-white ${compact ? "py-7 md:py-9" : "py-10 md:py-12"}`}
    >
      <div className="wrap">
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.4 }}
        >
          <span className="inline-block rounded-full border border-white/25 bg-white/15 px-3 py-1 text-[12px] font-semibold uppercase tracking-[0.08em]">
            {eyebrow}
          </span>
          <h1
            className={`mt-3 font-bold leading-tight text-white ${
              compact ? "text-[24px] md:text-[28px]" : "text-[28px] md:text-[32px]"
            }`}
          >
            {title}
          </h1>
          {subtitle && (
            <p
              className={`mt-2 max-w-[760px] opacity-95 ${
                compact ? "text-[14px] md:text-[15px]" : "text-[15px] md:text-[16px]"
              }`}
            >
              {subtitle}
            </p>
          )}
          {chips && chips.length > 0 && (
            <div className="mt-5 flex flex-wrap gap-2">
              {chips.map((c) => (
                <span key={c.label} className="chip">
                  <b className="chip-eyebrow">{c.label}</b>
                  <span>{c.value}</span>
                </span>
              ))}
            </div>
          )}
          {cta && (
            <Link
              to={cta.to}
              className="mt-5 inline-flex items-center rounded-[10px] bg-white px-5 py-2.5 text-[14px] font-bold text-brand-blue-dark no-underline shadow-md transition hover:bg-[#f0f8ff] hover:no-underline"
            >
              {cta.label}
            </Link>
          )}
          {children}
        </motion.div>
      </div>
    </header>
  );
}
