"use client";

import { useState } from "react";
import Image from "next/image";

export default function ProductGallery({
  images,
  name,
}: {
  images: string[];
  name: string;
}) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col gap-4">
      <div className="relative aspect-square overflow-hidden rounded-3xl bg-surface">
        <Image
          key={images[active]}
          src={images[active]}
          alt={name}
          fill
          priority
          className="animate-fade-in-up object-contain p-6"
          sizes="(min-width: 1024px) 45vw, 90vw"
        />
      </div>
      {images.length > 1 && (
        <div className="flex gap-3">
          {images.map((img, i) => (
            <button
              key={img}
              type="button"
              aria-label={`Show image ${i + 1}`}
              onClick={() => setActive(i)}
              className={`relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-surface transition-all duration-200 sm:h-20 sm:w-20 ${
                active === i ? "ring-2 ring-foreground ring-offset-2" : "opacity-70 hover:opacity-100"
              }`}
            >
              <Image src={img} alt={`${name} thumbnail ${i + 1}`} fill className="object-contain p-2" sizes="80px" />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
