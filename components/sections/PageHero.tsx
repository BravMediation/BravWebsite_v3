import type { ReactNode } from "react";
import SectionHeader from "@/components/ui/SectionHeader";

/** Opens every page except Home: title, intro, buttons and an optional picture. */
export default function PageHero({
  eyebrow,
  title,
  lead,
  image,
  children,
}: {
  eyebrow: string;
  title: ReactNode;
  lead: ReactNode;
  image?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden bg-brav-navy section-pad">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            "radial-gradient(ellipse 60% 80% at 85% 30%, color-mix(in srgb, var(--brav-teal) 12%, transparent) 0%, transparent 70%)",
        }}
      />
      <div className="relative max-w-5xl mx-auto flex flex-col md:flex-row md:items-center justify-between gap-12">
        <div>
          <SectionHeader as="h1" eyebrow={eyebrow} title={title} lead={lead} />
          {children && <div className="flex flex-wrap gap-3 mt-8">{children}</div>}
        </div>
        {image}
      </div>
    </section>
  );
}
