"use client";
import { useEffect, useRef, useState } from "react";
import { useMotionValueEvent, type MotionValue } from "framer-motion";

/**
 * A video whose playhead follows scroll progress (0 → 1), like the Higgsfield
 * product sites. Encode clips with a keyframe on every frame for smooth scrubbing:
 *   ffmpeg -i in.mp4 -c:v libx264 -g 1 -crf 22 -an -movflags +faststart out.mp4
 * Renders nothing (and calls onMissing) until the file exists.
 */
export default function ScrollVideo({
  src,
  progress,
  className,
  onMissing,
}: {
  src: string;
  progress: MotionValue<number>;
  className?: string;
  onMissing?: () => void;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);
  const target = useRef(0);

  useMotionValueEvent(progress, "change", (p) => {
    const v = ref.current;
    if (v && v.duration) target.current = Math.min(Math.max(p, 0), 0.999) * v.duration;
  });

  // Catch a load error that happened before hydration.
  useEffect(() => {
    const v = ref.current;
    if (v && (v.error || v.networkState === 3)) {
      setMissing(true);
      onMissing?.();
    }
  }, [onMissing]);

  // Ease the playhead toward the target so scrubbing feels smooth.
  useEffect(() => {
    let raf = 0;
    const tick = () => {
      const v = ref.current;
      if (v && v.readyState >= 2) {
        const diff = target.current - v.currentTime;
        if (Math.abs(diff) > 0.01) v.currentTime += diff * 0.25;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  if (missing) return null;
  return (
    <video
      ref={ref}
      className={className}
      src={src}
      muted
      playsInline
      preload="auto"
      onError={() => {
        setMissing(true);
        onMissing?.();
      }}
    />
  );
}
