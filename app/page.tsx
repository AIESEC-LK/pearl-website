import type { Viewport } from "next";
import Image from "next/image";
import Link from "next/link";
import { Arrow } from "@/components/Arrow";
import { ClosingBand } from "@/components/ClosingBand";
import { Compass } from "@/components/Compass";
import { Journey } from "@/components/Journey";
import { KeyDetails } from "@/components/KeyDetails";
import { PhotoChapters } from "@/components/PhotoChapters";
import { Pillars } from "@/components/Pillars";
import { RegisterButton } from "@/components/RegisterButton";
import { Tilt } from "@/components/Tilt";
import { WordHighlight } from "@/components/WordHighlight";
import { event } from "@/lib/content";
import dancer from "@/public/art/dancer.webp";
import wordmark from "@/public/brand/wordmark-light.png";

/** The page opens on the night sky, so the phone's bars match it. */
export const viewport: Viewport = {
  themeColor: "#04202f",
};

export default function Home() {
  return (
    <>
      <Journey>
        {/* The 3D emblem comes together above the wordmark, as in the printed logo */}
        <div className="scene-step h-[170svh] items-center justify-end pb-[5svh] text-center motion-reduce:h-svh">
          <div aria-hidden="true" className="scene-shade" />
          <h1 id="hero-title" data-words>
            <Image src={wordmark} alt={`${event.name} Sri Lanka`} sizes="(min-width: 800px) 44rem, 86vw" data-wordmark className="h-auto w-[min(86vw,84svh,44rem)] [@media(max-height:29.99rem)]:w-[56svh]" />
          </h1>
          <p data-words className="lead mt-5 font-semibold">The international AIESEC conference in Sri Lanka</p>
          <p data-words className="mt-1 text-white/85">
            {event.dateLabel || event.venue
              ? `${event.dateLabel ?? "Dates to be announced"}, ${event.venue ?? "venue to be announced"}`
              : "Dates and venue will be announced soon"}
          </p>
          <div data-words className="mt-6 mx-auto flex w-full max-w-72 flex-col gap-3 sm:w-auto sm:max-w-none sm:flex-row sm:justify-center">
            <RegisterButton className="btn btn-primary btn-lg px-10" />
            <Link href="/agenda" className="btn btn-light btn-lg bg-ocean-950/40">
              See the agenda
            </Link>
          </div>
        </div>
      </Journey>

      <KeyDetails />

      <section aria-labelledby="meet-title" className="relative isolate overflow-hidden">
        <Compass className="absolute top-1/2 -right-60 -z-10 w-[58rem] max-w-none -translate-y-1/2 text-coral-500/25" />
        <div className="shell section grid items-center gap-12 lg:grid-cols-2">
          <div>
            <h2 id="meet-title" className="h-hero text-ocean-950">
              Where leaders <span className="text-lotus-600">meet</span>
            </h2>
            <p className="lead mt-7 max-w-lg text-ink-soft">
              {event.fullName}. A 5-day experience that connects people, ideas and opportunities across borders.
            </p>
            <Link href="/about" className="btn btn-primary btn-lg mt-8">
              Discover PEARL
              <Arrow />
            </Link>
          </div>
          <Tilt className="relative mx-auto aspect-square w-full max-w-[38rem]">
            <div className="sun absolute inset-[9%]" />
            <Image src={dancer} alt="A Kandyan dancer leaping in a silver headdress" sizes="(min-width: 1024px) 38rem, 90vw" className="tilt-near absolute inset-0 size-full object-contain" />
          </Tilt>
        </div>
      </section>

      {/* The reason for the name, lit word by word */}
      <section aria-labelledby="why-title" className="on-dark section relative isolate overflow-hidden bg-ocean-950 text-white">
        <Compass className="absolute top-1/2 -right-72 -z-10 w-[60rem] max-w-none -translate-y-1/2 text-white/10" />
        <div className="shell">
          <h2 id="why-title" className="text-3xl font-semibold text-saffron-300">
            Why Sri Lanka
          </h2>
          <WordHighlight
            className="mt-7 max-w-5xl font-display text-[clamp(2.25rem,1.3rem+3.8vw,4.75rem)] leading-[1.02] font-semibold"
            text="Sri Lanka has long been called the *Pearl* *of* *the* *Indian* *Ocean*, a meeting point for people travelling between shores. In 2027 it brings AIESEC leaders together to do the same."
          />
        </div>
      </section>

      <section aria-labelledby="pillars-title" className="section">
        <div className="shell">
          <h2 id="pillars-title" className="h-section mb-12 max-w-3xl text-ocean-950">
            Three things you will <span className="text-lotus-600">work on</span>
          </h2>
          <Pillars />
        </div>
      </section>

      <PhotoChapters
        id="island"
        title="Sri Lanka beyond the conference"
        intro="Stay a few days longer. Beaches, misty tea country and ancient cities are all within reach."
      />

      <ClosingBand />
    </>
  );
}
