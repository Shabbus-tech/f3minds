"use client";
import { useSearchParams } from "next/navigation";
import { useState, type FormEvent } from "react";
import { CONTACT_EMAIL, engagementModels, services } from "@/lib/data";

type Props = { compact?: boolean; prefillMessage?: string; source?: string };

/** Simple enquiry form. Sends via /api/contact when email is configured, otherwise opens the visitor's email app. */
export default function ContactForm({ compact, prefillMessage = "", source = "Website" }: Props) {
  const params = useSearchParams();
  const initialService = services.find((s) => s.slug === params?.get("service"))?.title ?? "";
  const initialModel = engagementModels.find((m) => m.slug === params?.get("model"))?.name ?? "";
  const [state, setState] = useState<"idle" | "sending" | "sent" | "mailto" | "error">("idle");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const f = new FormData(e.currentTarget);
    if (f.get("website")) return; // honeypot
    const data = Object.fromEntries(f.entries()) as Record<string, string>;
    data.source = source;
    setState("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (res.ok) return setState("sent");
      if (res.status !== 501) throw new Error();
    } catch {
      /* fall through to email app */
    }
    const body = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company ?? ""}\nInterested in: ${data.interest ?? ""}\nEngagement: ${data.model ?? ""}\n\n${data.message ?? ""}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`Enquiry from ${data.name}${data.company ? ` (${data.company})` : ""}`)}&body=${encodeURIComponent(body)}`;
    setState("mailto");
  };

  if (state === "sent") {
    return (
      <div className="form-done" role="status">
        <h3>Thank you. We&apos;ve received your message.</h3>
        <p>We&apos;ll get back to you shortly. You can also reach us at <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.</p>
      </div>
    );
  }

  return (
    <form className={`cform ${compact ? "compact" : ""}`} onSubmit={submit} noValidate={false}>
      <div className="cfield">
        <label htmlFor="cf-name">Your name *</label>
        <input id="cf-name" name="name" required autoComplete="name" />
      </div>
      <div className="cfield">
        <label htmlFor="cf-email">Work email *</label>
        <input id="cf-email" name="email" type="email" required autoComplete="email" />
      </div>
      <div className="cfield">
        <label htmlFor="cf-company">Company</label>
        <input id="cf-company" name="company" autoComplete="organization" />
      </div>
      <div className="cfield">
        <label htmlFor="cf-interest">What do you need help with?</label>
        <select id="cf-interest" name="interest" defaultValue={initialService}>
          <option value="">Choose a service</option>
          {services.map((s) => <option key={s.slug}>{s.title}</option>)}
          <option>Not sure yet</option>
        </select>
      </div>
      {!compact && (
        <div className="cfield">
          <label htmlFor="cf-model">Preferred way of working</label>
          <select id="cf-model" name="model" defaultValue={initialModel}>
            <option value="">Not sure yet</option>
            {engagementModels.map((m) => <option key={m.slug}>{m.name}</option>)}
          </select>
        </div>
      )}
      <div className="cfield full">
        <label htmlFor="cf-message">Tell us about your goals</label>
        <textarea id="cf-message" name="message" rows={compact ? 3 : 5} defaultValue={prefillMessage} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hp" aria-hidden />
      <div className="cform-foot full">
        <button className="btn" type="submit" disabled={state === "sending"}>{state === "sending" ? "Sending…" : "Start a Conversation"} <span aria-hidden>→</span></button>
        <p className="small muted">
          {state === "mailto" ? "Your email app should have opened with your message ready to send." : <>Or email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a></>}
        </p>
      </div>
    </form>
  );
}
