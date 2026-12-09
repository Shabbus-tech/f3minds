"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

/** Floating toggle to compare the two homepage versions. */
export default function VersionSwitch() {
  const path = usePathname();
  if (path !== "/" && path !== "/v2") return null;
  return (
    <div className="vswitch" role="navigation" aria-label="Homepage versions">
      <Link href="/" className={path === "/" ? "on" : ""}>Version A</Link>
      <Link href="/v2" className={path === "/v2" ? "on" : ""}>Version B</Link>
    </div>
  );
}
