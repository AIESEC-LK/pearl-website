import Image from "next/image";
import Link from "next/link";
import { event, nav } from "@/lib/content";
import logo from "@/public/brand/logo-full-light.png";

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ocean-950 py-14 text-white">
      <div className="shell grid gap-10 md:grid-cols-[1.4fr_1fr_1fr]">
        <Image src={logo} alt={`${event.name} Sri Lanka. ${event.fullName}`} sizes="20rem" className="w-full max-w-80 self-start" />

        <nav aria-label="Footer">
          <h2 className="text-xl font-bold">Explore</h2>
          <ul className="mt-3">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="inline-flex min-h-11 items-center text-white/80 hover:text-white hover:underline">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-xl font-bold">Contact</h2>
          <p className="mt-3 text-white/80">Organised by {event.host}.</p>
          {event.contactEmail ? (
            <a href={`mailto:${event.contactEmail}`} className="inline-flex min-h-11 items-center break-all underline">
              {event.contactEmail}
            </a>
          ) : (
            <p className="mt-2 text-white/80">Contact details will be announced.</p>
          )}
          {event.social.length > 0 && (
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {event.social.map((s) => (
                <li key={s.href}>
                  <a href={s.href} className="inline-flex min-h-11 items-center underline" target="_blank" rel="noopener noreferrer">
                    {s.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
      <p className="shell mt-12 border-t border-white/15 pt-6 text-sm text-white/70">
        © 2027 {event.host}
      </p>
    </footer>
  );
}
