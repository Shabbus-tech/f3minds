import type { CSSProperties } from "react";

/** Shows a Higgsfield-generated image, with a branded gradient underneath until the file exists. */
export default function Visual({
  src,
  colors,
  className = "",
  style,
}: {
  src: string;
  colors: readonly [string, string] | [string, string];
  className?: string;
  style?: CSSProperties;
}) {
  return (
    <div
      className={`visual ${className}`}
      style={{
        backgroundImage: `url(${src}), radial-gradient(120% 120% at 20% 10%, ${colors[0]}, ${colors[1]} 70%)`,
        ...style,
      }}
    />
  );
}
