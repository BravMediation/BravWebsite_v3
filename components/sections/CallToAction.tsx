import type { ReactNode } from "react";
import Section from "@/components/ui/Section";
import SectionHeader from "@/components/ui/SectionHeader";

/** Closing banner: a heading on the left, buttons on the right. */
export default function CallToAction({
  eyebrow,
  title,
  lead,
  children,
}: {
  eyebrow: string;
  title: string;
  lead: string;
  children: ReactNode;
}) {
  return (
    <Section tone="sandLight">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-10">
        <SectionHeader eyebrow={eyebrow} title={title} lead={lead} />
        <div className="flex flex-wrap gap-3 lg:flex-nowrap lg:shrink-0">{children}</div>
      </div>
    </Section>
  );
}
