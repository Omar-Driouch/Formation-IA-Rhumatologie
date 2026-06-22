export interface RuleCardProps {
  number: number;
  title: string;
  description: string;
}

export default function RuleCard({ number, title, description }: RuleCardProps) {
  return (
    <div className="relative rounded-[10px] border border-line border-l-4 border-l-brand-teal bg-card p-3.5">
      <span
        aria-hidden
        className="absolute -left-2.5 -top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-teal text-[13px] font-bold text-white shadow-sm"
      >
        {number}
      </span>
      <b className="mb-1 block text-[14px] text-brand-blue-dark">{title}</b>
      <p className="m-0 text-[13px] leading-snug text-muted">{description}</p>
    </div>
  );
}
