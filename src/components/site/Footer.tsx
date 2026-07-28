import Image from "next/image";
import Link from "next/link";
import { WA_URL } from "@/lib/site";

export function Footer() {
  return (
    <footer id="contact" className="bg-ink text-ivory/70">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-3 md:px-8">
        <div>
          <Image
            src="/assets/jainco-logo-inverted.png"
            alt="Jainco Decor"
            width={96}
            height={96}
            className="h-14 w-auto"
          />
          <p className="mt-4 text-sm leading-relaxed">
            Jain Enterprises
            <br />
            2949-B/41 Beadon Pura, Karol Bagh,
            <br />
            New Delhi 110005
            <br />
            <span className="text-ivory/50">GSTIN 07AZYPK0127D1ZE</span>
          </p>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold text-ivory">Explore</div>
          <ul className="space-y-2">
            <li><Link href="/categories" className="hover:text-gold">Catalog</Link></li>
            <li><Link href="/#wholesale" className="hover:text-gold">Wholesale</Link></li>
            <li><Link href="/about" className="hover:text-gold">About</Link></li>
            <li><Link href="/contact" className="hover:text-gold">Contact</Link></li>
          </ul>
        </div>
        <div className="text-sm">
          <div className="mb-3 font-semibold text-ivory">Buying for your home?</div>
          <a href="https://jaincodecor.in" className="font-semibold text-gold">
            Shop retail → jaincodecor.in
          </a>
          <div className="mt-4 flex gap-4">
            <a href="https://instagram.com/jaincodecor" className="hover:text-gold">Instagram</a>
            <a href={WA_URL} target="_blank" rel="noopener noreferrer" className="hover:text-gold">WhatsApp</a>
          </div>
        </div>
      </div>
      <div className="border-t border-white/10 py-4 text-center text-xs text-ivory/40">
        © {new Date().getFullYear()} Jainco Decor · Jain Enterprises. All rights reserved.
      </div>
    </footer>
  );
}
