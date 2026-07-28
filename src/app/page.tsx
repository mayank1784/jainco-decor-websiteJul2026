import Link from "next/link";
import { client } from "@/sanity/client";
import { homeQuery } from "@/sanity/queries";
import { enquire, priceRange, type CategoryCard, type ProductCard } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { StickyEnquire } from "@/components/site/StickyEnquire";
import { ImageTile } from "@/components/site/ImageTile";
import { Diamond } from "@/components/site/Diamond";

export const revalidate = 60;

const whyPoints = [
  { t: "Direct factory pricing", d: "No reseller markup between us and you.", icon: "M3 7h18M3 12h18M3 17h18" },
  { t: "Every lot tested in-house", d: "Manufactured and curated, quality-checked.", icon: "M5 12l4 4L19 6" },
  { t: "Consistent supply at volume", d: "700+ orders a day, dispatched Pan-India.", icon: "M3 13h13l3 4h2M3 7h10v10H3z" },
];

export default async function HomePage() {
  const { categories, featured } = await client.fetch<{
    categories: CategoryCard[];
    featured: ProductCard[];
  }>(homeQuery);

  return (
    <div className="bg-ivory text-ink">
      <Header />

      {/* Hero */}
      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-6xl gap-8 px-4 pt-10 pb-8 md:grid-cols-2 md:items-center md:px-8 md:pt-16 md:pb-14">
          <div className="relative">
            <Diamond className="pointer-events-none absolute -left-10 -top-10 hidden w-40 text-gold/20 md:block" />
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-gold">Manufacturer &amp; importer</p>
            <h1 className="mt-4 font-heading text-4xl font-extrabold leading-[1.05] tracking-tight md:text-6xl">
              Home furnishing,<br />straight from<br />the <span className="text-gold">makers.</span>
            </h1>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-ink/70 md:text-base">
              Since 2007. 700+ orders a day, shipped across India — PVC table covers, appliance covers, mats and more, at true wholesale rates.
            </p>
            <p className="mt-2 font-serif italic text-gold/90">Making homes beautiful since 2007</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <a href={enquire()} target="_blank" rel="noopener noreferrer" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink transition hover:brightness-95">Wholesale inquiry</a>
              <Link href="/categories" className="rounded-full border border-ink px-6 py-3 text-sm font-semibold transition hover:bg-ink hover:text-ivory">View catalog</Link>
            </div>
          </div>

          {/* Catalogue peek */}
          <div id="catalogue" className="md:pl-4">
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">From the catalogue</p>
            <div className="-mr-4 flex snap-x gap-3 overflow-x-auto pb-2 md:mr-0 md:grid md:grid-cols-2">
              {featured?.map((p) => (
                <Link key={p._id} href={`/products/${p.slug}`} className="w-40 shrink-0 snap-start overflow-hidden rounded-2xl border border-black/5 bg-white md:w-auto">
                  <ImageTile image={p.mainImage} label={p.title} sizes="160px" />
                  <div className="p-3">
                    <div className="text-[13px] font-semibold leading-tight">{p.title}</div>
                    <div className="mt-1 text-[13px] font-bold">{priceRange(p.lowerPrice, p.upperPrice)}</div>
                    <div className="text-[10px] uppercase tracking-widest text-ink/40">wholesale</div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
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

      {/* Categories */}
      <section id="wholesale" className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-ink/40">Shop by</p>
        <h2 className="mt-1 font-heading text-2xl font-extrabold md:text-4xl">Our categories</h2>
        <p className="mt-2 max-w-xl text-sm text-ink/60">A wide home-furnishing range, made and curated in-house.</p>
        <div className="mt-8 grid grid-cols-2 gap-4 md:grid-cols-3">
          {categories?.filter((c) => (c.count ?? 0) > 0).slice(0, 6).map((c) => (
            <Link key={c._id} href={`/categories/${c.slug}`} className="group overflow-hidden rounded-2xl border border-black/5 bg-white transition hover:border-gold/40">
              <ImageTile image={c.image} label={c.title} />
              <div className="flex items-center justify-between p-4">
                <div>
                  <div className="text-sm font-semibold">{c.title}</div>
                  <div className="text-xs text-ink/50">{c.count} designs</div>
                </div>
                <span className="text-gold transition group-hover:translate-x-1">→</span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 text-center">
          <Link href="/categories" className="border-b border-gold pb-0.5 text-sm font-semibold text-gold">
            View all categories →
          </Link>
        </div>
      </section>

      {/* Why manufacturer */}
      <section id="about" className="border-y border-black/5 bg-white">
        <div className="mx-auto max-w-6xl px-4 py-14 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">Why Jainco</p>
          <h2 className="mt-1 font-heading text-2xl font-extrabold md:text-4xl">Buy from the maker,<br className="hidden md:block" /> not a middleman</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {whyPoints.map((p) => (
              <div key={p.t} className="rounded-2xl border border-black/5 bg-ivory p-6">
                <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="#BF984A" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={p.icon} /></svg>
                <div className="mt-4 text-base font-semibold">{p.t}</div>
                <div className="mt-1 text-sm text-ink/60">{p.d}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Reseller */}
      <section className="mx-auto max-w-6xl px-4 py-14 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-ink px-6 py-12 text-center md:px-16 md:text-left">
          <Diamond className="pointer-events-none absolute -right-8 -bottom-10 w-48 text-gold/15" />
          <div className="md:flex md:items-center md:justify-between md:gap-8">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">For the trade</p>
              <h2 className="mt-3 font-heading text-2xl font-extrabold text-ivory md:text-4xl">Become a reseller</h2>
              <p className="mx-auto mt-3 max-w-md text-sm text-ivory/70 md:mx-0">Retailers, distributors and online sellers — get MOQ-based bulk rates in one message.</p>
            </div>
            <a href={enquire("Reseller / bulk rates")} target="_blank" rel="noopener noreferrer" className="mt-6 inline-block whitespace-nowrap rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:brightness-95 md:mt-0">Get bulk rates</a>
          </div>
        </div>
      </section>

      <Footer />
      <StickyEnquire />
    </div>
  );
}
