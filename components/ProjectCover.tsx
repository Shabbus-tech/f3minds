import type { Project } from "@/lib/data";
import AssetImage from "./AssetImage";
import Visual from "./Visual";

/** Cover for a project: Behance image for design, browser-frame card for websites. */
export default function ProjectCover({ p, className = "" }: { p: Project; className?: string }) {
  if (p.kind === "Design") return <Visual src={p.image} colors={p.colors} className={className} />;

  const domain = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : p.title.toLowerCase().replace(/\s+/g, "") + ".com";
  return (
    <div className={`browser ${className}`} style={{ background: `radial-gradient(120% 120% at 15% 0%, ${p.colors[0]}, ${p.colors[1]} 65%)` }}>
      <div className="browser-bar">
        <i /><i /><i />
        <span>{domain}</span>
      </div>
      <div className="browser-body">
        <AssetImage
          src={p.image}
          alt={`${p.title} website`}
          className="browser-shot"
          fallback={
            <div className="browser-fallback">
              <span className="browser-tags">{p.tags.join(" · ")}</span>
              <span className="browser-title">{p.title}</span>
            </div>
          }
        />
      </div>
    </div>
  );
}
