"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowLeft, Github } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import type { CaseStudy } from "@/lib/case-studies/types";
import { TechnicalView } from "./TechnicalView";
import { ProductView } from "./ProductView";
import { ViewToggle, type CaseStudyView } from "./ViewToggle";

export default function CaseStudyClient({ study }: { study: CaseStudy }) {
  const [view, setView] = useState<CaseStudyView>("technical");
  const { meta } = study;

  return (
    <div className="min-h-screen bg-background">
      <div className="border-b sticky top-0 z-40 bg-background/95 backdrop-blur">
        <div className="container mx-auto px-4 py-4">
          <Link href="/#featured-work" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary mb-4">
            <ArrowLeft className="h-4 w-4" />
            Back to portfolio
          </Link>
          <div>
            <Badge className="mb-2 gradient-bg text-white border-0 w-fit">{meta.badge}</Badge>
          </div>
          <h1 className="text-3xl md:text-5xl font-bold">{meta.name}</h1>
          <p className="text-lg text-muted-foreground mt-1">{meta.tagline}</p>
          <ViewToggle view={view} onChange={setView} />
        </div>
      </div>

      <div className="container mx-auto px-4 max-w-4xl py-12 space-y-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {meta.metrics.map((m) => (
            <div key={m.label}>
              <div className="text-2xl md:text-3xl font-bold text-primary">{m.value}</div>
              <div className="text-xs text-muted-foreground">{m.label}</div>
            </div>
          ))}
        </div>

        {view === "technical" ? <TechnicalView data={study.technical} /> : <ProductView data={study.product} />}

        <div className="pt-4 flex flex-wrap gap-3">
          <Button variant="outline" asChild>
            <Link href="/#featured-work">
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
