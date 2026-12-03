import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { contacts, event } from "@/lib/content";
import royalTusker from "@/public/art/royal-tusker.webp";

export const metadata: Metadata = {
  title: "Contact",
  description: `Get in touch with the team behind ${event.name}.`,
};

export default function Contact() {
  return (
    <>
      <PageHero
        title="Talk to"
        accent="our team"
        local={{ si: "අප අමතන්න", ta: "தொடர்பு கொள்ள" }}
        intro="Questions about the conference, your delegation or your trip to Sri Lanka? Email or message us and we will help."
        art={{ src: royalTusker, alt: "A royal elephant in crimson and gold, carrying a crown under a golden canopy" }}
      />
      <section aria-labelledby="people-title" className="section bg-shell">
        <div className="shell">
          <h2 id="people-title" className="h-section text-ocean-950">
            Who to contact
          </h2>
          <ul className="mt-12 grid gap-8 lg:grid-cols-2">
            {contacts.map((c) => (
              <li key={c.email} className="flex flex-col rounded-3xl border-2 border-ocean-950 bg-pearl p-8 shadow-[0.6rem_0.6rem_0_var(--color-lotus-600)] sm:p-10">
                <h3 className="text-4xl font-bold text-ocean-950 sm:text-5xl">{c.name}</h3>
                <p className="mt-4 text-lg font-semibold text-lotus-600">{c.role}</p>
                <p className="text-lg text-ink-soft">{c.team}</p>
                <p className="mt-8 flex flex-wrap gap-3">
                  <a href={`mailto:${c.email}`} className="btn btn-primary max-w-full break-all">
                    {c.email}
                  </a>
                  <a href={`https://t.me/${c.telegram}`} target="_blank" rel="noopener noreferrer" className="btn btn-outline">
                    Telegram: @{c.telegram}
                  </a>
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
