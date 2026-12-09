"use client";
import { useEffect, useRef, useState, type ReactNode } from "react";

/** A Higgsfield image (usually a cut-out PNG). Shows `fallback` until the file exists. */
export default function AssetImage({
  src,
  alt,
  className,
  fallback,
}: {
  src: string;
  alt: string;
  className?: string;
  fallback: ReactNode;
}) {
  const ref = useRef<HTMLImageElement>(null);
  const [missing, setMissing] = useState(false);

  // Catch errors that happened before hydration.
  useEffect(() => {
    const img = ref.current;
    if (img && img.complete && img.naturalWidth === 0) setMissing(true);
  }, [src]);

  if (missing) return <>{fallback}</>;
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} src={src} alt={alt} className={className} onError={() => setMissing(true)} draggable={false} loading="lazy" decoding="async" />;
}
