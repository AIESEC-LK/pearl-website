import { event } from "@/lib/content";

/** Opens the venue in Google Maps. */
export function MapLink({ className = "" }: { className?: string }) {
  return (
    <a href={event.venueMapUrl} target="_blank" rel="noopener noreferrer" className={`inline-flex min-h-11 items-center gap-2 font-semibold ${className}`}>
      <svg viewBox="0 0 24 24" className="size-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 21.5c4.5-4.6 7-8.2 7-11.5a7 7 0 1 0-14 0c0 3.3 2.5 6.9 7 11.5Z" />
        <circle cx="12" cy="10" r="2.5" />
      </svg>
      <span className="link">Open in Google Maps</span>
    </a>
  );
}
