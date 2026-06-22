import { Link, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { motion } from "framer-motion";
import { ChevronRight } from "lucide-react";
import Hero from "@/components/Hero";
import Panel from "@/components/Panel";
import SectionTitle from "@/components/SectionTitle";
import PromptBlock from "@/components/PromptBlock";
import ExpectedOutput from "@/components/ExpectedOutput";
import Callout from "@/components/Callout";
import FileLink from "@/components/FileLink";
import NotFoundPage from "./NotFoundPage";
import { getAdjacentCases, getCaseBySlug } from "@/data/program";

export default function CaseDetailPage() {
  const { slug = "" } = useParams<{ slug: string }>();
  const { t } = useTranslation();
  const cas = getCaseBySlug(slug);
  if (!cas) return <NotFoundPage />;

  const { prev, next } = getAdjacentCases(cas.slug);
  const num = String(cas.number).padStart(2, "0");

  const chips = [
    { label: `Semaine ${cas.weekNumber}`, value: cas.duration },
    { label: "Badge", value: cas.badge },
    { label: "Module", value: cas.module },
  ];

  return (
    <>
      <Hero
        compact
        eyebrow={`CAS ${num} · Semaine ${cas.weekNumber}`}
        title={`Cas ${num} — ${cas.title}`}
        chips={chips}
      />

      <div className="wrap-narrow">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-1.5 py-4 text-[13px] text-muted"
        >
          <Link to="/" className="hover:underline">
            {t("caseDetail.breadcrumbProgramme")}
          </Link>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span>
            {t("caseDetail.breadcrumbWeek")} {cas.weekNumber}
          </span>
          <ChevronRight className="h-3.5 w-3.5" aria-hidden />
          <span className="font-semibold text-ink">
            {t("caseDetail.breadcrumbCase")} {num}
          </span>
        </nav>

        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-5 pb-8"
        >
          {/* Objective */}
          <section>
            <SectionTitle>🎯 {t("caseDetail.objectiveTitle")}</SectionTitle>
            <Panel>
              <p className="m-0 text-[15px]">{cas.objective}</p>
            </Panel>
          </section>

          {/* Steps */}
          <section>
            <SectionTitle>🧭 {t("caseDetail.stepsTitle")}</SectionTitle>
            <Panel>
              <ol className="m-0 list-none p-0">
                {cas.steps.map((step, i) => (
                  <li
                    key={i}
                    className="relative border-t border-dashed border-line py-2.5 pl-10 text-[15px] first:border-t-0"
                  >
                    <span
                      aria-hidden
                      className="absolute left-0 top-2.5 flex h-7 w-7 items-center justify-center rounded-full bg-brand-teal text-[13px] font-bold text-white"
                    >
                      {i + 1}
                    </span>
                    {step}
                  </li>
                ))}
              </ol>
            </Panel>
          </section>

          {/* Prompt */}
          {cas.prompt && (
            <section>
              <SectionTitle>⌨️ {t("caseDetail.promptTitle")}</SectionTitle>
              <Panel>
                <PromptBlock
                  label={`✅ Prompt — Cas ${num}`}
                  prompt={cas.prompt}
                />
              </Panel>
            </section>
          )}

          {/* Expected output */}
          {cas.expectedOutput && (
            <section>
              <SectionTitle>✅ {t("caseDetail.expectedTitle")}</SectionTitle>
              <Panel>
                <ExpectedOutput
                  title={t("caseDetail.expectedTitle")}
                  content={cas.expectedOutput}
                />
              </Panel>
            </section>
          )}

          {/* Safety notes */}
          {cas.safetyNotes && cas.safetyNotes.length > 0 && (
            <section>
              <SectionTitle>⚠ {t("caseDetail.safetyTitle")}</SectionTitle>
              <Callout variant="teal" title="Points de vigilance —">
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {cas.safetyNotes.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </Callout>
            </section>
          )}

          {/* Downloads */}
          {cas.downloads.length > 0 && (
            <section>
              <SectionTitle>📎 {t("caseDetail.downloadsTitle")}</SectionTitle>
              <Panel>
                <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                  {cas.downloads.map((d) => (
                    <FileLink
                      key={d.filename}
                      href={`/cas/${cas.slug}/${d.filename}`}
                      filename={d.filename}
                      caption={d.label}
                    />
                  ))}
                </div>
              </Panel>
            </section>
          )}

          {/* Prev / Next */}
          <nav
            aria-label="Navigation entre cas"
            className="mt-6 grid grid-cols-1 gap-3 border-t border-line pt-5 sm:grid-cols-2"
          >
            <Link
              to={`/cas/${prev.slug}`}
              className="flex flex-col rounded-[12px] border border-line bg-card p-4 text-ink no-underline shadow-card transition hover:-translate-y-0.5 hover:no-underline hover:shadow-card-hover"
            >
              <span className="text-[12px] font-bold uppercase tracking-wider text-brand-blue">
                {t("caseDetail.prev")}
              </span>
              <span className="mt-1 text-[14px] font-semibold text-brand-blue-dark">
                Cas {String(prev.number).padStart(2, "0")} — {prev.title}
              </span>
            </Link>
            <Link
              to={`/cas/${next.slug}`}
              className="flex flex-col rounded-[12px] border border-line bg-card p-4 text-right text-ink no-underline shadow-card transition hover:-translate-y-0.5 hover:no-underline hover:shadow-card-hover"
            >
              <span className="text-[12px] font-bold uppercase tracking-wider text-brand-blue">
                {t("caseDetail.next")}
              </span>
              <span className="mt-1 text-[14px] font-semibold text-brand-blue-dark">
                Cas {String(next.number).padStart(2, "0")} — {next.title}
              </span>
            </Link>
          </nav>
        </motion.div>
      </div>
    </>
  );
}
