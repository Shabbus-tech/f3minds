"use client";
import Link from "next/link";
import { Suspense, useEffect, useRef, useState } from "react";
import { areas, questions, score } from "@/lib/assessment";
import ContactForm from "../ContactForm";

type Step = "intro" | number | "result";

/** Growth Opportunity Finder: six questions, one per screen, then a short personalised report. */
export default function GrowthFinder() {
  const [step, setStep] = useState<Step>("intro");
  const [answers, setAnswers] = useState<number[]>([]);
  const [consult, setConsult] = useState(false);
  const panel = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    panel.current?.focus({ preventScroll: true });
    const top = panel.current?.getBoundingClientRect().top ?? 0;
    if (top < 0 || top > window.innerHeight * 0.5) panel.current?.scrollIntoView({ block: "start" });
  }, [step]);

  const choose = (qi: number, oi: number) => {
    const next = [...answers.slice(0, qi), oi];
    setAnswers(next);
    setStep(qi + 1 < questions.length ? qi + 1 : "result");
  };

  const restart = () => { setAnswers([]); setConsult(false); setStep(0); };

  const ranked = step === "result" ? score(answers) : [];
  const top = ranked.slice(0, 3).filter((r) => r.value > 0);
  const summary = step === "result"
    ? `Growth Opportunity Finder results\n${questions.map((q, i) => `- ${q.q} ${q.options[answers[i]]?.label ?? ""}`).join("\n")}\n\nTop opportunities: ${top.map((t) => areas[t.area].title).join(", ")}\n\nI'd like to talk about this.`
    : "";

  return (
    <section className="finder" id="growth-check" aria-labelledby="finder-h">
      <div className="finder-copy" data-reveal>
        <p className="label">Growth Opportunity Finder</p>
        <h2 id="finder-h" className="h2">WHAT&apos;S HOLDING YOUR BUSINESS <span className="o">BACK?</span></h2>
        <p className="sec-sub">Answer a few simple questions to discover where your business has opportunities to improve visibility, generate qualified leads and convert more customers.</p>
        <ul className="finder-facts">
          <li><b>6</b> questions</li>
          <li><b>2</b> minutes</li>
          <li><b>0</b> sign-up needed</li>
        </ul>
      </div>

      <div className="finder-panel" ref={panel} tabIndex={-1} aria-live="polite">
        {step === "intro" && (
          <div className="fp-intro">
            <p className="fp-kicker">Free and instant</p>
            <h3>Get a short, personalised growth report.</h3>
            <p className="muted">We&apos;ll highlight your three biggest opportunities, explain why they matter and suggest practical next steps. No email required to see your results.</p>
            <button className="btn btn-lg" onClick={() => setStep(0)}>Find My Growth Opportunities <span aria-hidden>→</span></button>
          </div>
        )}

        {typeof step === "number" && (
          <div className="fp-q">
            <div className="fp-progress">
              <span>Question {step + 1} of {questions.length}</span>
              <div className="fp-bar" role="progressbar" aria-valuemin={0} aria-valuemax={questions.length} aria-valuenow={step + 1} aria-label="Progress">
                <i style={{ width: `${((step + 1) / questions.length) * 100}%` }} />
              </div>
            </div>
            <fieldset>
              <legend><h3>{questions[step].q}</h3></legend>
              <p className="muted small">{questions[step].help}</p>
              <div className="fp-opts">
                {questions[step].options.map((o, oi) => (
                  <button key={o.label} type="button" className={`fp-opt ${answers[step] === oi ? "sel" : ""}`} onClick={() => choose(step, oi)} aria-pressed={answers[step] === oi}>
                    <span className="fp-key" aria-hidden>{String.fromCharCode(65 + oi)}</span>{o.label}
                  </button>
                ))}
              </div>
            </fieldset>
            <div className="fp-nav">
              <button type="button" className="fp-back" onClick={() => setStep(step === 0 ? "intro" : step - 1)}>← Back</button>
            </div>
          </div>
        )}

        {step === "result" && (
          <div className="fp-result">
            <p className="fp-kicker">Your growth report</p>
            <h3>Your biggest opportunity: <span className="o">{areas[top[0]?.area ?? "conversion"].title}</span></h3>
            <ul className="fp-bars" aria-label="Opportunity by area">
              {ranked.map((r) => (
                <li key={r.area}>
                  <span>{areas[r.area].title}</span>
                  <div className="fp-bar"><i style={{ width: `${Math.max(r.pct, 4)}%` }} /></div>
                  <b>{r.pct >= 70 ? "High" : r.pct >= 35 ? "Medium" : "Low"}</b>
                </li>
              ))}
            </ul>
            <ol className="fp-recs">
              {top.map((t, i) => {
                const a = areas[t.area];
                return (
                  <li key={t.area}>
                    <p className="fp-rn">0{i + 1} · {a.title}</p>
                    <p>{a.why}</p>
                    <ul>{a.actions.map((x) => <li key={x}>{x}</li>)}</ul>
                    <Link href={`/services/${a.service.slug}`} className="tlink">How we help with {a.service.name} →</Link>
                  </li>
                );
              })}
            </ol>
            <div className="fp-actions">
              {!consult && <button className="btn" onClick={() => setConsult(true)}>Discuss My Results With F3 Minds <span aria-hidden>→</span></button>}
              <button className="btn btn-line" onClick={() => window.print()}>Save as PDF</button>
              <button className="fp-back" onClick={restart}>Start again</button>
            </div>
            {consult && (
              <div className="fp-consult">
                <p className="small muted">Your answers are included below, so we can come prepared. Edit anything you like.</p>
                <Suspense><ContactForm compact source="Growth Finder" prefillMessage={summary} /></Suspense>
              </div>
            )}
            <p className="small muted fp-note">This is a quick, general guide based on your answers, not a full audit.</p>
          </div>
        )}
      </div>
    </section>
  );
}
