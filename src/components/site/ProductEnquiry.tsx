"use client";
import { useState } from "react";
import { WA_NUMBER } from "@/lib/site";

type Opt = { _key?: string; name?: string; values?: string[] };

const Whatsapp = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.2Z"/></svg>
);

export function ProductEnquiry({
  title,
  price,
  options,
}: {
  title: string;
  price: string;
  options?: Opt[];
}) {
  const [sel, setSel] = useState<Record<string, string>>({});

  const choose = (axis: string, val: string) =>
    setSel((s) => ({ ...s, [axis]: s[axis] === val ? "" : val }));

  const chosen = Object.entries(sel).filter(([, v]) => v);
  const msg = [
    "Hello Jainco Decor! I'd like wholesale rates for:",
    "",
    `Product: ${title} (${price})`,
    ...(chosen.length ? ["", ...chosen.map(([k, v]) => `${k}: ${v}`)] : []),
  ].join("\n");
  const url = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`;

  return (
    <>
      {options?.map((opt) =>
        opt?.values?.length && opt.name ? (
          <div key={opt._key || opt.name} className="mt-5">
            <div className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-ink/50">
              {opt.name}
              {sel[opt.name] ? (
                <span className="ml-2 normal-case tracking-normal text-gold">{sel[opt.name]}</span>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-2">
              {opt.values.map((v) => {
                const active = sel[opt.name!] === v;
                return (
                  <button
                    key={v}
                    type="button"
                    aria-pressed={active}
                    onClick={() => choose(opt.name!, v)}
                    className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition ${
                      active
                        ? "border-gold bg-gold/10 text-ink"
                        : "border-black/15 text-ink/70 hover:border-ink/40"
                    }`}
                  >
                    {v}
                  </button>
                );
              })}
            </div>
          </div>
        ) : null
      )}

      <p className="mt-5 text-xs text-ink/50">
        Minimum order quantity applies. Pick your options above — they&apos;re added to your message automatically.
      </p>

      <div className="mt-5 flex flex-wrap gap-3">
        <a
          href={url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:brightness-95"
        >
          <Whatsapp /> Enquire on WhatsApp
        </a>
      </div>

      {/* Mobile sticky bar (reflects the current selection) */}
      <div className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-black/10 bg-ivory px-4 py-3 md:hidden">
        <span className="leading-tight">
          <span className="block text-[11px] capitalize text-ink/50">
            {title}
            {chosen.length ? ` · ${chosen.map(([, v]) => v).join(", ")}` : ""}
          </span>
          <span className="block text-sm font-bold">
            {price} <span className="text-[10px] font-normal text-ink/40">wholesale</span>
          </span>
        </span>
        <a href={url} target="_blank" rel="noopener noreferrer" className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink">
          Enquire
        </a>
      </div>
      <div className="h-16 md:hidden" />
    </>
  );
}
