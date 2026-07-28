"use client";
import { useState } from "react";
import { WA_NUMBER } from "@/lib/site";

const field =
  "w-full rounded-lg border border-black/15 bg-white px-3.5 py-2.5 text-sm outline-none transition focus:border-gold focus:ring-2 focus:ring-gold/30";

export function EnquiryForm() {
  const [f, setF] = useState({
    name: "",
    business: "",
    city: "",
    phone: "",
    interest: "",
    qty: "",
  });

  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) =>
    setF({ ...f, [k]: e.target.value });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const msg = [
      "Hello Jainco Decor! Wholesale enquiry:",
      "",
      `Name: ${f.name}`,
      `Business: ${f.business || "-"}`,
      `City: ${f.city || "-"}`,
      `Phone / WhatsApp: ${f.phone}`,
      `Product interest: ${f.interest || "-"}`,
      `Approx quantity: ${f.qty || "-"}`,
    ].join("\n");
    window.open(
      `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink/60">Your name *</span>
          <input required value={f.name} onChange={set("name")} className={field} placeholder="Full name" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink/60">Business name</span>
          <input value={f.business} onChange={set("business")} className={field} placeholder="Shop / company" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink/60">City</span>
          <input value={f.city} onChange={set("city")} className={field} placeholder="City" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink/60">Phone / WhatsApp *</span>
          <input required value={f.phone} onChange={set("phone")} className={field} placeholder="+91…" inputMode="tel" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink/60">Product interest</span>
          <input value={f.interest} onChange={set("interest")} className={field} placeholder="e.g. table covers" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-semibold text-ink/60">Approx quantity</span>
          <input value={f.qty} onChange={set("qty")} className={field} placeholder="e.g. 500 pcs" />
        </label>
      </div>
      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3 text-sm font-semibold text-ink transition hover:brightness-95"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.7 15l-1.3 5 5.1-1.3A10 10 0 1 0 12 2Zm5.3 14.1c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.3-.7-2.8-1.1-4.5-4-4.7-4.2-.1-.2-1-1.4-1-2.6s.6-1.8.9-2.1c.2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 2c.1.2.1.4 0 .5l-.4.5c-.2.2-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.2.1.4.1.6-.1l.7-.9c.2-.2.4-.2.6-.1l1.9.9c.2.1.4.2.4.3.1.2.1.7-.1 1.2Z"/></svg>
        Send enquiry on WhatsApp
      </button>
      <p className="text-xs text-ink/40">Opens WhatsApp with your details pre-filled. We reply with rates during business hours.</p>
    </form>
  );
}
