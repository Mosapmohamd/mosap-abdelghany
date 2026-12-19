import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2 } from "lucide-react";
import type { ProductData } from "@/lib/case-studies/types";

function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="space-y-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
          <div className="w-1.5 h-1.5 bg-primary rounded-full mt-2 flex-shrink-0" />
          {item}
        </li>
      ))}
    </ul>
  );
}

export function ProductView({ data }: { data: ProductData }) {
  return (
    <div className="space-y-16">
      <section id="product-summary">
        <h2 className="text-2xl font-bold mb-4">Product Summary</h2>
        <p className="text-muted-foreground leading-relaxed">{data.summary}</p>
      </section>

      <section id="product-users">
        <h2 className="text-2xl font-bold mb-4">Users &amp; Needs</h2>
        <p className="font-medium mb-3">{data.users.who}</p>
        <Bullets items={data.users.needs} />
      </section>

      <section id="product-problem">
        <h2 className="text-2xl font-bold mb-4">Problem</h2>
        <p className="text-muted-foreground leading-relaxed mb-6">{data.problem}</p>
        <h3 className="text-sm font-semibold uppercase tracking-wide text-muted-foreground mb-3">Before</h3>
        <Bullets items={data.before} />
      </section>

      <section id="product-goals">
        <h2 className="text-2xl font-bold mb-4">Goals</h2>
        <Bullets items={data.goals} />
      </section>

      <section id="product-decisions">
        <h2 className="text-2xl font-bold mb-4">Key Product Decisions</h2>
        <div className="space-y-4">
          {data.decisions.map((d) => (
            <Card key={d.title}>
              <CardHeader>
                <CardTitle className="text-base">{d.title}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <div>
                  <span className="font-medium text-foreground">Context — </span>
                  <span className="text-muted-foreground">{d.context}</span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Decision — </span>
                  <span className="text-muted-foreground">{d.decision}</span>
                </div>
                <div>
                  <span className="font-medium text-foreground">Why — </span>
                  <span className="text-muted-foreground">{d.why}</span>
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

      <section id="product-outcomes">
        <h2 className="text-2xl font-bold mb-4">Outcomes</h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
          {data.outcomes.map((m) => (
            <Card key={m.label}>
              <CardContent className="pt-6 text-center">
                <div className="text-3xl font-bold text-primary">{m.value}</div>
                <div className="text-sm text-muted-foreground mt-1">{m.label}</div>
              </CardContent>
            </Card>
          ))}
        </div>
        <Bullets items={data.outcomeNotes} />
      </section>

      <section id="product-role">
        <h2 className="text-2xl font-bold mb-4">My Role</h2>
        <ul className="grid sm:grid-cols-2 gap-2">
          {data.role.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-muted-foreground">
              <CheckCircle2 className="h-3.5 w-3.5 text-primary flex-shrink-0 mt-0.5" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section id="product-learned" className="pb-8">
        <h2 className="text-2xl font-bold mb-4">What I Learned</h2>
        <p className="text-muted-foreground leading-relaxed">{data.learned}</p>
      </section>
    </div>
  );
}
