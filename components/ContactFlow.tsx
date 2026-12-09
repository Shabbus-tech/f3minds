"use client";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { services } from "@/lib/data";

// The inbox that receives enquiries. Change it here.
const CONTACT_EMAIL = "hello@f3minds.com";

const mixMap: Record<string, string> = { strategy: "Brand Strategy", video: "AI Video & Ads", social: "Social Media", ads: "Performance Marketing" };
const budgets = ["Under $5k", "$5k – $15k", "$15k – $50k", "$50k+"];

/** Three-step enquiry. Opens the visitor's email app with everything filled in. */
export default function ContactFlow() {
  const params = useSearchParams();
  const initial = (params.get("mix") ?? "")
    .split(",")
    .map((m) => mixMap[m] ?? services.find((s) => s.slug === m)?.title)
    .filter(Boolean) as string[];

  const [step, setStep] = useState(0);
  const [picked, setPicked] = useState<string[]>(initial);
  const [budget, setBudget] = useState("");
  const [form, setForm] = useState({ name: "", email: "", company: "", message: "" });
  const [sent, setSent] = useState(false);

  const toggle = (t: string) => setPicked((p) => (p.includes(t) ? p.filter((x) => x !== t) : [...p, t]));
  const canNext = step === 0 ? picked.length > 0 : step === 1 ? !!budget : form.name && /\S+@\S+\.\S+/.test(form.email);

  const submit = () => {
    const body = `Name: ${form.name}\nEmail: ${form.email}\nCompany: ${form.company}\nServices: ${picked.join(", ")}\nBudget: ${budget}\n\n${form.message}`;
    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(`New project: ${form.company || form.name}`)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div className="flow-done" initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}>
        <h2 className="display">Thanks, {form.name.split(" ")[0]}!</h2>
        <p className="lead">Your email app should have opened with everything filled in. Hit send and we&apos;ll reply within one business day.</p>
      </motion.div>
    );
  }

  return (
    <div className="flow">
      <div className="flow-steps">
        {["Services", "Budget", "Details"].map((s, i) => (
          <span key={s} className={i <= step ? "on" : ""}>0{i + 1} {s}</span>
        ))}
      </div>

      <AnimatePresence mode="wait">
        <motion.div key={step} initial={{ opacity: 0, x: 60 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -60 }} transition={{ duration: 0.45 }}>
          {step === 0 && (
            <>
              <h2 className="flow-q">What do you need?</h2>
              <div className="flow-options">
                {services.map((s) => (
                  <button key={s.slug} className={`opt ${picked.includes(s.title) ? "on" : ""}`} onClick={() => toggle(s.title)}>{s.title}</button>
                ))}
              </div>
            </>
          )}
          {step === 1 && (
            <>
              <h2 className="flow-q">Monthly budget?</h2>
              <div className="flow-options">
                {budgets.map((b) => (
                  <button key={b} className={`opt ${budget === b ? "on" : ""}`} onClick={() => setBudget(b)}>{b}</button>
                ))}
              </div>
            </>
          )}
          {step === 2 && (
            <>
              <h2 className="flow-q">Tell us about you.</h2>
              <div className="flow-fields">
                {(["name", "email", "company"] as const).map((f) => (
                  <label key={f}>
                    <span>{f === "name" ? "Your name *" : f === "email" ? "Email *" : "Company"}</span>
                    <input type={f === "email" ? "email" : "text"} value={form[f]} onChange={(e) => setForm({ ...form, [f]: e.target.value })} />
                  </label>
                ))}
                <label className="full">
                  <span>Project details</span>
                  <textarea rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
                </label>
              </div>
            </>
          )}
        </motion.div>
      </AnimatePresence>

      <div className="flow-nav">
        {step > 0 && <button className="btn btn-ghost" onClick={() => setStep(step - 1)}>Back</button>}
        {step < 2 ? (
          <button className="btn" disabled={!canNext} onClick={() => setStep(step + 1)}>Next</button>
        ) : (
          <button className="btn" disabled={!canNext} onClick={submit}>Send enquiry</button>
        )}
      </div>
    </div>
  );
}
