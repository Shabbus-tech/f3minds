import { whyF3 } from "@/lib/data";

export default function Why() {
  return (
    <section className="why" aria-labelledby="why-h">
      <header className="sec-head" data-reveal>
        <p className="label">Why F3 Minds</p>
        <h2 id="why-h" className="h2">MORE THAN AN AGENCY.<br /><span className="o">A PARTNER IN YOUR GROWTH.</span></h2>
      </header>
      <div className="why-grid">
        {whyF3.map((w, i) => (
          <div key={w.title} className="why-item" data-reveal>
            <span className="why-n">0{i + 1}</span>
            <h3>{w.title}</h3>
            <p>{w.text}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
