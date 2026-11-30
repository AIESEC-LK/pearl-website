"use client";

import { useState } from "react";
import { places } from "@/lib/content";
import { SceneArt } from "./SceneArt";

/** Panels that open on click or keyboard; side by side on desktop, stacked on mobile. */
export function IslandExplorer() {
  const [selected, setSelected] = useState<string>(places[0].id);

  return (
    <ul className="flex flex-col gap-3 lg:h-[32rem] lg:flex-row">
      {places.map((place) => {
        const open = selected === place.id;
        return (
          <li
            key={place.id}
            className={`relative overflow-hidden rounded-3xl transition-[flex-grow,height] duration-500 ease-out lg:h-full lg:basis-0 ${
              open ? "h-96 lg:grow-[3.2]" : "h-24 lg:grow"
            }`}
          >
            <SceneArt scene={place.id} className="absolute inset-0 size-full" />
            <button
              type="button"
              aria-expanded={open}
              onClick={() => setSelected(place.id)}
              onPointerEnter={(e) => e.pointerType === "mouse" && setSelected(place.id)}
              className="absolute inset-0 flex cursor-pointer flex-col justify-end text-left focus-visible:-outline-offset-4"
            >
              <span className="block bg-gradient-to-t from-ocean-950 via-ocean-950/85 to-transparent px-5 pt-14 pb-5 text-white">
                <span className="block font-display text-xl font-extrabold sm:text-2xl">{place.name}</span>
                <span className={`mt-2 max-w-md text-base text-white/90 ${open ? "block" : "sr-only"}`}>
                  {place.text}
                </span>
              </span>
            </button>
          </li>
        );
      })}
    </ul>
  );
}
