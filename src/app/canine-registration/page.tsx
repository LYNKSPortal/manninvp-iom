import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { CanineRegistrationForm } from "@/components/forms/CanineRegistrationForm";

export const metadata: Metadata = {
  title: "Canine Registration",
  description:
    "Register your dog for canine physiotherapy with Mannin Veterinary Physiotherapy on the Isle of Man.",
  alternates: { canonical: "/canine-registration" },
};

export default function CanineRegistrationPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Canine Registration" }]}
        eyebrow="Canine Physiotherapy"
        title="Canine registration"
        description="Complete the form below to register your dog for a physiotherapy assessment. We'll be in touch, and will contact your veterinary practice for approval where required before arranging treatment."
      />
      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-3xl">
          <CanineRegistrationForm />
        </Container>
      </section>
    </>
  );
}
