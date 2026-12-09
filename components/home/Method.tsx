import { method } from "@/lib/data";

export default function Method() {
  return (
    <section className="method" aria-labelledby="method-h">
      <header className="sec-head" data-reveal>
        <p className="label">The F3 method</p>
        <h2 id="method-h" className="h2">Three stages. One direction: <span className="o">growth.</span></h2>
      </header>
      <ol className="method-grid">
        {method.map((m, i) => (
          <li key={m.word} data-reveal style={{ transitionDelay: `${i * 80}ms` }}>
            <span className="m-n">0{i + 1}</span>
            <h3 className={`m-word m-${i}`}>{m.word}</h3>
            <p>{m.text}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}
