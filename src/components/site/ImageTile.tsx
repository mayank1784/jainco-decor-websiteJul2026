import Image from "next/image";
import { urlFor } from "@/sanity/image";
import type { SanityImage } from "@/lib/site";
import { Diamond } from "./Diamond";

// Square product/category image with an on-brand placeholder fallback.
export function ImageTile({
  image,
  label,
  sizes = "(max-width: 768px) 50vw, 25vw",
  priority = false,
}: {
  image?: SanityImage;
  label?: string;
  sizes?: string;
  priority?: boolean;
}) {
  if (image?.asset?._ref) {
    return (
      <div className="relative aspect-square w-full overflow-hidden bg-[#efe9db]">
        <Image
          src={urlFor(image as never).width(700).height(700).fit("crop").auto("format").url()}
          alt={image?.alt || label || ""}
          fill
          sizes={sizes}
          className="object-cover"
          priority={priority}
        />
      </div>
    );
  }
  return (
    <div className="relative aspect-square w-full overflow-hidden bg-[#efe9db]">
      <Diamond className="absolute -right-6 -bottom-6 w-28 text-gold/25" />
      {label ? (
        <span className="absolute left-3 bottom-3 right-3 font-serif italic text-ink/60 text-sm leading-tight">
          {label}
        </span>
      ) : null}
    </div>
  );
}
