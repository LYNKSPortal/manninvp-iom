import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { EquineRegistrationForm } from "@/components/forms/EquineRegistrationForm";

export const metadata: Metadata = {
  title: "Equine Registration",
  description:
    "Register your horse for equine physiotherapy with Mannin Veterinary Physiotherapy on the Isle of Man.",
  alternates: { canonical: "/equine-registration" },
};

export default function EquineRegistrationPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Equine Registration" }]}
        eyebrow="Equine Physiotherapy"
        title="Equine registration"
        description="Complete the form below to register your horse for a physiotherapy assessment. We'll be in touch, and will contact your veterinary practice for approval where required before arranging treatment at the yard or stable."
      />
      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-3xl">
          <EquineRegistrationForm />
        </Container>
      </section>
    </>
  );
}
