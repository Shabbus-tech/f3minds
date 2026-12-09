import type { ReactNode } from "react";

/** Pass-through wrapper (magnetic hover effect removed for clarity). */
export default function Magnetic({ children }: { children: ReactNode; strength?: number }) {
  return <>{children}</>;
}
