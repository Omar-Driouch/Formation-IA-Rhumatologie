import { useState } from "react";
import { ChevronDown } from "lucide-react";

export interface ExpectedOutputProps {
  title: string;
  content: string;
  defaultOpen?: boolean;
}

export default function ExpectedOutput({
  title,
  content,
  defaultOpen = false,
}: ExpectedOutputProps) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = `expected-${title.replace(/\W+/g, "-").toLowerCase()}`;

  return (
    <div className="rounded-[10px] border border-dashed border-brand-blue bg-[#f8fbfd] p-4">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        aria-controls={panelId}
        className="flex w-full items-center justify-between gap-3 text-left"
      >
        <span className="inline-flex items-center gap-2">
          <span className="inline-block rounded-md bg-brand-blue px-2 py-0.5 text-[11px] font-extrabold uppercase tracking-wider text-white">
            {title}
          </span>
        </span>
        <ChevronDown
          aria-hidden
          className={`h-5 w-5 text-brand-blue transition-transform ${
            open ? "rotate-180" : "rotate-0"
          }`}
        />
      </button>
      {open && (
        <pre
          id={panelId}
          className="mt-3 overflow-x-auto whitespace-pre-wrap rounded-md border border-line bg-white p-3 font-mono text-[13px] leading-relaxed text-ink"
        >
          {content}
        </pre>
      )}
    </div>
  );
}
