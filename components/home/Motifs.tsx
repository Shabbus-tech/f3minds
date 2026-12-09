import type { Service } from "@/lib/data";

/* Each service gets its own animated visual language. Pure SVG + CSS, no images. */

function Radar() {
  return (
    <svg viewBox="0 0 400 400" className="motif motif-radar">
      {[60, 110, 160].map((r) => <circle key={r} cx="200" cy="200" r={r} />)}
      <line x1="40" y1="200" x2="360" y2="200" /><line x1="200" y1="40" x2="200" y2="360" />
      <g className="sweep"><path d="M200 200 L200 40 A160 160 0 0 1 338 120 Z" /></g>
      {[[150, 120], [270, 170], [230, 290], [120, 250]].map(([x, y], i) => (
        <circle key={i} cx={x} cy={y} r="6" className="blip" style={{ animationDelay: `${i * 0.7}s` }} />
      ))}
      <text x="200" y="385" textAnchor="middle">REACH · LEADS · GROWTH</text>
    </svg>
  );
}

function Mark() {
  return (
    <svg viewBox="0 0 400 400" className="motif motif-mark">
      <g className="grid">{[80, 140, 200, 260, 320].map((v) => <g key={v}><line x1={v} y1="40" x2={v} y2="360" /><line x1="40" y1={v} x2="360" y2={v} /></g>)}</g>
      <circle cx="200" cy="200" r="120" className="guide" />
      <g className="mark-shape">
        <rect x="120" y="120" width="70" height="160" />
        <rect x="190" y="120" width="90" height="50" className="o" />
        <rect x="190" y="185" width="65" height="40" className="y" />
      </g>
      <text x="200" y="385" textAnchor="middle">IDENTITY · SYSTEM · STORY</text>
    </svg>
  );
}

function Build() {
  return (
    <svg viewBox="0 0 400 400" className="motif motif-build">
      <rect x="40" y="60" width="320" height="260" rx="10" className="frame" />
      <line x1="40" y1="90" x2="360" y2="90" className="frame" />
      {[0, 1, 2].map((i) => <circle key={i} cx={60 + i * 16} cy="75" r="4" className="dotc" />)}
      <rect x="60" y="108" width="180" height="26" className="b b1" />
      <rect x="60" y="144" width="120" height="10" className="b b2" />
      <rect x="60" y="166" width="280" height="80" className="b b3" />
      <rect x="60" y="258" width="86" height="44" className="b b4" />
      <rect x="157" y="258" width="86" height="44" className="b b5" />
      <rect x="254" y="258" width="86" height="44" className="b b6" />
      <text x="200" y="385" textAnchor="middle">DESIGN · BUILD · CONVERT</text>
    </svg>
  );
}

function Neural() {
  const nodes = [[90, 110], [90, 200], [90, 290], [200, 80], [200, 160], [200, 240], [200, 320], [310, 150], [310, 250]];
  const edges = [[0, 3], [0, 4], [1, 4], [1, 5], [2, 5], [2, 6], [3, 7], [4, 7], [4, 8], [5, 7], [5, 8], [6, 8]];
  return (
    <svg viewBox="0 0 400 400" className="motif motif-neural">
      {edges.map(([a, b], i) => (
        <g key={i}>
          <line x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
          <circle r="3.5" className="pulse">
            <animateMotion dur={`${2 + (i % 4) * 0.5}s`} repeatCount="indefinite" path={`M${nodes[a][0]} ${nodes[a][1]} L${nodes[b][0]} ${nodes[b][1]}`} />
          </circle>
        </g>
      ))}
      {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i > 6 ? 14 : 9} className={i > 6 ? "out" : "node"} />)}
      <text x="200" y="385" textAnchor="middle">AUTOMATE · ASSIST · INTEGRATE</text>
    </svg>
  );
}

function Device() {
  return (
    <svg viewBox="0 0 400 400" className="motif motif-device">
      <rect x="130" y="40" width="140" height="290" rx="24" className="phone" />
      <clipPath id="screen"><rect x="140" y="55" width="120" height="260" rx="14" /></clipPath>
      <g clipPath="url(#screen)">
        <g className="screens">
          {[0, 1, 2].map((i) => (
            <g key={i} transform={`translate(0 ${i * 270})`}>
              <rect x="150" y="70" width="100" height="70" className={i === 1 ? "y" : "o"} />
              <rect x="150" y="152" width="70" height="10" className="l" />
              <rect x="150" y="170" width="100" height="10" className="l" />
              <rect x="150" y="196" width="46" height="46" className="l" />
              <rect x="204" y="196" width="46" height="46" className="l" />
              <rect x="150" y="256" width="100" height="30" className={i === 1 ? "o" : "y"} />
            </g>
          ))}
        </g>
      </g>
      <rect x="280" y="120" width="80" height="150" rx="10" className="tablet" />
      <rect x="40" y="150" width="80" height="120" rx="10" className="tablet" />
      <text x="200" y="385" textAnchor="middle">IDEA · PRODUCT · PLATFORM</text>
    </svg>
  );
}

function Frames() {
  return (
    <svg viewBox="0 0 400 400" className="motif motif-frames">
      <g className="strip">
        {Array.from({ length: 8 }).map((_, i) => (
          <g key={i} transform={`translate(${i * 110 - 220} 0)`}>
            <rect x="10" y="120" width="96" height="140" className={i % 3 === 0 ? "f o" : i % 3 === 1 ? "f y" : "f"} />
            {[0, 1, 2, 3, 4].map((h) => <rect key={h} x={16 + h * 18} y="102" width="10" height="10" className="hole" />)}
            {[0, 1, 2, 3, 4].map((h) => <rect key={`b${h}`} x={16 + h * 18} y="268" width="10" height="10" className="hole" />)}
          </g>
        ))}
      </g>
      <circle cx="200" cy="190" r="46" className="rec" />
      <circle cx="200" cy="190" r="12" className="rec-dot" />
      <text x="200" y="385" textAnchor="middle">GENERATE · DIRECT · PRODUCE</text>
    </svg>
  );
}

export default function Motif({ type }: { type: Service["motif"] }) {
  switch (type) {
    case "radar": return <Radar />;
    case "mark": return <Mark />;
    case "build": return <Build />;
    case "neural": return <Neural />;
    case "device": return <Device />;
    case "frames": return <Frames />;
  }
}
