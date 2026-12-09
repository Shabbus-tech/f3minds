import type { ReactNode } from "react";

/** Marks content for the gentle, CSS-only fade-in handled by RevealObserver. Visible by default. */
export default function Reveal({ children, className }: { children: ReactNode; delay?: number; className?: string }) {
  return <div className={className} data-reveal>{children}</div>;
}
