"use client";

import * as React from "react";
import { CheckCircle2, Mail, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input, Textarea } from "@/components/ui/fields";

const FALLBACK_EMAIL = ["joseph.m.muiruri094", "gmail.com"].join("@");

interface FormState {
  name: string;
  email: string;
  intent: string;
  message: string;
  website: string; // honeypot
}

const initialState: FormState = {
  name: "",
  email: "",
  intent: "Hiring / Engineering Role",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<Partial<Record<keyof FormState, string>>>({});
  const [status, setStatus] = React.useState<"idle" | "submitting" | "sent" | "error">("idle");
  const [feedback, setFeedback] = React.useState<string>("");

  const endpoint = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "/api/contact";

  function mapIntent(raw: string): "hire" | "partner" | "client" | "general" {
    const lower = raw.toLowerCase();
    if (lower.includes("hir") || lower.includes("role")) return "hire";
    if (lower.includes("partner") || lower.includes("collab")) return "partner";
    if (lower.includes("client") || lower.includes("business") || lower.includes("project")) {
      return "client";
    }
    return "general";
  }

  function validate(): boolean {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (!form.name.trim()) nextErrors.name = "Please enter your name.";
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 15) {
      nextErrors.message = "Please include a brief summary (at least 15 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (form.website.trim() !== "") return; // Honeypot spam guard
    if (!validate()) return;

    try {
      setStatus("submitting");
      const response = await fetch(endpoint, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          intent: mapIntent(form.intent),
          message: form.message.trim(),
        }),
      });

      if (!response.ok) {
        const data = (await response.json().catch(() => ({}))) as { error?: string };
        setStatus("error");
        setFeedback(
          data.error ||
            `Unable to submit right now. Please email ${FALLBACK_EMAIL} directly so your message is not missed.`
        );
        return;
      }

      setStatus("sent");
      setFeedback("Thank you — your enquiry has been saved. I will reply directly via email.");
      setForm(initialState);
    } catch {
      setStatus("error");
      setFeedback(
        `Unable to submit right now. Please email ${FALLBACK_EMAIL} directly so your message is not missed.`
      );
    }
  }

  return (
    <Card className="rounded-md border-0 bg-white shadow-devfolio-contact">
      <CardHeader>
        <CardTitle className="text-xl text-heading">Send a Message</CardTitle>
        <p className="text-sm text-foreground/80">
          Share a role description, partnership idea, or business workflow challenge. Avoid sharing passwords, API keys, or confidential customer data.
        </p>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} noValidate className="space-y-5">
          {/* Honeypot field hidden from assistive tech and users */}
          <div className="hidden" aria-hidden="true">
            <label htmlFor="contact-website">Website</label>
            <input
              id="contact-website"
              type="text"
              tabIndex={-1}
              autoComplete="off"
              value={form.website}
              onChange={(e) => setForm({ ...form, website: e.target.value })}
            />
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label
                htmlFor="contact-name"
                className="text-sm font-medium text-foreground"
              >
                Your name
              </label>
              <Input
                id="contact-name"
                name="name"
                autoComplete="name"
                required
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? "contact-name-error" : undefined}
                placeholder="Jane Doe"
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
              />
              {errors.name && (
                <p id="contact-name-error" className="text-xs text-red-600 dark:text-red-400">
                  {errors.name}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <label
                htmlFor="contact-email"
                className="text-sm font-medium text-foreground"
              >
                Email address
              </label>
              <Input
                id="contact-email"
                name="email"
                type="email"
                autoComplete="email"
                required
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "contact-email-error" : undefined}
                placeholder="Enter your work or personal email"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
              />
              {errors.email && (
                <p id="contact-email-error" className="text-xs text-red-600 dark:text-red-400">
                  {errors.email}
                </p>
              )}
            </div>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-intent"
              className="text-sm font-medium text-foreground"
            >
              What are you reaching out about?
            </label>
            <select
              id="contact-intent"
              name="intent"
              value={form.intent}
              onChange={(e) => setForm({ ...form, intent: e.target.value })}
              className="flex h-10 w-full rounded-lg border border-input bg-background px-3 py-2 text-sm text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
            >
              <option value="Hiring / Engineering Role">
                Hiring / Engineering Role (Backend, Cloud, DevOps, AI)
              </option>
              <option value="Technical Partnership">
                Technical Partnership / Architecture Collaboration
              </option>
              <option value="Business System / Consulting">
                Business System / Workflow Automation Enquiry
              </option>
              <option value="General">General Professional Enquiry</option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label
              htmlFor="contact-message"
              className="text-sm font-medium text-foreground"
            >
              Message
            </label>
            <Textarea
              id="contact-message"
              name="message"
              required
              aria-invalid={Boolean(errors.message)}
              aria-describedby={errors.message ? "contact-message-error" : undefined}
              placeholder="Briefly describe the role, system goals, timeline, or how I can help..."
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && (
              <p id="contact-message-error" className="text-xs text-red-600 dark:text-red-400">
                {errors.message}
              </p>
            )}
          </div>

          <p className="text-xs leading-relaxed text-muted-foreground">
            Privacy notice: Information entered here is used solely to respond to your enquiry and is not shared with third parties for marketing.
          </p>

          <div className="flex justify-center pt-1">
            <Button
              type="submit"
              disabled={status === "submitting"}
              className="rounded-full bg-[#0062d1] px-8 py-2.5 text-sm font-medium text-white hover:bg-[#0062d1]/85"
            >
              {endpoint ? (
                <Send className="h-4 w-4" aria-hidden="true" />
              ) : (
                <Mail className="h-4 w-4" aria-hidden="true" />
              )}
              <span>
                {status === "submitting"
                  ? "Sending..."
                  : endpoint
                    ? "Send Message"
                    : "Send Message"}
              </span>
            </Button>
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`flex items-start gap-2 rounded-lg border p-3.5 text-sm ${
                status === "error"
                  ? "border-red-500/30 bg-red-500/10 text-red-700 dark:text-red-300"
                  : "border-emerald-600/30 bg-emerald-600/10 text-emerald-800 dark:text-emerald-300"
              }`}
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>{feedback}</span>
            </div>
          )}
        </form>
      </CardContent>
    </Card>
  );
}
