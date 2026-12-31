import type { ReactNode } from "react";

/** White card with an accent line on top. */
export default function Card({
  label,
  title,
  children,
}: {
  label?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col bg-white border border-brav-sand-mid border-t-4 border-t-brav-teal p-8">
      {label && <p className="type-label mb-1">{label}</p>}
      <h3 className="type-title mb-2">{title}</h3>
      {children}
    </div>
  );
}
