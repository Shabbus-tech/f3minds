"use client";
import { useEffect, useRef, useState } from "react";
import Visual from "./Visual";

/** Phone mockup that plays the looping Higgsfield clip, or a gradient until it exists. */
export default function StudioLoop() {
  const ref = useRef<HTMLVideoElement>(null);
  const [missing, setMissing] = useState(false);
  useEffect(() => {
    const v = ref.current;
    if (v && (v.error || v.networkState === 3)) setMissing(true);
  }, []);
  return (
    <div className="phone">
      {missing ? (
        <Visual src="/assets/hf/studio.jpg" colors={["#7b5cff", "#0b0b12"]} className="phone-visual" />
      ) : (
        <video ref={ref} src="/assets/hf/loop.mp4" autoPlay muted loop playsInline onError={() => setMissing(true)} />
      )}
      <span className="tag">Generated with Higgsfield</span>
    </div>
  );
}
