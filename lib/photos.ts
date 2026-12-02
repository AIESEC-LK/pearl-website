import type { StaticImageData } from "next/image";
import aboutDancer from "@/public/photos/about-dancer.jpg";
import agendaHillTrain from "@/public/photos/agenda-hill-train.jpg";
import closeMirissa from "@/public/photos/close-mirissa.jpg";
import coastGalleFort from "@/public/photos/coast-galle-fort.jpg";
import colomboNight from "@/public/photos/colombo-night.jpg";
import galaSunset from "@/public/photos/gala-sunset.jpg";
import guideStiltFishers from "@/public/photos/guide-stilt-fishers.jpg";
import heritageSigiriya from "@/public/photos/heritage-sigiriya.jpg";
import heroAdamsPeak from "@/public/photos/hero-adams-peak.jpg";
import hillsNineArch from "@/public/photos/hills-nine-arch.jpg";
import openingDrummers from "@/public/photos/opening-drummers.jpg";
import villageDancers from "@/public/photos/village-dancers.jpg";

/**
 * Every photograph on the site, with its alt text and licence.
 *
 * These are licensed stand-ins from Wikimedia Commons, chosen to show Sri Lanka and its
 * traditions. None of them shows PEARL itself. Replace them with photographs from AIESEC in
 * Sri Lanka events as they become available, and update the credit (or set it to null for
 * photographs the organisers own).
 */
export type Photo = {
  src: StaticImageData;
  alt: string;
  credit: { author: string; license: string; licenseUrl: string; source: string } | null;
};

const licenses: Record<string, string> = {
  "CC0": "https://creativecommons.org/publicdomain/zero/1.0/",
  "CC BY 3.0": "https://creativecommons.org/licenses/by/3.0/",
  "CC BY 4.0": "https://creativecommons.org/licenses/by/4.0/",
  "CC BY-SA 2.0": "https://creativecommons.org/licenses/by-sa/2.0/",
  "CC BY-SA 3.0": "https://creativecommons.org/licenses/by-sa/3.0/",
  "CC BY-SA 4.0": "https://creativecommons.org/licenses/by-sa/4.0/",
};

function commons(author: string, license: string, file: string): Photo["credit"] {
  return {
    author,
    license,
    licenseUrl: licenses[license],
    source: `https://commons.wikimedia.org/wiki/File:${encodeURIComponent(file.replaceAll(" ", "_"))}`,
  };
}

export const photos = {
  hero: {
    src: heroAdamsPeak,
    alt: "Sunrise over misty mountains from the summit of Sri Pada, with Buddhist flags in the wind",
    credit: commons("Eli Solidum", "CC BY-SA 4.0", "Sunrise from the top of Sri Pada (Adam's Peak) Sri Lanka.jpg"),
  },
  coast: {
    src: coastGalleFort,
    alt: "The ramparts of Galle Fort and its lighthouse at sunset",
    credit: commons("calflier001", "CC BY-SA 2.0", "GALLE FORT AND LIGHTHOUSE GALLE SRI LANKA JAN2013 (8510167078).jpg"),
  },
  hills: {
    src: hillsNineArch,
    alt: "A blue train crossing the Nine Arch Bridge near Ella, surrounded by forest",
    credit: commons("Dilshan255", "CC BY-SA 4.0", "Nine Arch Bridge in Ella.jpg"),
  },
  heritage: {
    src: heritageSigiriya,
    alt: "Sigiriya rock fortress rising above the forest, seen from Pidurangala",
    credit: commons("Gayomiw", "CC BY-SA 4.0", "Sigiriya Rock Fortress View from Pidurangala Rock.jpg"),
  },
  colombo: {
    src: colomboNight,
    alt: "Colombo's towers lit up at night and reflected in Beira Lake",
    credit: commons("Thilina Alagiyawanna", "CC0", "Park and Skyscrapers around Beira Lake in Colombo in Sri Lanka at Night.jpg"),
  },
  opening: {
    src: openingDrummers,
    alt: "Drummers in traditional dress at a perahera in Kandy, lit by a fire torch",
    credit: commons("Omar AV", "CC BY 3.0", "Pere hare festival - panoramio (1).jpg"),
  },
  village: {
    src: villageDancers,
    alt: "Dancers in blue costumes turning mid-step during a Kandyan dance performance",
    credit: commons("Philip Nalangan", "CC BY-SA 4.0", "Kandyan Kandy Dance 1.jpg"),
  },
  gala: {
    src: galaSunset,
    alt: "Sunset over the sea at Galle Face, Colombo",
    credit: commons("Mayooresan", "CC BY-SA 3.0", "Sunset at Galle Face Colombo.JPG"),
  },
  about: {
    src: aboutDancer,
    alt: "A Kandyan dancer in a silver headdress, one arm outstretched",
    credit: commons("Philip Nalangan", "CC BY-SA 4.0", "Kandyan Dance Kandy Sri Lanka 1.jpg"),
  },
  agenda: {
    src: agendaHillTrain,
    alt: "A train winding through tea country, passengers leaning from its doors",
    credit: commons("Philip Nalangan", "CC BY 4.0", "Sri Lanka Railways 1.jpg"),
  },
  guide: {
    src: guideStiltFishers,
    alt: "Stilt fishermen perched on poles in the surf near Galle",
    credit: commons("Jakub Hałun", "CC BY 4.0", "Fishermen practicing traditional stilt fishing near Galle, southern Sri Lanka, 20260207 1419 9448.jpg"),
  },
  close: {
    src: closeMirissa,
    alt: "Turquoise water breaking over rocks at Mirissa on the south coast",
    credit: commons("Abishek Palraj", "CC BY-SA 4.0", "Mirissa beach, Srilanka.jpg"),
  },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
