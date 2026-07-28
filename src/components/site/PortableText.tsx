import { Fragment } from "react";

type Span = { text?: string };
type Block = {
  _type?: string;
  _key?: string;
  style?: string;
  listItem?: string;
  children?: Span[];
};

// Minimal Portable Text renderer for our catalogue descriptions
// (bullet lists + paragraphs). Upgrade to @portabletext/react if we add
// links, headings or embedded images later.
export function PortableText({ value }: { value?: Block[] }) {
  if (!value?.length) return null;

  const nodes: React.ReactNode[] = [];
  let bullets: React.ReactNode[] = [];

  const flush = () => {
    if (bullets.length) {
      nodes.push(
        <ul key={`ul-${nodes.length}`} className="space-y-2">
          {bullets}
        </ul>
      );
      bullets = [];
    }
  };

  value.forEach((b, i) => {
    if (b._type !== "block") return;
    const text = (b.children || []).map((c) => c.text || "").join("");
    if (!text) return;
    if (b.listItem === "bullet") {
      bullets.push(
        <li key={b._key || i} className="flex gap-2">
          <span className="mt-0.5 text-gold" aria-hidden="true">◆</span>
          <span>{text}</span>
        </li>
      );
    } else {
      flush();
      nodes.push(
        <p key={b._key || i} className="leading-relaxed">
          {text}
        </p>
      );
    }
  });
  flush();

  return <div className="space-y-3 text-sm text-ink/70">{nodes.map((n, i) => <Fragment key={i}>{n}</Fragment>)}</div>;
}
