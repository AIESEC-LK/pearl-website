import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { Highlights } from "@/components/Highlights";
import { PhotoChapters } from "@/components/PhotoChapters";
import { Pillars } from "@/components/Pillars";
import { RegisterButton } from "@/components/RegisterButton";
import { RegisterSection } from "@/components/RegisterSection";
import { WordHighlight } from "@/components/WordHighlight";
import { event } from "@/lib/content";
import { photos } from "@/lib/photos";
import wordmark from "@/public/brand/wordmark-light.png";

const delay = (i: number) => ({ "--i": i }) as React.CSSProperties;

export default function Home() {
  const facts = [
    ["Dates", event.dateLabel ?? "To be announced"],
    ["Venue", event.venue ?? "To be announced"],
    ["Host", event.host],
  ];

  return (
    <>
      {/* Screen 1: what PEARL is, where, and the one thing to do */}
      <section
        aria-labelledby="hero-title"
        className="on-dark relative isolate flex min-h-[max(38rem,calc(100svh-var(--header-h)))] flex-col justify-end overflow-hidden bg-ocean-950 text-white"
      >
        <div className="enter-media absolute inset-0 -z-10">
          <Image
            src={photos.hero.src}
            alt={photos.hero.alt}
            fill
            preload
            placeholder="blur"
            sizes="100vw"
            className="object-cover object-[30%_50%]"
          />
          {/* Darkens the lower left, where the words sit, so they read on any screen */}
          <div className="absolute inset-0 bg-[linear-gradient(to_top,rgb(4_32_47/0.94)_0%,rgb(4_32_47/0.6)_42%,rgb(4_32_47/0.05)_75%)]" />
          <div className="absolute inset-0 hidden bg-[linear-gradient(to_right,rgb(4_32_47/0.55),rgb(4_32_47/0)_60%)] lg:block" />
        </div>

        <div className="shell grid gap-12 pt-28 pb-10 sm:pb-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pb-16">
          <div className="lg:col-span-8">
            <h1 id="hero-title">
              <span className="enter-line">
                <span>
                  <Image src={wordmark} alt={event.name} preload sizes="(min-width: 640px) 24rem, 75vw" className="h-auto w-[min(75vw,24rem)]" />
                </span>
              </span>
              <span className="h-hero mt-6 block sm:mt-8">
                <span className="enter-line">
                  <span style={delay(1)}>The regional AIESEC</span>
                </span>
                <span className="enter-line">
                  <span style={delay(2)}>
                    conference in <span className="text-coral-300">Sri Lanka</span>
                  </span>
                </span>
              </span>
            </h1>
            <p className="lead enter-fade mt-7 max-w-xl text-white/85" style={delay(0)}>
              {event.fullName}: partnership meetings, joint planning and leadership sessions for AIESEC entities
              across the region.
            </p>
            <div className="enter-fade mt-9 flex flex-wrap gap-3" style={delay(1)}>
              <RegisterButton className="btn btn-primary btn-lg" />
              <Link href="/agenda" className="btn btn-light btn-lg">
                See the agenda
                <Arrow />
              </Link>
            </div>
          </div>

          <dl className="enter-fade grid grid-cols-3 border-t border-white/25 lg:col-span-4 lg:grid-cols-1" style={delay(2)}>
            {facts.map(([label, value]) => (
              <div key={label} className="py-4 pr-3 lg:flex lg:items-baseline lg:justify-between lg:gap-6 lg:border-b lg:border-white/15 lg:pr-0">
                <dt className="text-sm text-white/65">{label}</dt>
                <dd className="mt-1 font-semibold lg:mt-0 lg:text-right">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Moment: the reason for the name, lit word by word */}
      <section
        aria-labelledby="why-title"
        className="on-dark section section-screen flex flex-col justify-center bg-ocean-900 text-white"
      >
        <div className="shell grid gap-8 lg:grid-cols-12 lg:gap-12">
          <h2 id="why-title" className="text-2xl font-semibold text-coral-300 lg:col-span-3 lg:pt-3">
            Why Sri Lanka
          </h2>
          <div className="lg:col-span-9">
            <WordHighlight
              className="font-display text-[clamp(1.875rem,1.05rem+3vw,3.875rem)] leading-[1.06] font-medium tracking-[-0.03em] [font-variation-settings:'opsz'_96]"
              text="Sri Lanka has long been called the *Pearl* *of* *the* *Indian* *Ocean*, a meeting point for people travelling between shores. In 2027 it brings AIESEC leaders together to do the same."
            />
            <div className="mt-12 flex flex-col gap-6 border-t border-white/15 pt-8 sm:flex-row sm:items-center sm:justify-between">
              <p className="max-w-md text-white/75">
                PEARL is built around three commitments: stronger partnerships, faster growth in exchange, and leaders
                who think as a region.
              </p>
              <Link href="/about" className="btn btn-light shrink-0 self-start sm:self-auto">
                Read about PEARL
                <Arrow />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* The three commitments */}
      <section aria-labelledby="pillars-title" className="section section-screen">
        <div className="shell grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-[calc(var(--header-h)+3rem)]">
              <h2 id="pillars-title" className="h-section">
                Three things you will work on
              </h2>
              <p className="lead mt-6 max-w-md text-ink-soft">
                Each main day of the conference focuses on one of them, so every entity leaves with partners, practices
                and plans.
              </p>
            </div>
          </div>
          <div className="lg:col-span-7">
            <Pillars />
          </div>
        </div>
      </section>

      {/* Highlights of the programme, led by photographs */}
      <section aria-labelledby="highlights-title" className="section bg-shell">
        <div className="shell">
          <div className="mb-12 grid gap-6 lg:mb-16 lg:grid-cols-12 lg:items-end lg:gap-12">
            <h2 id="highlights-title" className="h-section lg:col-span-7">
              Moments on the programme
            </h2>
            <div className="lg:col-span-5">
              {event.agendaIsDraft && <p className="text-ink-soft">The programme is still being finalised.</p>}
              <Link href="/agenda" className="link mt-3 inline-flex items-center gap-2 font-semibold text-ocean-900">
                See the agenda
                <Arrow />
              </Link>
            </div>
          </div>
          <Highlights />
        </div>
      </section>

      {/* Moment: the island in four photographs */}
      <PhotoChapters
        id="island"
        title="Sri Lanka beyond the conference"
        intro="Stay a few days longer. Beaches, misty tea country and ancient cities are all within reach."
      />

      <RegisterSection />
    </>
  );
}
