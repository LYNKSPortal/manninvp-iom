"use client";

import { useState } from "react";
import Image from "next/image";
import type { GalleryImage } from "@/lib/galleryImages";
import { Lightbox } from "./Lightbox";

export function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  return (
    <>
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {images.map((image, index) => (
          <button
            key={image.id}
            type="button"
            onClick={() => setActiveIndex(index)}
            className={`group relative overflow-hidden rounded-[16px] bg-[#f0f9fc] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#37a1b2] ${
              index % 5 === 0 ? "col-span-2 row-span-2 aspect-square" : "aspect-square"
            }`}
            aria-label={`View image ${index + 1} of ${images.length} in full size`}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              loading="lazy"
              sizes="(min-width: 1024px) 25vw, 50vw"
              className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </button>
        ))}
      </div>

      {activeIndex !== null && (
        <Lightbox
          images={images}
          activeIndex={activeIndex}
          onClose={() => setActiveIndex(null)}
          onNavigate={setActiveIndex}
        />
      )}
    </>
  );
}
