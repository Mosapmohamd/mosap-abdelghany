"use client";

export type CaseStudyView = "technical" | "product";

const OPTIONS: { id: CaseStudyView; label: string }[] = [
  { id: "technical", label: "Technical" },
  { id: "product", label: "Product" },
];

export function ViewToggle({ view, onChange }: { view: CaseStudyView; onChange: (v: CaseStudyView) => void }) {
  return (
    <div role="tablist" aria-label="Case study view" className="inline-flex rounded-md border border-border bg-card p-1 mt-4">
      {OPTIONS.map((opt) => (
        <button
          key={opt.id}
          role="tab"
          aria-selected={view === opt.id}
          onClick={() => onChange(opt.id)}
          className={`px-4 py-1.5 rounded text-sm font-medium font-mono transition-colors ${
            view === opt.id ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:text-foreground"
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}
