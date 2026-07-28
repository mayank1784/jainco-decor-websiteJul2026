import { Suspense } from "react";
import type { Metadata } from "next";
import { client } from "@/sanity/client";
import { allProductsQuery } from "@/sanity/queries";
import type { ProductCard } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { SearchClient } from "@/components/site/SearchClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Search",
  description: "Search the Jainco Decor wholesale catalogue — table covers, appliance covers, mats, aprons and more.",
  robots: { index: false },
};

type Item = ProductCard & { category?: string };

export default async function SearchPage() {
  const products = await client.fetch<Item[]>(allProductsQuery);

  return (
    <div className="min-h-screen bg-ivory text-ink">
      <Header />
      <section className="mx-auto max-w-6xl px-4 py-10 md:px-8">
        <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Catalogue</p>
        <h1 className="mb-6 mt-1 font-heading text-2xl font-extrabold md:text-4xl">Search</h1>
        <Suspense fallback={<p className="text-sm text-ink/50">Loading…</p>}>
          <SearchClient products={products} />
        </Suspense>
      </section>
      <Footer />
      <div className="h-16 md:hidden" />
    </div>
  );
}
