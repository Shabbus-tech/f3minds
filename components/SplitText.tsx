type Props = { text: string; className?: string; as?: "h1" | "h2" | "h3" | "p"; delay?: number };

/** Plain heading. (Kept as a component so existing pages keep working; no word-by-word animation.) */
export default function SplitText({ text, className, as = "h2" }: Props) {
  const Tag = as;
  return <Tag className={className}>{text}</Tag>;
}
