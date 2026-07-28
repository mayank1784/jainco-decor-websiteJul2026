"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";

export function SearchBar() {
  const [q, setQ] = useState("");
  const router = useRouter();

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        router.push(`/search?q=${encodeURIComponent(q.trim())}`);
      }}
      className="hidden md:block"
      role="search"
    >
      <div className="relative">
        <svg className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-ink/40" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><circle cx="11" cy="11" r="7" /><path d="m21 21-4.3-4.3" /></svg>
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search"
          aria-label="Search products"
          className="w-40 rounded-full border border-black/15 bg-white py-2 pl-9 pr-3 text-sm outline-none transition focus:w-56 focus:border-gold focus:ring-2 focus:ring-gold/30"
        />
      </div>
    </form>
  );
}
