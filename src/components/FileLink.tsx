import { Download } from "lucide-react";

export interface FileLinkProps {
  href: string;
  filename: string;
  caption?: string;
}

export default function FileLink({ href, filename, caption }: FileLinkProps) {
  return (
    <a
      href={href}
      download
      className="flex items-start gap-3 rounded-[10px] border border-line bg-white p-3 text-ink no-underline shadow-sm transition hover:-translate-y-px hover:border-brand-blue hover:no-underline hover:shadow-card"
    >
      <span
        aria-hidden
        className="mt-0.5 inline-flex h-8 w-8 flex-shrink-0 items-center justify-center rounded-md bg-brand-blue-soft text-brand-blue"
      >
        <Download className="h-4 w-4" />
      </span>
      <span className="flex flex-col">
        <span className="text-[13.5px] font-bold text-brand-blue-dark break-all">
          {filename}
        </span>
        {caption && (
          <span className="mt-0.5 text-[12.5px] text-muted">{caption}</span>
        )}
      </span>
    </a>
  );
}
