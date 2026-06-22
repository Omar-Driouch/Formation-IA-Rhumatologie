import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";

export default function NotFoundPage() {
  const { t } = useTranslation();
  return (
    <div className="wrap py-16 text-center">
      <h1 className="text-3xl font-bold text-brand-blue-dark">
        {t("notFound.title")}
      </h1>
      <p className="mx-auto mt-3 max-w-prose text-muted">{t("notFound.message")}</p>
      <Link
        to="/"
        className="mt-6 inline-block rounded-[10px] bg-brand-blue px-5 py-2.5 text-[14px] font-bold text-white no-underline hover:bg-brand-blue-dark hover:no-underline"
      >
        {t("notFound.cta")}
      </Link>
    </div>
  );
}
