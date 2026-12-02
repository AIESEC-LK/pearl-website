"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { places } from "@/lib/content";
import { photos } from "@/lib/photos";

/**
 * The island in four chapters. While the section is on screen it holds still, and each
 * photograph is uncovered from its foot over the last as the page scrolls; scrolling back
 * covers them again. With reduced motion the chapters stand side by side instead.
 */
export function PhotoChapters({ id, title, intro }: { id: string; title: string; intro: string }) {
  const track = useRef<HTMLDivElement>(null);
  const chapters = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const motion = window.matchMedia("(prefers-reduced-motion: no-preference)");

    let frame = 0;
    const update = () => {
      frame = 0;
      if (!motion.matches) {
        chapters.current.forEach((c) => c?.style.setProperty("--hide", "0"));
        return;
      }
      const stage = el.firstElementChild as HTMLElement;
      const total = el.offsetHeight - stage.offsetHeight;
      const p = total > 0 ? Math.min(1, Math.max(0, -el.getBoundingClientRect().top / total)) : 0;
      const steps = places.length - 1;
      chapters.current.forEach((c, i) => {
        if (!c || i === 0) return;
        // Each chapter takes an equal share of the scroll; the first 60% of a share uncovers it.
        const local = Math.min(1, Math.max(0, (p * steps - (i - 1)) / 0.6));
        const eased = 1 - Math.pow(1 - local, 2);
        c.style.setProperty("--hide", (1 - eased).toFixed(4));
        c.toggleAttribute("inert", local < 0.5);
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    motion.addEventListener("change", onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      motion.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section id={id} aria-labelledby={`${id}-title`} className="bg-pearl">
      <div
        ref={track}
        className="chapters-track"
        style={{ "--screens": 1 + places.length * 0.7 } as React.CSSProperties}
      >
        <div className="chapters-stage flex flex-col">
          <div className="shell grid gap-4 pt-10 pb-6 sm:pt-14 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-16 lg:pb-8">
            <h2 id={`${id}-title`} className="h-section lg:col-span-7">
              {title}
            </h2>
            <p className="lead max-w-lg text-ink-soft lg:col-span-5">{intro}</p>
          </div>

          <div className="shell min-h-0 flex-1 pb-6 lg:pb-10 motion-reduce:pb-24">
            <ol className="relative h-full motion-reduce:grid motion-reduce:h-auto motion-reduce:gap-6 motion-reduce:sm:grid-cols-2">
              {places.map((place, i) => {
                const photo = photos[place.id];
                return (
                  <li
                    key={place.id}
                    ref={(node) => {
                      chapters.current[i] = node;
                    }}
                    className="chapter absolute inset-0 overflow-hidden bg-ocean-950 motion-reduce:relative motion-reduce:aspect-4/5 sm:motion-reduce:aspect-4/3"
                    style={{ "--hide": i === 0 ? 0 : 1, zIndex: i } as React.CSSProperties}
                  >
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      placeholder="blur"
                      sizes="(min-width: 1344px) 84rem, 100vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 p-3 sm:inset-x-auto sm:left-0 sm:p-6">
                      <div className="on-dark max-w-md bg-ocean-950 p-5 text-white sm:p-7">
                        <p className="label text-coral-300">
                          <span className="numeral">{String(i + 1).padStart(2, "0")}</span>
                          <span aria-hidden="true" className="text-white/40">
                            {" "}
                            / {String(places.length).padStart(2, "0")}
                          </span>
                        </p>
                        <h3 className="mt-3 text-3xl font-semibold sm:text-4xl">{place.name}</h3>
                        <p className="mt-3 text-white/80">{place.text}</p>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
