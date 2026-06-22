import { useTranslation } from "react-i18next";
import Hero from "@/components/Hero";
import Panel from "@/components/Panel";
import SectionTitle from "@/components/SectionTitle";
import RuleCard from "@/components/RuleCard";
import WeekHeader from "@/components/WeekHeader";
import CaseCard from "@/components/CaseCard";
import Callout from "@/components/Callout";
import {
  CLOSING_MESSAGE,
  LEARNING_OBJECTIVES,
  PEDAGOGICAL_KIT,
  PROGRAM_META,
  SAFETY_RULES,
  WEEKS,
  getCaseBySlug,
} from "@/data/program";

export default function LandingPage() {
  const { t } = useTranslation();

  const chips = [
    { label: "Référence", value: PROGRAM_META.reference },
    { label: "Durée totale", value: PROGRAM_META.totalDuration },
    { label: "Rythme", value: PROGRAM_META.rhythm },
    { label: "Jour & horaire", value: PROGRAM_META.schedule },
    { label: "Public", value: PROGRAM_META.audience },
    { label: "Cas d'usage", value: `${PROGRAM_META.caseCount} ateliers guidés` },
  ];

  return (
    <>
      <Hero
        eyebrow={t("landing.eyebrow")}
        title="Rhumatologue augmenté par l'IA générative"
        subtitle={
          <>
            17 cas d'usage concrets, sécurisés et directement applicables, répartis
            sur <b>4 semaines</b> — un rendez-vous hebdomadaire de 2 heures le jeudi
            soir, pour intégrer l'IA dans votre pratique sans bouleverser votre
            agenda.
          </>
        }
        chips={chips}
        cta={{ to: "/agenda", label: t("landing.cta") }}
      />

      <div className="wrap">
        {/* Positionnement */}
        <section className="py-6">
          <SectionTitle>{t("landing.positionnementTitle")}</SectionTitle>
          <Panel>
            <p className="m-0 text-[15px] leading-relaxed text-muted">
              Cette formation aide le rhumatologue à intégrer l'IA générative dans
              sa pratique quotidienne, de manière{" "}
              <b className="text-ink">utile, réaliste, sécurisée et éthique</b>.
              L'objectif n'est pas de remplacer le raisonnement médical, mais de
              transformer l'IA en assistant de productivité, de synthèse, de
              communication et de recherche. Format{" "}
              <b className="text-ink">use-case first</b> : chaque séance ouvre un
              prompt prêt à copier, un exemple de résultat attendu et tout le
              matériel à télécharger.
            </p>
          </Panel>
        </section>

        {/* Objectifs */}
        <section className="py-6">
          <SectionTitle>{t("landing.objectivesTitle")}</SectionTitle>
          <p className="mb-3 text-[15px] text-muted">
            {t("landing.objectivesIntro")}
          </p>
          <ul className="grid list-none grid-cols-1 gap-2.5 p-0 md:grid-cols-2 lg:grid-cols-3">
            {LEARNING_OBJECTIVES.map((o) => (
              <li
                key={o.number}
                className="rounded-[10px] border border-line border-l-4 border-l-brand-blue bg-card px-3.5 py-2.5 text-[14px]"
              >
                <b className="mr-1.5 text-brand-blue-dark">{o.number}.</b>
                {o.text}
              </li>
            ))}
          </ul>
        </section>

        {/* Règles */}
        <section className="py-6">
          <SectionTitle>{t("landing.rulesTitle")}</SectionTitle>
          <p className="mb-3 text-[15px] text-muted">{t("landing.rulesIntro")}</p>
          <ul className="grid list-none grid-cols-1 gap-3 p-0 md:grid-cols-2 lg:grid-cols-3">
            {SAFETY_RULES.map((r) => (
              <li key={r.number}>
                <RuleCard
                  number={r.number}
                  title={r.title}
                  description={r.description}
                />
              </li>
            ))}
          </ul>
        </section>

        {/* Cas par semaine */}
        <section className="py-6">
          <SectionTitle>{t("landing.casesTitle")}</SectionTitle>
          <p className="mb-3 text-[15px] text-muted">{t("landing.casesIntro")}</p>
          {WEEKS.map((week) => (
            <div key={week.number}>
              <WeekHeader
                weekLabel={`Semaine ${week.number}`}
                schedule={week.schedule}
                theme={week.theme}
              />
              <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                {week.caseSlugs
                  .map((slug) => getCaseBySlug(slug))
                  .filter((c): c is NonNullable<typeof c> => Boolean(c))
                  .map((c) => (
                    <CaseCard
                      key={c.slug}
                      number={c.number}
                      badge={c.badge}
                      title={c.title}
                      description={c.shortDescription}
                      slug={c.slug}
                    />
                  ))}
              </div>
            </div>
          ))}
        </section>

        {/* Kit pédagogique */}
        <section className="py-6">
          <SectionTitle>{t("landing.kitTitle")}</SectionTitle>
          <Panel>
            <ul className="grid list-none grid-cols-1 gap-x-4 gap-y-0 p-0 md:grid-cols-2">
              {PEDAGOGICAL_KIT.map((item) => (
                <li
                  key={item}
                  className="border-b border-dashed border-line py-1.5 text-[13.5px]"
                >
                  📎 {item}
                </li>
              ))}
            </ul>
          </Panel>
        </section>

        {/* Message clé */}
        <section className="py-6">
          <Callout variant="amber" title={t("landing.keyMessageLabel")}>
            {CLOSING_MESSAGE}
          </Callout>
        </section>
      </div>
    </>
  );
}
