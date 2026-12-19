import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2 } from "lucide-react";
import type { TechnicalData } from "@/lib/case-studies/types";

function PipelineDiagram({ steps }: { steps: { label: string; note?: string }[] }) {
  return (
    <div className="rounded-xl border border-white/10 bg-slate-950 p-4 md:p-8">
      <ol className="mx-auto max-w-md flex flex-col items-center">
        {steps.map((step, i) => (
          <li key={step.label} className="flex flex-col items-center w-full">
            <div className="w-full rounded-lg border border-cyan-400/60 bg-slate-900 px-4 py-3 text-center">
              <div className="text-sm font-semibold text-slate-100">{step.label}</div>
              {step.note && <div className="text-xs text-slate-400 mt-1">{step.note}</div>}
            </div>
            {i < steps.length - 1 && <div className="h-5 w-px bg-cyan-400/60" aria-hidden="true" />}
          </li>
        ))}
      </ol>
    </div>
  );
}

export function TechnicalView({ data }: { data: TechnicalData }) {
  return (
    <div className="space-y-16">
      <section id="overview">
        <h2 className="text-2xl font-bold mb-4">Overview</h2>
        <p className="text-muted-foreground leading-relaxed">{data.overview}</p>
      </section>

      <section id="problem">
        <h2 className="text-2xl font-bold mb-4">Problem</h2>
        <p className="text-muted-foreground leading-relaxed">{data.problem}</p>
      </section>

      <section id="constraints">
        <h2 className="text-2xl font-bold mb-4">Constraints</h2>
        <ul className="space-y-2">
          {data.constraints.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="architecture">
        <h2 className="text-2xl font-bold mb-4">System Architecture</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">{data.architecture.intro}</p>
        <PipelineDiagram steps={data.architecture.steps} />
      </section>

      <section id="decisions">
        <h2 className="text-2xl font-bold mb-4">Key Technical Decisions</h2>
        <div className="space-y-4">
          {data.decisions.map((d) => (
            <Card key={d.title}>
              <CardHeader>
                <CardTitle className="text-base">{d.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-foreground">Challenge — </span>
                  <span className="text-muted-foreground">{d.challenge}</span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Decision — </span>
                  <span className="text-muted-foreground">{d.decision}</span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Reasoning — </span>
                  <span className="text-muted-foreground">{d.reasoning}</span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Trade-off — </span>
                  <span className="text-muted-foreground">{d.tradeoff}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="quality">
        <h2 className="text-2xl font-bold mb-4">Results &amp; Verification</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">{data.quality.intro}</p>
        <div className="grid sm:grid-cols-3 gap-4">
          {data.quality.items.map((item) => (
            <Card key={item.label}>
              <CardContent className="pt-6 text-center">
                <div className="font-bold text-primary">{item.label}</div>
                {item.sub && <div className="text-xs text-muted-foreground mt-1">{item.sub}</div>}
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section id="contribution">
        <h2 className="text-2xl font-bold mb-4">My Contribution</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {data.contribution.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="stack">
        <h2 className="text-2xl font-bold mb-4">Tech Stack</h2>
        <div className="flex flex-wrap gap-2">
          {data.stack.map((tech) => (
            <Badge key={tech} variant="secondary" className="text-xs">
              {tech}
            </Badge>
          ))}
        </div>
      </section>

      <section id="lessons" className="pb-8">
        <h2 className="text-2xl font-bold mb-4">Lessons Learned</h2>
        <p className="text-muted-foreground leading-relaxed">{data.lessons}</p>
      </section>
    </div>
  );
}
