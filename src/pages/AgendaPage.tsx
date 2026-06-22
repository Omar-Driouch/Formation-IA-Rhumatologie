import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Hero from "@/components/Hero";
import WeekHeader from "@/components/WeekHeader";
import AgendaTable from "@/components/AgendaTable";
import { AGENDA, PROGRAM_META, WEEKS } from "@/data/program";
import type { WeekNumber } from "@/data/program";

export default function AgendaPage() {
  const { t } = useTranslation();

  const chips = [
    { label: "Durée totale", value: PROGRAM_META.totalDuration },
    { label: "Rythme", value: PROGRAM_META.rhythm },
    { label: "Jour & horaire", value: PROGRAM_META.schedule },
    { label: "Cas d'usage", value: `${PROGRAM_META.caseCount} ateliers répartis` },
  ];

  return (
    <>
      <Hero
        compact
        eyebrow={t("landing.eyebrow")}
        title={t("agenda.title")}
        subtitle={t("agenda.subtitle")}
        chips={chips}
      >
        <Link
          to="/"
          className="mt-4 inline-block rounded-[10px] border border-white/25 bg-white/15 px-4 py-2 text-[13px] font-semibold text-white no-underline hover:bg-white/25 hover:no-underline"
        >
          {t("agenda.back")}
        </Link>
      </Hero>

      <div className="wrap">
        <section className="py-6">
          {WEEKS.map((week) => (
            <div key={week.number} className="mb-8">
              <WeekHeader
                weekLabel={`Semaine ${week.number}`}
                schedule={week.schedule}
                theme={week.theme}
              />
              <AgendaTable slots={AGENDA[week.number as WeekNumber]} />
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
