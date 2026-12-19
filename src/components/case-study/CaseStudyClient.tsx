"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { CaseStudy } from "@/lib/case-studies/types";
import { TechnicalView } from "./TechnicalView";
import { ProductView } from "./ProductView";
import { ViewToggle, type CaseStudyView } from "./ViewToggle";

export default function CaseStudyClient({ study }: { study: CaseStudy }) {
  const [view, setView] = useState<CaseStudyView>("technical");
  const { meta } = study;

  useEffect(() => {
    if (window.location.hash === "#product") setView("product");
  }, []);

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <Link href="/#case-studies" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <p className="font-mono text-sm text-primary">{meta.badge}</p>
          <h1 className="text-3xl md:text-5xl font-bold tracking-tight mt-1">{meta.name}</h1>
          <p className="text-lg text-muted-foreground mt-1">{meta.tagline}</p>
          <ViewToggle view={view} onChange={setView} />
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 space-y-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {meta.metrics.map((m, i) => (
            <div key={m.label} className="rounded-lg border border-border bg-card p-4">
              <div className={`font-mono text-2xl md:text-3xl font-semibold tabular-nums ${i === 0 ? "text-primary" : ""}`}>{m.value}</div>
              <div className="mt-1 text-sm text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>

        {view === "technical" ? <TechnicalView data={study.technical} /> : <ProductView data={study.product} />}

        <div className="pt-4 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/#case-studies">
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to all case studies
            </Link>
          </Button>
          {meta.github && (
            <Button variant="outline" asChild>
              <a href={meta.github} target="_blank" rel="noopener noreferrer">
                <Github className="mr-2 h-4 w-4" />
                View on GitHub
              </a>
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
