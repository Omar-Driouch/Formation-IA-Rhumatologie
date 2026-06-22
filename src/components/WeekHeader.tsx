export interface WeekHeaderProps {
  weekLabel: string;
  schedule: string;
  theme: string;
}

export default function WeekHeader({ weekLabel, schedule, theme }: WeekHeaderProps) {
  return (
    <div className="mt-6 mb-2 flex flex-wrap items-center gap-3">
      <span className="rounded-[10px] bg-brand-teal px-3.5 py-1.5 text-[14px] font-bold text-white">
        {weekLabel}
      </span>
      <span className="rounded-[10px] bg-brand-blue-soft px-3 py-1.5 text-[13px] font-bold text-brand-blue-dark">
        {schedule}
      </span>
      <h3 className="m-0 text-[18px] font-bold text-brand-blue-dark">{theme}</h3>
    </div>
  );
}
