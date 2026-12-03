import Image, { type StaticImageData } from "next/image";
import { event } from "@/lib/content";
import emblem from "@/public/brand/emblem.png";
import { Compass } from "./Compass";
import { Tilt } from "./Tilt";

type Props = {
  title: string;
  /** The second line of the title, in crimson. */
  accent: string;
  /** The page's name in Sinhala and Tamil. */
  local: { si: string; ta: string };
  intro: string;
  /** A cut-out illustration that stands on the crimson sun. Without one, the compass shows. */
  art?: { src: StaticImageData; alt: string };
  children?: React.ReactNode;
};

/** The first screen of every inner page. */
export function PageHero({ title, accent, local, intro, art, children }: Props) {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className="wave-border" />
      <Compass className="absolute top-1/2 -right-60 -z-10 w-[56rem] max-w-none -translate-y-1/2 text-coral-500/20" />
      <div className="shell grid items-center gap-10 py-12 lg:min-h-[min(46rem,calc(100svh-var(--header-h)-3rem))] lg:grid-cols-2 lg:gap-12 lg:py-16">
        <div>
          <p className="inline-flex items-center gap-2.5 rounded-full border border-ocean-900/15 bg-white/70 py-1.5 pr-5 pl-2.5 font-semibold text-ocean-900">
            <Image src={emblem} alt="" sizes="40px" className="h-5 w-auto" />
            {event.name}, Sri Lanka
          </p>
          <p className="mt-7 flex items-center gap-4 text-lg text-lotus-600">
            <span aria-hidden="true" className="h-px w-10 bg-current" />
            <span lang="si">{local.si}</span>
            <span lang="ta">{local.ta}</span>
          </p>
          <h1 id="page-title" className="h-hero mt-4 text-ocean-950">
            <span className="enter-line">
              <span>{title}</span>
            </span>{" "}
            <span className="enter-line text-lotus-600">
              <span style={{ "--i": 1 } as React.CSSProperties}>{accent}</span>
            </span>
          </h1>
          <p className="lead enter-fade mt-7 max-w-lg text-ink-soft">{intro}</p>
          {children && <div className="enter-fade mt-7">{children}</div>}
        </div>

        <Tilt className="relative mx-auto grid aspect-square w-full max-w-[34rem] place-items-center">
          <div className="sun absolute inset-[9%]" />
          <div className="absolute inset-[4%] rounded-full border border-lotus-600/40" />
          {art ? (
            <Image src={art.src} alt={art.alt} preload sizes="(min-width: 1024px) 34rem, 90vw" className="tilt-near absolute inset-0 size-full object-contain" />
          ) : (
            <Compass className="tilt-near relative w-[76%] text-white" />
          )}
        </Tilt>
      </div>
    </section>
  );
}
