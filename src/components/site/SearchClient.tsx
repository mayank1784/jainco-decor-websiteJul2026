"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { enquire, priceRange, type ProductCard } from "@/lib/site";
import { ImageTile } from "./ImageTile";

type Item = ProductCard & { category?: string };

export function SearchClient({ products }: { products: Item[] }) {
  const sp = useSearchParams();
  const [q, setQ] = useState(sp.get("q") || "");

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return products;
    return products.filter((p) => {
      const hay = `${p.title} ${p.category || ""}`.toLowerCase();
      return terms.every((t) => hay.includes(t));
    });
  }, [q, products]);

  return (
    <div>
      <div className="relative">
        <svg className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink/40" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          autoFocus
          placeholder="Search products — e.g. cherry table cover, fridge, apron…"
          className="w-full rounded-full border border-black/15 bg-white py-3 pl-11 pr-4 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
      </div>

      <p className="mt-4 text-xs text-ink/50">
        {q ? `${results.length} result${results.length === 1 ? "" : "s"} for “${q}”` : `${products.length} products`}
      </p>

      {results.length === 0 ? (
        <div className="mt-6 rounded-2xl border border-black/5 bg-white p-10 text-center text-sm text-ink/50">
          No products match “{q}”.{" "}
          <a href={enquire(q)} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold">Ask us on WhatsApp →</a>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
          {results.map((p) => (
            <div key={p._id} className="group overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:border-gold/40">
              <Link href={`/products/${p.slug}`}>
                <ImageTile image={p.mainImage} label={p.title} />
              </Link>
              <div className="p-3">
                <Link href={`/products/${p.slug}`} className="text-[13px] font-semibold capitalize leading-tight hover:text-gold">{p.title}</Link>
                {p.category ? <div className="text-[11px] capitalize text-ink/45">{p.category}</div> : null}
                <div className="mt-2 flex items-center justify-between">
                  <div>
                    <div className="text-[13px] font-bold">{priceRange(p.lowerPrice, p.upperPrice)}</div>
                    <div className="text-[9px] uppercase tracking-widest text-ink/40">wholesale</div>
                  </div>
                  <a href={enquire(p.title)} target="_blank" rel="noopener noreferrer" className="rounded-full bg-ink px-3 py-1.5 text-[11px] font-semibold text-ivory transition hover:bg-gold hover:text-ink">Enquire</a>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
