"use client";

import { useState, type FormEvent } from "react";
import { CheckCircle2, Mail } from "lucide-react";

export default function Newsletter() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setSubmitted(true);
    setEmail("");
  };

  return (
    <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
      <div className="flex flex-col items-center gap-5 rounded-3xl border border-border bg-surface px-6 py-14 text-center sm:px-12">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-background text-accent shadow-sm">
          <Mail size={20} />
        </div>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Stay in the loop.</h2>
        <p className="max-w-md text-sm text-muted sm:text-base">
          Get updates about new smartphones, releases, and special offers.
        </p>

        {submitted ? (
          <div className="flex items-center gap-2 rounded-full bg-background px-5 py-3 text-sm font-medium text-foreground shadow-sm">
            <CheckCircle2 size={16} className="text-accent" />
            You&rsquo;re subscribed. Thanks for joining!
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex w-full max-w-md flex-col gap-2.5 sm:flex-row">
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              className="w-full flex-1 rounded-full border border-border bg-background px-5 py-3.5 text-sm outline-none transition-colors focus:border-foreground"
            />
            <button
              type="submit"
              className="shrink-0 rounded-full bg-foreground px-6 py-3.5 text-sm font-medium text-background transition-transform duration-200 hover:scale-[1.03] active:scale-95"
            >
              Subscribe
            </button>
          </form>
        )}
      </div>
    </section>
  );
}
