import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { getCaseBySlug } from "@/data/program";
import type { AgendaSlot } from "@/data/program";

export interface AgendaTableProps {
  slots: AgendaSlot[];
}

export default function AgendaTable({ slots }: AgendaTableProps) {
  const { t } = useTranslation();
  return (
    <div className="overflow-x-auto rounded-[12px] border border-line bg-card shadow-card">
      <table className="w-full border-collapse">
        <caption className="sr-only">Agenda de la semaine</caption>
        <thead>
          <tr>
            <th
              scope="col"
              className="bg-brand-blue-soft px-3.5 py-2.5 text-left text-[12px] font-bold uppercase tracking-[0.05em] text-brand-blue-dark"
            >
              {t("agenda.colTime")}
            </th>
            <th
              scope="col"
              className="bg-brand-blue-soft px-3.5 py-2.5 text-left text-[12px] font-bold uppercase tracking-[0.05em] text-brand-blue-dark"
            >
              {t("agenda.colCase")}
            </th>
          </tr>
        </thead>
        <tbody>
          {slots.map((slot) => {
            const cas = getCaseBySlug(slot.caseSlug);
            if (!cas) return null;
            const num = String(cas.number).padStart(2, "0");
            return (
              <tr key={slot.caseSlug} className="border-t border-line align-top">
                <td className="w-[140px] whitespace-nowrap px-3.5 py-2.5 text-[14px] font-bold text-brand-blue">
                  {slot.time}
                </td>
                <td className="px-3.5 py-2.5 text-[14px]">
                  <Link
                    to={`/cas/${cas.slug}`}
                    className="inline-flex items-baseline gap-2 text-ink no-underline hover:underline"
                  >
                    <span className="inline-block rounded-md bg-brand-blue px-1.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
                      CAS {num}
                    </span>
                    <span className="font-semibold">{cas.title}</span>
                  </Link>
                  <span className="mt-1 block text-[12.5px] text-muted">
                    {slot.module}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
