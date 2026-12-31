import type { Metadata } from "next";
import FaqAccordion from "@/components/ui/FaqAccordion";
import { faqCategories } from "@/lib/content/faq";

export const metadata: Metadata = {
  title: "FAQ | Brāv",
};

export default function FaqPage() {
  return (
    <>
      {/* Hero */}
      <section className="bg-brav-navy py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <span className="type-eyebrow inline-block mb-4">Support</span>
          <h1 className="text-3xl md:text-4xl font-extrabold text-white uppercase tracking-wide mb-4 leading-tight">
            Frequently Asked Questions
          </h1>
          <p className="text-brav-on-dark text-lg max-w-xl leading-relaxed">
            Find answers to common questions about Brāv, becoming a Brāv One, and managing conflicts on our platform.
          </p>
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-brav-sand py-16 px-6">
        <div className="max-w-3xl mx-auto flex flex-col gap-10">
          {faqCategories.map((cat) => (
            <FaqAccordion key={cat.id} heading={cat.heading} items={cat.items} />
          ))}
        </div>
      </section>
    </>
  );
}
