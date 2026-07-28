import { enquire } from "@/lib/site";

// Mobile-only sticky enquiry bar.
export function StickyEnquire({
  label = "Wholesale enquiry",
  sub = "Get today's rate card",
  product,
}: {
  label?: string;
  sub?: string;
  product?: string;
}) {
  return (
    <>
      <a
        href={enquire(product)}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed inset-x-0 bottom-0 z-50 flex items-center justify-between gap-3 border-t border-black/10 bg-ivory px-4 py-3 md:hidden"
      >
        <span className="leading-tight">
          <span className="block text-[11px] text-ink/50">{label}</span>
          <span className="block text-sm font-semibold">{sub}</span>
        </span>
        <span className="shrink-0 rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-ink">
          Enquire
        </span>
      </a>
      <div className="h-16 md:hidden" />
    </>
  );
}
