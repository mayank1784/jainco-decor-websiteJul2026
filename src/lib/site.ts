// Brand + enquiry helpers shared across the site.

export const WA_NUMBER = "919891521784";
export const WA_URL = `https://wa.me/${WA_NUMBER}`;

export const enquire = (product?: string) =>
  `${WA_URL}?text=${encodeURIComponent(
    product
      ? `Hello Jainco Decor! I'd like wholesale rates for: ${product}`
      : "Hello Jainco Decor! I'd like to make a wholesale enquiry."
  )}`;

export const priceRange = (lo?: number | null, hi?: number | null) => {
  if (lo == null && hi == null) return "";
  if (hi == null || hi === lo) return `₹${lo}`;
  return `₹${lo} – ₹${hi}`;
};

// Minimal shapes returned by the GROQ queries.
export type SanityImage = {
  asset?: { _ref: string };
  alt?: string;
} | null;

export type CategoryCard = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  image?: SanityImage;
  count?: number;
};

// Flatten Portable Text blocks to a plain string (for meta descriptions / JSON-LD).
export function blocksToText(blocks?: unknown[]): string {
  if (!Array.isArray(blocks)) return "";
  return blocks
    .map((b) => {
      const block = b as { _type?: string; children?: { text?: string }[] };
      if (block?._type !== "block") return "";
      return (block.children || []).map((c) => c.text || "").join("");
    })
    .filter(Boolean)
    .join(" ")
    .trim();
}

export type ProductCard = {
  _id: string;
  title: string;
  slug: string;
  mainImage?: SanityImage;
  lowerPrice?: number;
  upperPrice?: number;
  origin?: string;
  sizes?: string[];
};
