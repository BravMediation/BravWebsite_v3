"use client";

import { useRouter, useSearchParams } from "next/navigation";

const categoryLabels: Record<string, string> = {
  CONFLICT_MANAGEMENT: "Conflict Management",
  COMMUNITY: "Community",
  TRAINING: "Training",
  RESEARCH: "Research",
  STORIES: "Stories",
};

export default function BlogFilter() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const active = searchParams.get("category") ?? "All";

  function select(cat: string) {
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    router.push(`/blog?${params.toString()}`);
  }

  const options = [
    { key: "All", label: "All" },
    ...Object.entries(categoryLabels).map(([key, label]) => ({ key, label })),
  ];

  return (
    <section className="bg-white border-b border-brav-sand-mid px-6 py-5 sticky top-(--nav-height) z-10">
      <div className="max-w-5xl mx-auto flex items-center gap-3 flex-wrap">
        <span className="text-brav-muted text-xs font-bold uppercase tracking-widest mr-2">Filter:</span>
        {options.map(({ key, label }) => {
          const isActive = active === key;
          return (
            <button
              key={key}
              onClick={() => select(key)}
              className={`px-3 py-1.5 text-sm font-bold uppercase tracking-widest border transition-colors ${
                isActive
                  ? "bg-brav-navy text-white border-brav-navy"
                  : "text-brav-muted border-brav-sand-mid hover:border-brav-navy hover:text-brav-navy"
              }`}
            >
              {label}
            </button>
          );
        })}
      </div>
    </section>
  );
}
