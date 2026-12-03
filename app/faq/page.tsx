import type { Metadata } from "next";
import { ClosingBand } from "@/components/ClosingBand";
import { PageHero } from "@/components/PageHero";
import { event, faqs } from "@/lib/content";
import mask from "@/public/art/mask.webp";

export const metadata: Metadata = {
  title: "FAQs",
  description: `Common questions about ${event.name}.`,
};

export default function Faq() {
  return (
    <>
      <PageHero
        title="Questions"
        accent="answered"
        local={{ si: "ප්‍රශ්න සහ පිළිතුරු", ta: "கேள்விகளும் பதில்களும்" }}
        intro="Quick answers for delegates. We will add more as details are confirmed."
        art={{ src: mask, alt: "A painted festival mask from Ambalangoda with a crown of feathers" }}
      />
      {/* Every answer stays open, so the page can be scanned and searched in one go. */}
      <div className="section bg-shell">
        <dl className="shell grid gap-x-12 gap-y-12 md:grid-cols-2">
          {faqs.map((item) => (
            <div key={item.q} className="border-t-2 border-lotus-600 pt-6">
              <dt className="h-card text-ocean-950">{item.q}</dt>
              <dd className="lead mt-3 text-ink-soft">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>
      <ClosingBand />
    </>
  );
}
