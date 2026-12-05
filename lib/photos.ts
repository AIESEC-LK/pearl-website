import type { StaticImageData } from "next/image";
import momentMeetings from "@/public/art/moment-meetings.webp";
import momentLesson from "@/public/art/moment-lesson.webp";
import momentNight from "@/public/art/moment-night.webp";
import momentObt from "@/public/art/moment-obt.webp";
import momentOpening from "@/public/art/moment-opening.webp";
import momentVillage from "@/public/art/moment-village.webp";
import coastGalleFort from "@/public/photos/coast-galle-fort.jpg";
import colomboNight from "@/public/photos/colombo-night.jpg";
import heritageSigiriya from "@/public/photos/heritage-sigiriya.jpg";
import hillsNineArch from "@/public/photos/hills-nine-arch.jpg";

/**
 * Every photograph on the site, with its alt text and licence.
 *
 * The photographs are licensed stand-ins from Wikimedia Commons, chosen to show Sri Lanka and its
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
  // 3D scenes made for this site, so there is no one to credit
  opening: { src: momentOpening, alt: "Golden oil lamps with their flames lit, and araliya flowers at their feet", credit: null },
  meetings: { src: momentMeetings, alt: "Strands of gold and pearls woven together around one large pearl", credit: null },
  lesson: { src: momentLesson, alt: "An open book with a pearl of light above it, ringed by one jewel for each of the 17 Global Goals", credit: null },
  obt: { src: momentObt, alt: "A golden compass resting on a coil of climbing rope", credit: null },
  village: { src: momentVillage, alt: "A blue and gold globe inside golden rings, with coloured lights behind it", credit: null },
  night: { src: momentNight, alt: "A Kandyan drum in gold and red silk, under a sky of lanterns", credit: null },
} satisfies Record<string, Photo>;

export type PhotoKey = keyof typeof photos;
