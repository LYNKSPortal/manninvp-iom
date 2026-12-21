import type { Metadata } from "next";
import { Hero } from "@/components/sections/Hero";
import { TrustSection } from "@/components/sections/TrustSection";
import { ServiceSplit } from "@/components/sections/ServiceSplit";
import { ConditionsSection } from "@/components/sections/ConditionsSection";
import { PractitionerSection } from "@/components/sections/PractitionerSection";
import { BookingStepsSection } from "@/components/sections/BookingStepsSection";
import { GalleryPreview } from "@/components/sections/GalleryPreview";
import { ContactCTASection } from "@/components/sections/ContactCTASection";

export const metadata: Metadata = {
  title: "Veterinary Physiotherapy Isle of Man",
  description:
    "Mannin Veterinary Physiotherapy provides professional canine and equine physiotherapy across the Isle of Man, with home visits for small animals and yard visits for horses.",
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <TrustSection />
      <ServiceSplit />
      <ConditionsSection />
      <PractitionerSection />
      <BookingStepsSection />
      <GalleryPreview />
      <ContactCTASection />
    </>
  );
}
