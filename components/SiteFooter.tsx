import Image from "next/image";
import Link from "next/link";
import { contacts, devTeamUrl, event, hostUrl, nav, social } from "@/lib/content";
import { type Photo, photos } from "@/lib/photos";
import mcLions from "@/public/brand/mc-lions.png";
import { Arrow } from "./Arrow";

type Credited = Photo & { credit: NonNullable<Photo["credit"]> };
const credited = Object.values(photos as Record<string, Photo>).filter((p): p is Credited => p.credit !== null);

const icons: Record<(typeof social)[number]["label"], string> = {
  Facebook: "M13.5 21v-7.5H16l.5-3h-3V8.6c0-.9.4-1.6 1.7-1.6h1.4V4.3c-.3 0-1.2-.1-2.2-.1-2.3 0-3.9 1.4-3.9 4v2.3H8v3h2.5V21z",
  Instagram:
    "M8 3h8a5 5 0 0 1 5 5v8a5 5 0 0 1-5 5H8a5 5 0 0 1-5-5V8a5 5 0 0 1 5-5Zm0 2a3 3 0 0 0-3 3v8a3 3 0 0 0 3 3h8a3 3 0 0 0 3-3V8a3 3 0 0 0-3-3H8Zm4 2.8a4.2 4.2 0 1 1 0 8.4 4.2 4.2 0 0 1 0-8.4Zm0 2a2.2 2.2 0 1 0 0 4.4 2.2 2.2 0 0 0 0-4.4Zm4.6-3.3a1.1 1.1 0 1 1 0 2.2 1.1 1.1 0 0 1 0-2.2Z",
  LinkedIn: "M4.2 9.2h3.3V20H4.2zM5.8 4a1.9 1.9 0 1 1 0 3.8 1.9 1.9 0 0 1 0-3.8ZM9.7 9.2h3.1v1.5c.5-.9 1.6-1.8 3.3-1.8 3.4 0 4 2.2 4 5.1v6h-3.3v-5.3c0-1.3 0-2.9-1.8-2.9s-2 1.4-2 2.8V20H9.7z",
  X: "M3.5 4h5.2l4 5.5L17.5 4h2.3l-6 7 6.7 9h-5.2l-4.4-6-5.2 6H3.4l6.6-7.5zM6.8 5.7l9.3 12.6h1.3L8.1 5.7z",
};

export function SiteFooter() {
  return (
    <footer className="on-dark bg-ocean-950 text-white">
      <div className="shell pt-16 pb-[calc(2rem+env(safe-area-inset-bottom,0px))] sm:pt-20">
        <div className="grid gap-12 border-b border-white/15 pb-14 md:grid-cols-2 lg:grid-cols-[1.6fr_0.8fr_1.3fr] lg:gap-16">
          <div className="md:col-span-2 lg:col-span-1">
            <Image src={mcLions} alt="MC Lions 26.27, AIESEC in Sri Lanka" unoptimized className="h-auto w-[10.5rem]" />
            <p className="mt-6 max-w-md text-white/75">
              {event.name} is the international AIESEC conference in Sri Lanka, brought to you by {event.host}. AIESEC is
              a global, youth-run organisation that develops leadership in young people through cross-cultural exchange.
            </p>
            <a href={hostUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light mt-6">
              Visit {event.host}
              <Arrow />
            </a>
            <ul className="mt-6 flex gap-3">
              {social.map((s) => (
                <li key={s.href}>
                  <a
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${event.host} on ${s.label}`}
                    className="grid size-11 place-items-center rounded-full bg-white/10 transition-colors hover:bg-lotus-600"
                  >
                    <svg viewBox="0 0 24 24" className="size-5" fill="currentColor" fillRule="evenodd" aria-hidden="true">
                      <path d={icons[s.label]} />
                    </svg>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Footer">
            <h2 className="text-2xl font-semibold text-saffron-300">Quick Links</h2>
            <ul className="mt-3">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link href={item.href} className="inline-flex min-h-10 items-center text-white/80 transition-colors hover:text-white">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <h2 className="text-2xl font-semibold text-saffron-300">Contact Us</h2>
            <ul className="mt-4 space-y-5">
              {contacts.map((c) => (
                <li key={c.email}>
                  <p className="font-semibold">{c.name}</p>
                  <p className="text-sm text-white/70">
                    {c.role}, {c.team}
                  </p>
                  <a href={`mailto:${c.email}`} className="flex min-h-11 w-fit items-center text-white/85 hover:text-white">
                    <span className="link">{c.email}</span>
                  </a>
                  <p className="flex items-center gap-1.5 text-white/70">
                    Telegram:
                    <a href={`https://t.me/${c.telegram}`} target="_blank" rel="noopener noreferrer" className="flex min-h-11 items-center text-white/85 hover:text-white">
                      <span className="link">@{c.telegram}</span>
                    </a>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="pt-8 text-center text-white/80">
          Made with Love <span role="img" aria-label="love">💗</span> by{" "}
          <a href={devTeamUrl} target="_blank" rel="noopener noreferrer" className="link font-semibold text-white">
            &lt;/Dev.Team &gt;
          </a>{" "}
          of AIESEC in Sri Lanka
        </p>

        <details className="mx-auto mt-5 max-w-4xl text-center text-sm text-white/60">
          <summary className="inline-block cursor-pointer py-3 hover:text-white">Photo credits</summary>
          <p className="mt-2 leading-relaxed">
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
        </details>
      </div>
    </footer>
  );
}
