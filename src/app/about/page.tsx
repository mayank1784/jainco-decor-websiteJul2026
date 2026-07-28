import Link from "next/link";
import type { Metadata } from "next";
import { enquire } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyEnquire } from "@/components/site/StickyEnquire";
import { Diamond } from "@/components/site/Diamond";

export const metadata: Metadata = {
  title: "About — a family manufacturer since 2007",
  description:
    "Jainco Decor (Jain Enterprises) is a family-run home-furnishing manufacturer and importer from Karol Bagh, Delhi — serving India's trade since 2007. 700+ orders a day, Pan-India dispatch.",
};

const founders = [
  {
    initials: "AJ",
    name: "Atul Jain",
    role: "Co-founder · strategy & sourcing",
    bio: "Two decades in home furnishing. Leads product direction, sourcing and the trade relationships the business is built on.",
  },
  {
    initials: "TJ",
    name: "Tarun Jain",
    role: "Co-founder · operations & dispatch",
    bio: "Runs manufacturing, inventory and logistics — the machinery behind 700+ orders a day going out across India.",
  },
];

const values = [
  { t: "Made and curated in-house", d: "We manufacture our core lines and carefully import select ranges — every lot quality-checked before it ships." },
  { t: "Direct trade pricing", d: "You buy from the maker, not a chain of middlemen. That's the whole point of dealing with us." },
  { t: "Honest by default", d: "We tell you what's manufactured and what's imported. No inflated claims, no fake scarcity." },
];

export default function AboutPage() {
  return (
    <div className="bg-ivory text-ink">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-black/5">
        <Diamond className="pointer-events-none absolute -right-10 -top-10 hidden w-56 text-gold/15 md:block" />
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8 md:py-20">
          <p className="font-serif italic text-gold">Making homes beautiful since 2007</p>
          <h1 className="mt-3 max-w-3xl font-heading text-4xl font-extrabold leading-[1.08] tracking-tight md:text-6xl">
            A family manufacturer, serving India&apos;s home-furnishing trade.
          </h1>
          <p className="mt-5 max-w-2xl text-sm leading-relaxed text-ink/70 md:text-base">
            Jainco Decor is the brand of Jain Enterprises — a family business from Beadon Pura, Karol Bagh, Delhi. We&apos;ve made and supplied home furnishings since 2007, and today ship 700+ orders a day to retailers, resellers and distributors across India.
          </p>
        </div>
      </section>

      {/* Trust strip */}
      <section className="bg-ink text-ivory">
        <div className="mx-auto flex max-w-6xl divide-x divide-white/10 px-4 py-5 text-center md:px-8">
          {[["2007", "established"], ["700+", "orders / day"], ["80+", "products"], ["Pan-India", "dispatch"]].map(([n, l]) => (
            <div key={l} className="flex-1 px-1">
              <div className="font-heading text-lg font-bold text-gold md:text-2xl">{n}</div>
              <div className="text-[10px] uppercase tracking-wider text-ivory/60 md:text-xs">{l}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Story */}
      <section className="mx-auto max-w-3xl px-4 py-14 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Our story</p>
        <div className="mt-4 space-y-4 text-sm leading-relaxed text-ink/75 md:text-base">
          <p>What began in 2007 as an importer and manufacturer of home furnishings has grown into a trusted supply partner for the trade. We built the business the old way — on product quality, honest dealing and reliable dispatch.</p>
          <p>In 2021 the second generation brought Jainco Decor online. Today the same catalogue that stocks shops across the country is available to any trade buyer through our marketplaces and this site — at true wholesale rates, direct from us.</p>
          <p>Some of our ranges are manufactured in our own unit; others we import and quality-test lot by lot. We&apos;ll always tell you which is which. That transparency is why our buyers keep coming back.</p>
        </div>
      </section>

      {/* Values */}
      <section className="border-y border-black/5 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8">
          <h2 className="font-heading text-2xl font-extrabold md:text-3xl">What we stand for</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {values.map((v) => (
              <div key={v.t} className="rounded-2xl border border-black/5 bg-ivory p-6">
                <Diamond className="w-8 text-gold" />
                <div className="mt-4 text-base font-semibold">{v.t}</div>
                <div className="mt-1 text-sm text-ink/60">{v.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Founders */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        <h2 className="font-heading text-2xl font-extrabold md:text-3xl">The people behind it</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-2">
          {founders.map((p) => (
            <div key={p.name} className="flex gap-5 rounded-2xl border border-black/5 bg-white p-6">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-ink text-lg font-bold text-gold">{p.initials}</div>
              <div>
                <div className="text-lg font-semibold">{p.name}</div>
                <div className="text-xs uppercase tracking-wider text-gold">{p.role}</div>
                <p className="mt-2 text-sm text-ink/60">{p.bio}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-6xl px-4 pb-16 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center md:px-16 md:text-left">
          <Diamond className="pointer-events-none absolute -right-8 -bottom-10 w-48 text-gold/15" />
          <div className="md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <h2 className="font-heading text-2xl font-extrabold text-ivory md:text-3xl">Let&apos;s talk wholesale</h2>
              <p className="mx-auto mt-2 max-w-md text-sm text-ivory/70 md:mx-0">Retailer, reseller or distributor? Get our rate card and MOQ in one message.</p>
            </div>
            <div className="mt-5 flex flex-wrap justify-center gap-3 md:mt-0">
              <a href={enquire()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink hover:brightness-95">Wholesale inquiry</a>
              <Link href="/contact" className="rounded-full border border-ivory/40 px-7 py-3 text-sm font-semibold text-ivory hover:bg-ivory hover:text-ink">Contact us</Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <StickyEnquire />
    </div>
  );
}
