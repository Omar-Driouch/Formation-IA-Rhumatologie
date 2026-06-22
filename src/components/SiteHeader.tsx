import { Link, NavLink, useLocation } from "react-router-dom";
import { useTranslation } from "react-i18next";
import { Calendar, ArrowLeft, Languages } from "lucide-react";

export default function SiteHeader() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const isLanding = location.pathname === "/";

  const toggleLang = () => {
    void i18n.changeLanguage(i18n.language === "fr" ? "en" : "fr");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-line bg-white/85 backdrop-blur">
      <div className="wrap flex h-14 items-center justify-between gap-3">
        <Link
          to="/"
          aria-label={t("header.title")}
          className="flex items-center gap-2.5 text-brand-blue-dark no-underline hover:no-underline"
        >
          <img
            src="/logo.png"
            alt=""
            aria-hidden
            className="h-9 w-9 rounded-[8px] object-contain"
          />
          <span className="text-[15px] font-bold leading-tight">
            {t("header.title")}
          </span>
        </Link>

        <nav className="flex items-center gap-2" aria-label="Primary">
          {!isLanding && (
            <NavLink
              to="/"
              className="inline-flex items-center gap-1.5 rounded-[10px] bg-brand-blue px-3 py-1.5 text-[13px] font-semibold text-white no-underline shadow-sm transition hover:-translate-y-px hover:bg-brand-blue-dark hover:no-underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              {t("nav.programme")}
            </NavLink>
          )}
          <NavLink
            to="/agenda"
            className={({ isActive }) =>
              `inline-flex items-center gap-1.5 rounded-[10px] px-3 py-1.5 text-[13px] font-semibold no-underline shadow-sm transition hover:-translate-y-px hover:no-underline ${
                isActive
                  ? "bg-brand-teal text-white"
                  : "bg-brand-teal text-white hover:bg-[#13776b]"
              }`
            }
          >
            <Calendar className="h-4 w-4" aria-hidden />
            {t("nav.agenda")}
          </NavLink>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t("language.switchTo")}
            className="inline-flex items-center gap-1.5 rounded-[10px] border border-line bg-white px-2.5 py-1.5 text-[12px] font-bold uppercase tracking-wider text-brand-blue-dark transition hover:bg-brand-blue-soft"
          >
            <Languages className="h-4 w-4" aria-hidden />
            {i18n.language === "fr" ? "EN" : "FR"}
          </button>
        </nav>
      </div>
    </header>
  );
}
