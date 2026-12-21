import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { VeterinaryReferralForm } from "@/components/forms/VeterinaryReferralForm";
import { Stethoscope } from "lucide-react";

export const metadata: Metadata = {
  title: "Veterinary Referral",
  description:
    "For veterinary professionals: submit a physiotherapy referral for a patient on the Isle of Man.",
  alternates: { canonical: "/veterinary-referral" },
};

export default function VeterinaryReferralPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Veterinary Referral" }]}
        eyebrow="For veterinary professionals"
        title="Veterinary Referral for Physiotherapy"
        description="Veterinary professionals can submit referral information for patients requiring a physiotherapy assessment or treatment. Please complete as much clinical detail as possible."
      >
        <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-sm font-semibold text-[#37a1b2]">
          <Stethoscope size={18} aria-hidden="true" />
          This page is intended for veterinary professionals only
        </div>
      </PageHero>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-3xl">
          <VeterinaryReferralForm />
        </Container>
      </section>
    </>
  );
}
