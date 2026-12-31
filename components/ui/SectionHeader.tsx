import type { ReactNode } from "react";

/** The eyebrow, heading and intro text that open a section. */
export default function SectionHeader({
  eyebrow,
  title,
  lead,
  as: Heading = "h2",
}: {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  /** Use h1 once per page, in the hero. */
  as?: "h1" | "h2";
}) {
  return (
    <div>
      <p className="type-eyebrow mb-3">{eyebrow}</p>
      <Heading className="type-heading">{title}</Heading>
      {lead && <p className="type-lead mt-4 max-w-xl">{lead}</p>}
    </div>
  );
}
