import { useState } from "react";
import { useTranslation } from "react-i18next";
import { Check, Copy } from "lucide-react";

export interface PromptBlockProps {
  label?: string;
  prompt: string;
}

export default function PromptBlock({ label, prompt }: PromptBlockProps) {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(prompt);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1600);
    } catch {
      // fallback: select the pre content
      setCopied(false);
    }
  };

  return (
    <div className="relative rounded-[12px] border border-[#c4e7cf] border-l-4 border-l-brand-green bg-brand-green-soft p-4">
      <div className="mb-3 flex items-center justify-between gap-3">
        <span className="text-[11px] font-extrabold uppercase tracking-[0.05em] text-[#1f7a44]">
          {label ?? "✅ Prompt"}
        </span>
        <button
          type="button"
          onClick={handleCopy}
          aria-live="polite"
          className={`inline-flex items-center gap-1.5 rounded-md px-3 py-1.5 text-[13px] font-bold text-white shadow-sm transition hover:-translate-y-px ${
            copied
              ? "bg-brand-green"
              : "bg-brand-blue hover:bg-brand-blue-dark"
          }`}
        >
          {copied ? (
            <>
              <Check className="h-4 w-4" aria-hidden />
              {t("caseDetail.copied")}
            </>
          ) : (
            <>
              <Copy className="h-4 w-4" aria-hidden />
              {t("caseDetail.copy")}
            </>
          )}
        </button>
      </div>
      <pre className="overflow-x-auto whitespace-pre-wrap font-mono text-[13.5px] leading-relaxed text-[#173d27]">
        {prompt}
      </pre>
    </div>
  );
}
