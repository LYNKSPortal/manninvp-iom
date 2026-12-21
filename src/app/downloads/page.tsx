import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { DownloadCard } from "@/components/ui/DownloadCard";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "Downloads & Forms",
  description:
    "Download terms and conditions, or complete online registration and referral forms for Mannin Veterinary Physiotherapy.",
  alternates: { canonical: "/downloads" },
};

export default function DownloadsPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Downloads" }]}
        eyebrow="Downloads & Forms"
        title="Documents, terms and referral forms"
        description="Download our terms and conditions below, or use the online registration and referral forms for a quicker way to get started."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <DownloadCard
              title="Canine Terms & Conditions"
              description="Pricing, cancellation policy and terms for canine physiotherapy treatment."
              href="/downloads/canine-terms-and-conditions.pdf"
            />
            <DownloadCard
              title="Equine Terms & Conditions"
              description="Pricing, cancellation policy and terms for equine physiotherapy treatment."
              href="/downloads/equine-terms-and-conditions.pdf"
            />
            <DownloadCard
              title="Veterinary Referral Form"
              description="A printable reference version of the veterinary referral form."
              href="/downloads/veterinary-referral-form.pdf"
            />
          </div>

          <div className="mt-12 rounded-[20px] border border-[#e7f0f2] bg-[#f0f9fc] p-6 sm:p-8">
            <h2 className="text-lg font-semibold text-[#55565d]">
              Prefer to register online?
            </h2>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#808080]">
              Online registration and referral forms are available and are
              the quickest way to get started — no printing required.
            </p>
            <div className="mt-5 flex flex-col gap-3 sm:flex-row">
              <Button href="/canine-registration" fullWidthOnMobile>
                Canine registration
              </Button>
              <Button href="/equine-registration" variant="secondary" fullWidthOnMobile>
                Equine registration
              </Button>
              <Button href="/veterinary-referral" variant="secondary" fullWidthOnMobile>
                Veterinary referral
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
