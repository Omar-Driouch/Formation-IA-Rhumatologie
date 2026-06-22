import { useTranslation } from "react-i18next";

export default function SiteFooter() {
  const { t } = useTranslation();
  return (
    <footer className="mt-6 border-t border-line bg-white py-6 text-[13px] text-muted">
      <div className="wrap text-center">{t("footer.tagline")}</div>
    </footer>
  );
}
