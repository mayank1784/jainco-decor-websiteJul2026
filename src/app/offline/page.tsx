import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Offline", robots: { index: false } };

export default function OfflinePage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-ivory px-6 text-center text-ink">
      <Image src="/icons/icon-192.png" alt="Jainco Decor" width={72} height={72} className="rounded-2xl" />
      <h1 className="mt-6 font-heading text-2xl font-extrabold">You&apos;re offline</h1>
      <p className="mt-2 max-w-xs text-sm text-ink/60">
        Check your connection and try again. You can still reach us on WhatsApp.
      </p>
      <div className="mt-6 flex gap-3">
        <Link href="/" className="rounded-full bg-gold px-6 py-3 text-sm font-semibold text-ink">Retry</Link>
        <a href="https://wa.me/919891521784" className="rounded-full border border-ink px-6 py-3 text-sm font-semibold">WhatsApp</a>
      </div>
    </main>
  );
}
