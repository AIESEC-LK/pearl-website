import Image from "next/image";
import Link from "next/link";
import { event, nav } from "@/lib/content";
import { type Photo, photos } from "@/lib/photos";
import wordmark from "@/public/brand/wordmark-light.png";

type Credited = Photo & { credit: NonNullable<Photo["credit"]> };
const credited = Object.values(photos as Record<string, Photo>).filter((p): p is Credited => p.credit !== null);

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ocean-950 text-white">
      <div className="shell pt-20 pb-10 sm:pt-24">
        <div className="grid gap-14 border-b border-white/15 pb-16 lg:grid-cols-[1.7fr_1fr_1fr]">
          <div>
            <Image
              src={wordmark}
              alt={`${event.name}`}
              sizes="(min-width: 1024px) 28rem, 80vw"
              className="w-full max-w-md"
            />
            <p className="mt-8 max-w-sm text-lg text-white/75">
              {event.fullName}. Organised by {event.host}.
            </p>
          </div>

          <nav aria-label="Footer">
            <h2 className="label text-coral-300">Pages</h2>
            <ul className="mt-4">
              {[...nav, { href: "/register", label: "Register" }].map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="nav-link inline-flex min-h-11 items-center text-lg text-white/85 hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="label text-coral-300">Contact</h2>
            {event.contactEmail ? (
              <a href={`mailto:${event.contactEmail}`} className="link mt-4 inline-block text-lg break-all">
                {event.contactEmail}
              </a>
            ) : (
              <p className="mt-4 text-lg text-white/75">Contact details will be announced.</p>
            )}
            {event.social.length > 0 && (
              <ul className="mt-4 flex flex-wrap gap-x-6">
                {event.social.map((s) => (
                  <li key={s.href}>
                    <a href={s.href} className="link inline-flex min-h-11 items-center" target="_blank" rel="noopener noreferrer">
                      {s.label}
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-col gap-4 pt-8 text-sm text-white/60">
          <p>© 2027 {event.host}</p>
          <p className="max-w-5xl leading-relaxed">
            Photographs from Wikimedia Commons by{" "}
            {credited.map((p, i) => (
              <span key={p.credit.source}>
                <a href={p.credit.source} className="underline decoration-white/30 underline-offset-2 hover:text-white">
                  {p.credit.author}
                </a>{" "}
                (<a href={p.credit.licenseUrl} className="underline decoration-white/30 underline-offset-2 hover:text-white">{p.credit.license}</a>)
                {i < credited.length - 1 ? ", " : "."}
              </span>
            ))}
          </p>
        </div>
      </div>
    </footer>
  );
}
