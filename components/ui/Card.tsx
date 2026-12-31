import type { ReactNode } from "react";

/** White card with an accent line on top. */
export default function Card({
  label,
  title,
  action,
  children,
}: {
  label?: string;
  title: string;
  /** Sits in the top right corner, beside the title. */
  action?: ReactNode;
  children: ReactNode;
}) {
  return (
    <div className="flex flex-col bg-white border border-brav-sand-mid border-t-4 border-t-brav-teal p-8">
      <div className="flex items-center justify-between gap-4 mb-2">
        <div>
          {label && <p className="type-label mb-1">{label}</p>}
          <h3 className="type-title">{title}</h3>
        </div>
        {action}
      </div>
      {children}
    </div>
  );
}
