"use client";

import Image from "next/image";
import { useState } from "react";
import { highlights } from "@/lib/content";
import { photos } from "@/lib/photos";
import emblem from "@/public/brand/emblem.png";

function Picture({ index, sizes }: { index: number; sizes: string }) {
  const key = highlights[index].photo;
  if (!key) {
    return (
      <div className="absolute inset-0 grid place-items-center bg-ocean-900">
        <Image src={emblem} alt="" sizes="20rem" className="w-1/2 max-w-80" />
      </div>
    );
  }
  const photo = photos[key];
  return <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes={sizes} className="object-cover" />;
}

/**
 * The programme's highlights as a list beside one large photograph. Pointing at, focusing or
 * tapping an item shows its photograph; on a phone each item carries its own.
 */
export function Highlights() {
  const [active, setActive] = useState(0);

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
      <ol className="border-t border-ocean-900/15 lg:col-span-6">
        {highlights.map((item, i) => {
          const on = i === active;
          return (
            <li key={item.title} className="border-b border-ocean-900/15 py-6 lg:py-0">
              <div className="frame relative mb-5 aspect-4/3 lg:hidden">
                <Picture index={i} sizes="100vw" />
              </div>
              <h3>
                <button
                  type="button"
                  aria-pressed={on}
                  onClick={() => setActive(i)}
                  onFocus={() => setActive(i)}
                  onPointerEnter={(e) => e.pointerType === "mouse" && setActive(i)}
                  className="group flex w-full cursor-pointer items-baseline gap-5 text-left lg:pt-7"
                >
                  <span aria-hidden="true" className="numeral w-8 shrink-0 text-lg text-coral-500">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span
                    className={`h-card transition-colors duration-200 lg:text-[2.625rem] ${
                      on ? "text-ocean-900" : "text-ocean-900 lg:text-ocean-900/40 lg:group-hover:text-ocean-900/70"
                    }`}
                  >
                    {item.title}
                  </span>
                </button>
              </h3>
              <p className={`mt-2 pl-13 text-ink-soft lg:pb-7 lg:text-lg ${on ? "" : "lg:text-ink-soft/70"}`}>{item.text}</p>
            </li>
          );
        })}
      </ol>

      <div aria-hidden="true" className="relative hidden lg:col-span-6 lg:block">
        <div className="frame sticky top-[calc(var(--header-h)+2rem)] aspect-4/5 max-h-[calc(100svh-var(--header-h)-4rem)] w-full">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className="absolute inset-0 transition-opacity duration-500 ease-out"
              style={{ opacity: i === active ? 1 : 0 }}
            >
              <Picture index={i} sizes="(min-width: 1344px) 42rem, 50vw" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
