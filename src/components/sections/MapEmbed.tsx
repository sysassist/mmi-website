"use client";

import { useState } from "react";
import { ExternalLink, MapPin } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface MapEmbedProps {
  title: string;
  address: string;
  embedUrl: string;
  externalUrl: string;
  loadLabel: string;
  openExternalLabel: string;
}

/** Click-to-load Google Maps container that avoids third-party scripts on initial load. */
export function MapEmbed({
  title,
  address,
  embedUrl,
  externalUrl,
  loadLabel,
  openExternalLabel,
}: MapEmbedProps) {
  const [loaded, setLoaded] = useState(false);

  if (loaded) {
    return (
      <div className="overflow-hidden rounded-[8px] border border-navy/10 bg-ivory shadow-xs">
        <iframe
          title={title}
          src={embedUrl}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="h-72 w-full border-0 sm:h-80"
        />
      </div>
    );
  }

  return (
    <div className="flex h-72 flex-col items-center justify-center rounded-[8px] border border-navy/15 bg-ivory p-6 text-center shadow-xs sm:h-80">
      <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-navy text-gold">
        <MapPin className="h-5 w-5" aria-hidden="true" />
      </div>
      <p className="mt-4 font-serif text-lg font-semibold text-navy">{title}</p>
      <p className="mt-1.5 max-w-sm text-sm text-ink/75">{address}</p>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
        <Button type="button" variant="primary" size="sm" onClick={() => setLoaded(true)}>
          {loadLabel}
        </Button>
        <Button asChild variant="secondary" size="sm">
          <a href={externalUrl} target="_blank" rel="noopener noreferrer">
            <span>{openExternalLabel}</span>
            <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          </a>
        </Button>
      </div>
    </div>
  );
}
