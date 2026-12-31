import Section from "@/components/ui/Section";

export default function PeaceQuote() {
  return (
    <Section tone="navyDeep" width="narrow">
      <figure>
        <div aria-hidden className="type-display text-brav-teal select-none">&ldquo;</div>
        <blockquote className="text-2xl md:text-3xl leading-relaxed text-brav-on-dark mb-10">
          The goal of peace operations is not military victory. The conflict is the enemy, rather
          than specific enemy forces.
        </blockquote>
        <figcaption className="border-l-2 border-brav-teal pl-4">
          <p className="type-eyebrow">Richard Rinaldo — 1994</p>
          <p className="type-body mt-1">US Army Field Manual 100-23: Peace Operations</p>
        </figcaption>
      </figure>
    </Section>
  );
}
