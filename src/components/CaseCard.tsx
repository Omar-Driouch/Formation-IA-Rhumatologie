import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";

export interface CaseCardProps {
  number: number;
  badge: string;
  title: string;
  description: string;
  slug: string;
}

export default function CaseCard({
  number,
  badge,
  title,
  description,
  slug,
}: CaseCardProps) {
  const { t } = useTranslation();
  const num = String(number).padStart(2, "0");
  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3 }}
    >
      <Link
        to={`/cas/${slug}`}
        className="group flex h-full flex-col rounded-[12px] border border-line bg-card p-4 text-ink no-underline shadow-card transition hover:-translate-y-0.5 hover:no-underline hover:shadow-card-hover"
      >
        <div className="mb-2 flex items-center justify-between gap-2">
          <span className="inline-block rounded-md bg-brand-blue px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
            CAS {num}
          </span>
          <span className="inline-block rounded-md bg-brand-blue-soft px-2 py-0.5 text-[11px] font-bold text-brand-blue-dark">
            {badge}
          </span>
        </div>
        <h4 className="mb-1.5 text-[15px] font-bold leading-snug text-brand-blue-dark">
          {title}
        </h4>
        <p className="mb-2 flex-1 text-[13px] leading-snug text-muted">
          {description}
        </p>
        <span className="text-[13px] font-bold text-brand-blue group-hover:underline">
          {t("landing.openCase")}
        </span>
      </Link>
    </motion.div>
  );
}
