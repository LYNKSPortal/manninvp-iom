import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { GalleryGrid } from "@/components/gallery/GalleryGrid";
import { galleryImages } from "@/lib/galleryImages";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "A gallery of canine and equine physiotherapy treatment sessions across the Isle of Man.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Gallery" }]}
        eyebrow="Gallery"
        title="Treatment sessions across the Isle of Man"
        description="A selection of photographs from home visits with dogs and yard-side sessions with horses."
      />
      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <GalleryGrid images={galleryImages} />
        </Container>
      </section>
    </>
  );
}
