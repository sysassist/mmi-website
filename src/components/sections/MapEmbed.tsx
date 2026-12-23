import { ExternalLink } from "lucide-react";

export interface MapEmbedProps {
  title: string;
  address: string;
  embedUrl: string;
  externalUrl: string;
  loadLabel: string;
  openExternalLabel: string;
}

/** Google Maps embed loaded by default with an external Google Maps link. */
export function MapEmbed({
  title,
  embedUrl,
  externalUrl,
  openExternalLabel,
}: MapEmbedProps) {
  return (
    <div className="overflow-hidden rounded-[8px] border border-navy/10 bg-ivory shadow-xs">
      <iframe
        title={title}
        src={embedUrl}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-72 w-full border-0 sm:h-80"
      />
      <div className="flex justify-end border-t border-navy/10 bg-white px-4 py-2.5">
        <a
          href={externalUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-navy transition-colors hover:text-gold-dark focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
        >
          <span>{openExternalLabel}</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}
