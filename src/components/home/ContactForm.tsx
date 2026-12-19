"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";

const EMAIL = "abdelghanymosap@gmail.com";

const fieldClass =
  "w-full rounded-md border border-border bg-background px-3 py-2 text-base text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring";

export function ContactForm() {
  const [opened, setOpened] = useState(false);

  function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const from = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");
    const subject = `Portfolio inquiry from ${name}`;
    const body = `${message}\n\n— ${name} (${from})`;
    window.location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-lg border border-border bg-card p-6 space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="space-y-1.5 text-sm font-medium">
          Name
          <input name="name" required autoComplete="name" placeholder="Your name" className={fieldClass} />
        </label>
        <label className="space-y-1.5 text-sm font-medium">
          Email
          <input name="email" type="email" required autoComplete="email" placeholder="you@company.com" className={fieldClass} />
        </label>
      </div>
      <label className="block space-y-1.5 text-sm font-medium">
        Message
        <textarea name="message" required rows={4} placeholder="Role, team, or project details" className={`${fieldClass} resize-none`} />
      </label>
      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit">Send message</Button>
        {opened && (
          <p role="status" className="text-sm text-muted-foreground">
            Your email app should open with the message ready to send.
          </p>
        )}
      </div>
    </form>
  );
}
