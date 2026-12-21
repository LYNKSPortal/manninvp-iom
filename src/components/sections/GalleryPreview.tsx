import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { galleryImages } from "@/lib/galleryImages";

export function GalleryPreview() {
  const preview = galleryImages.slice(0, 6);

  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeading
            eyebrow="Gallery"
            title="A glimpse into treatment sessions"
            description="From home visits with family dogs to yard-side sessions with horses across the Island."
          />
          <Button href="/gallery" variant="secondary" className="shrink-0">
            View full gallery
          </Button>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-6">
          {preview.map((image) => (
            <Link
              key={image.id}
              href="/gallery"
              className="relative block aspect-square overflow-hidden rounded-[16px] bg-[#f0f9fc]"
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                loading="lazy"
                sizes="(min-width: 1024px) 16vw, 33vw"
                className="object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
