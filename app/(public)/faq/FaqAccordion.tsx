"use client";

import { useState } from "react";

interface FaqItem {
  q: string;
  a: string;
}

interface Props {
  heading: string;
  items: FaqItem[];
}

export default function FaqAccordion({ heading, items }: Props) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div>
      <h2 className="text-xs font-bold tracking-widest uppercase text-brav-teal-ink mb-4">
        {heading}
      </h2>

      <div className="flex flex-col">
        {items.map((item, i) => (
          <div key={i} className={`border border-brav-sand-mid ${i > 0 ? "border-t-0" : ""} bg-white`}>
            <button
              className="w-full flex items-center justify-between gap-4 px-6 py-4 text-left hover:bg-brav-sand-light transition-colors"
              onClick={() => setOpen(open === i ? null : i)}
              aria-expanded={open === i}
            >
              <span className="text-base font-semibold text-brav-text leading-snug">{item.q}</span>
              <span
                className={`flex-shrink-0 w-5 h-5 rounded-full border border-brav-teal-ink flex items-center justify-center transition-transform ${open === i ? "rotate-45" : ""}`}
              >
                <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
                  <path d="M5 1v8M1 5h8" stroke="var(--brav-teal-ink)" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </span>
            </button>

            {open === i && (
              <div className="px-6 pb-5 border-t border-brav-sand-mid">
                {item.a.split("\n").map((line, j) => (
                  <p key={j} className="text-base text-brav-muted leading-relaxed mt-3">
                    {line}
                  </p>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
