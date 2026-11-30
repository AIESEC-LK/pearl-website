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

      <div className="shell max-w-3xl! py-16">
        {faqs.map((item) => (
          <details key={item.q} name="faq" className="group border-b border-ocean-900/15">
            <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-4 text-xl font-bold [&::-webkit-details-marker]:hidden">
              {item.q}
              <svg viewBox="0 0 24 24" className="size-6 shrink-0 text-lotus-600 transition-transform duration-200 group-open:rotate-45" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
                <path d="M12 5v14M5 12h14" />
              </svg>
            </summary>
            <p className="pb-6 text-lg text-ink-soft">{item.a}</p>
          </details>
        ))}
      </div>

      <RegisterSection />
    </>
  );
}
