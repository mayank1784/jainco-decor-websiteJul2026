import type { Metadata } from "next";
import { WA_URL } from "@/lib/site";
import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { EnquiryForm } from "@/components/site/EnquiryForm";

export const metadata: Metadata = {
  title: "Contact — wholesale enquiries",
  description:
    "Contact Jainco Decor (Jain Enterprises), Beadon Pura, Karol Bagh, New Delhi. Phone, WhatsApp, email and a wholesale enquiry form for retailers, resellers and distributors.",
};

const MAP_SRC =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3501.2900878296614!2d77.18707987483667!3d28.651031583241572!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d029c6c99bbd5%3A0xc2af68f4609465a8!2sJain%20Enterprises%2C%20Karol%20Bagh%2C%20Delhi%2C%20India!5e0!3m2!1sen!2sin!4v1727523589591!5m2!1sen!2sin";

export default function ContactPage() {
  return (
    <div className="bg-ivory text-ink">
      <Header />

      {/* Heading */}
      <section className="border-b border-black/5">
        <div className="mx-auto max-w-6xl px-4 pt-8 pb-8 md:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-gold">Get in touch</p>
          <h1 className="mt-1 font-heading text-3xl font-extrabold md:text-5xl">Contact us</h1>
          <p className="mt-3 max-w-xl text-sm text-ink/60">
            Wholesale enquiries welcome — retailers, resellers, distributors and online sellers. WhatsApp is fastest; the form below opens it with your details filled in.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2 md:px-8">
        {/* Details */}
        <div>
          <h2 className="font-heading text-xl font-extrabold">Reach us directly</h2>
          <dl className="mt-5 space-y-4 text-sm">
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/40">Address</dt>
              <dd className="mt-1 leading-relaxed text-ink/80">Jain Enterprises<br />2949-B/41 Beadon Pura, Karol Bagh,<br />New Delhi 110005, India</dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/40">Phone</dt>
              <dd className="mt-1 text-ink/80">
                <a href="tel:+919891521784" className="hover:text-gold">+91-98915-21784</a>
                <span className="mx-2 text-ink/30">·</span>
                <a href="tel:+919818138951" className="hover:text-gold">+91-98181-38951</a>
              </dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/40">WhatsApp</dt>
              <dd className="mt-1"><a href={WA_URL} target="_blank" rel="noopener noreferrer" className="font-semibold text-gold">Chat on WhatsApp →</a></dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/40">Email</dt>
              <dd className="mt-1"><a href="mailto:jaincodecor@gmail.com" className="text-ink/80 hover:text-gold">jaincodecor@gmail.com</a></dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/40">Business hours</dt>
              <dd className="mt-1 text-ink/80">Tuesday – Sunday · 10:00 AM – 7:00 PM IST <span className="text-ink/40">(closed Monday)</span></dd>
            </div>
            <div>
              <dt className="text-xs font-semibold uppercase tracking-wider text-ink/40">GSTIN</dt>
              <dd className="mt-1 text-ink/80">07AZYPK0127D1ZE</dd>
            </div>
          </dl>

          <div className="mt-6 overflow-hidden rounded-2xl border border-black/5">
            <iframe
              src={MAP_SRC}
              className="h-56 w-full"
              style={{ border: 0 }}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="Jain Enterprises, Karol Bagh, New Delhi"
              allowFullScreen
            />
          </div>
        </div>

        {/* Form */}
        <div>
          <div className="rounded-2xl border border-black/5 bg-white p-6 md:p-8">
            <h2 className="font-heading text-xl font-extrabold">Wholesale enquiry</h2>
            <p className="mt-1 text-sm text-ink/60">Tell us what you need and we&apos;ll send rates.</p>
            <div className="mt-6">
              <EnquiryForm />
            </div>
          </div>
          <p className="mt-4 text-center text-xs text-ink/50 md:text-left">
            Buying for your home? <a href="https://jaincodecor.in" className="font-semibold text-gold">Shop retail on jaincodecor.in →</a>
          </p>
        </div>
      </section>

      <Footer />
      <div className="h-16 md:hidden" />
    </div>
  );
}
