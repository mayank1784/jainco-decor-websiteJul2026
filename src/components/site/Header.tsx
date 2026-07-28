import Image from "next/image";
import Link from "next/link";
import { WA_URL, enquire } from "@/lib/site";
import { SearchBar } from "./SearchBar";

export function Header() {
  return (
    <header className="sticky top-0 z-40 bg-ivory/95 backdrop-blur border-b border-black/5">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 md:px-8">
        <Link href="/" aria-label="Jainco Decor home">
          <Image
            src="/assets/jainco-logo-transparent.png"
            alt="Jainco Decor — home furnishing manufacturer since 2007"
            width={132}
            height={132}
            priority
            className="h-11 w-auto"
          />
        </Link>
        <div className="flex items-center gap-3 md:gap-5">
          <SearchBar />
          <nav className="hidden items-center gap-6 text-sm font-medium md:flex">
            <Link href="/categories" className="hover:text-gold">Catalog</Link>
            <Link href="/#wholesale" className="hover:text-gold">Wholesale</Link>
            <Link href="/about" className="hover:text-gold">About</Link>
            <Link href="/contact" className="hover:text-gold">Contact</Link>
            <a
              href={enquire()}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-gold px-5 py-2.5 font-semibold text-ink transition hover:brightness-95"
            >
              Wholesale inquiry
            </a>
          </nav>
          <Link href="/search" aria-label="Search products" className="text-ink/70 md:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
          </Link>
          <a href={WA_URL} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp" className="text-gold md:hidden">
            <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.2Z"/></svg>
          </a>
        </div>
      </div>
    </header>
  );
}
