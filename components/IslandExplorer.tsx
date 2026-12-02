import Image from "next/image";
import { places } from "@/lib/content";
import { photos } from "@/lib/photos";

/** The four regions of the island, each with its photograph. */
export function IslandExplorer() {
  return (
    <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
      {places.map((place, i) => {
        const photo = photos[place.id];
        return (
          <li key={place.id} className={i % 2 ? "lg:pt-16" : ""}>
            <div className="frame aspect-4/5">
              <Image src={photo.src} alt={photo.alt} fill placeholder="blur" sizes="(min-width: 1024px) 20rem, (min-width: 640px) 50vw, 100vw" className="object-cover" />
            </div>
            <h3 className="mt-5 text-2xl font-semibold">{place.name}</h3>
            <p className="mt-2 text-ink-soft">{place.text}</p>
          </li>
        );
      })}
    </ul>
  );
}
