"use client";
import { useState } from "react";
import Image from "next/image";

export function ProductGallery({
  images,
}: {
  images: { url: string; alt: string }[];
}) {
  const [active, setActive] = useState(0);

  if (!images.length) {
    return (
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#efe9db]">
        <svg viewBox="0 0 100 100" className="absolute -right-8 -bottom-8 w-40 text-gold/25" aria-hidden="true">
          <rect x="22" y="22" width="56" height="56" transform="rotate(45 50 50)" fill="none" stroke="currentColor" strokeWidth="3" />
        </svg>
      </div>
    );
  }

  return (
    <div>
      <div className="relative aspect-square w-full overflow-hidden rounded-2xl bg-[#efe9db]">
        <Image src={images[active].url} alt={images[active].alt} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover" priority />
      </div>
      {images.length > 1 ? (
        <div className="mt-3 grid grid-cols-4 gap-3">
          {images.map((im, idx) => (
            <button
              key={idx}
              onClick={() => setActive(idx)}
              aria-label={`View image ${idx + 1}`}
              className={`relative aspect-square overflow-hidden rounded-xl bg-[#efe9db] ${idx === active ? "ring-2 ring-gold" : ""}`}
            >
              <Image src={im.url} alt={im.alt} fill sizes="80px" className="object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
