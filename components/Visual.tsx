"use client";
/* eslint-disable @next/next/no-img-element */
import type { CSSProperties } from "react";

/** An image (lazy-loaded) over a brand-coloured base, so slots never look empty. */
export default function Visual({
  src,
  colors,
  className = "",
  style,
  alt = "",
}: {
  src: string;
  colors: readonly [string, string] | [string, string];
  className?: string;
  style?: CSSProperties;
  alt?: string;
}) {
  return (
    <div className={`visual ${className}`} style={{ background: `linear-gradient(160deg, ${colors[0]}, ${colors[1]} 70%)`, ...style }}>
      <img src={src} alt={alt} loading="lazy" decoding="async" onError={(e) => (e.currentTarget.style.display = "none")} />
    </div>
  );
}
