"use client";

import Image from "next/image";
import { useState } from "react";
import { highlights } from "@/lib/content";
import { photos } from "@/lib/photos";

/**
 * The programme's highlights as a gallery of tall panels. Pointing at, focusing or tapping a panel
 * opens it wide and shows its text; on a phone the panels stand under each other, all open.
 */
export function Highlights() {
  const [active, setActive] = useState(0);

  return (
    <ol className="flex flex-col gap-4 lg:h-[clamp(28rem,calc(100svh-var(--header-h)-11.5rem),46rem)] lg:flex-row">
      {highlights.map((item, i) => {
        const photo = photos[item.photo];
        return (
          <li key={item.title} data-open={i === active ? "" : undefined} className="moment">
            <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 58rem, 100vw" className="moment-picture object-cover object-[50%_40%]" />
            <button
              type="button"
              aria-pressed={i === active}
              onClick={() => setActive(i)}
              onFocus={() => setActive(i)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
              className="moment-words absolute inset-0 flex cursor-pointer flex-col justify-end p-6 text-left sm:p-8 lg:p-5 lg:in-data-open:p-8"
            >
              <span className="block font-display text-4xl leading-none font-semibold text-white lg:text-2xl lg:in-data-open:text-5xl">
                {item.title}
              </span>
              <span className="moment-text">
                <span className="block min-h-0 overflow-hidden">
                  <span className="block max-w-md pt-3 text-lg text-white/85 lg:w-96">{item.text}</span>
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );
}
