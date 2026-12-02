import type { Metadata } from "next";
import { PageHero } from "@/components/PageHero";
import { RegisterSection } from "@/components/RegisterSection";
import { event, faqs } from "@/lib/content";

export const metadata: Metadata = {
  title: "FAQ",
  description: `Common questions about ${event.name}.`,
};

export default function Faq() {
  return (
    <>
      <PageHero title="Questions and answers" intro="Quick answers for delegates. We will add more as details are confirmed." />

      {/* Every answer stays open, so the page can be scanned and searched in one go. */}
      <div className="shell pt-14 pb-24 sm:pt-20 lg:pb-32">
        <dl className="border-t border-ocean-900/15">
          {faqs.map((item) => (
            <div key={item.q} className="grid gap-3 border-b border-ocean-900/15 py-8 lg:grid-cols-12 lg:gap-12 lg:py-10">
              <dt className="font-display text-2xl font-semibold tracking-[-0.02em] text-ocean-900 [font-variation-settings:'opsz'_96] sm:text-[1.75rem] lg:col-span-6">
                {item.q}
              </dt>
              <dd className="lead text-ink-soft lg:col-span-6 lg:pt-1">{item.a}</dd>
            </div>
          ))}
        </dl>
      </div>

      <RegisterSection />
    </>
  );
}
