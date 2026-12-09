import type { Project } from "@/lib/data";
import AssetImage from "./AssetImage";
import Visual from "./Visual";

const shot = (url: string) => `https://s.wordpress.com/mshots/v1/${encodeURIComponent(url)}?w=1440&h=900`;

/** Project image: Behance cover for design work; for websites a local screenshot, else a live capture, in a browser frame. */
export default function ProjectCover({ p, className = "" }: { p: Project; className?: string }) {
  if (p.kind === "Design") return <Visual src={p.image} colors={p.colors} className={className} />;

  const domain = p.url ? new URL(p.url).hostname.replace(/^www\./, "") : p.title.toLowerCase().replace(/\s+/g, "") + ".com";
  const fallbackText = (
    <div className="browser-fallback">
      <span className="browser-tags">{p.tags.join(" · ")}</span>
      <span className="browser-title">{p.title}</span>
    </div>
  );
  return (
    <div className={`browser ${className}`} style={{ background: `linear-gradient(160deg, ${p.colors[0]}, ${p.colors[1]} 70%)` }}>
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
            p.url ? (
              <AssetImage src={shot(p.url)} alt={`${p.title} website`} className="browser-shot" fallback={fallbackText} />
            ) : (
              fallbackText
            )
          }
        />
      </div>
    </div>
  );
}
