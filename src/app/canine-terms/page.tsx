import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { PricingSummary } from "@/components/sections/PricingSummary";
import { LegalSection } from "@/components/sections/LegalSection";
import { ReviewFlag } from "@/components/ui/ReviewFlag";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Canine Terms & Pricing",
  description:
    "Pricing and terms and conditions for canine physiotherapy with Mannin Veterinary Physiotherapy on the Isle of Man.",
  alternates: { canonical: "/canine-terms" },
};

export default function CanineTermsPage() {
  const { caninePricing, paymentOptions } = siteConfig;

  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Canine Terms & Pricing" }]}
        eyebrow="Canine Physiotherapy"
        title="Canine Terms & Pricing"
        description="A summary of canine physiotherapy pricing, followed by full terms and conditions."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-3xl">
          <PricingSummary
            rows={[
              caninePricing.initial,
              caninePricing.followUp,
              { label: caninePricing.cancellation.label, note: undefined },
              caninePricing.noShow,
            ]}
          />
          <div className="mt-4">
            <ReviewFlag>{caninePricing.cancellation.note}</ReviewFlag>
          </div>
          <p className="mt-4 text-sm text-[#808080]">
            Payment accepted: {paymentOptions.join(", ")}.
          </p>

          <div className="mt-4">
            <Button href="/canine-registration">Start canine registration</Button>
          </div>

          <div className="mt-14">
            <LegalSection title="Client confidentiality">
              <p>
                All information provided about you and your dog is treated
                as confidential and is used solely for the purpose of
                providing physiotherapy treatment, including any necessary
                liaison with your veterinary practice.
              </p>
            </LegalSection>

            <LegalSection title="Veterinary consent">
              <p>
                In line with the Veterinary Surgeons Act, physiotherapy
                treatment can only be provided with the prior consent of
                your veterinary surgeon, who confirms your dog is suitable
                to receive treatment.
              </p>
            </LegalSection>

            <LegalSection title="Liability">
              <p>
                While physiotherapy aims to support your dog&apos;s recovery,
                mobility and comfort, no specific outcome can be guaranteed.
                Treatment is provided with reasonable skill and care in line
                with professional standards.
              </p>
            </LegalSection>

            <LegalSection title="Manx law">
              <p>
                These terms are governed by the law of the Isle of Man.
              </p>
            </LegalSection>

            <LegalSection title="Insurance">
              <p>
                Mannin Veterinary Physiotherapy holds appropriate
                professional insurance. If your dog is insured, please let
                us know your insurance company so that invoices can be
                provided for any claim.
              </p>
            </LegalSection>

            <LegalSection title="Health">
              <p>
                Please let us know before your appointment if your dog is
                unwell, showing signs of infection, or in season, so that
                the appointment can be discussed or rearranged as
                appropriate.
              </p>
              <ReviewFlag>
                TODO — content review required: confirm whether references to
                a 24-hour notice period for illness / infection situations
                should remain in the published terms.
              </ReviewFlag>
            </LegalSection>

            <LegalSection title="Fees">
              <p>
                Current fees are set out in the pricing summary above.
                Fees may be reviewed from time to time.
              </p>
            </LegalSection>

            <LegalSection title="Payments">
              <p>Payment is accepted by {paymentOptions.join(", ").toLowerCase()}.</p>
            </LegalSection>

            <LegalSection title="Cancellation policy">
              <ReviewFlag>{caninePricing.cancellation.note}</ReviewFlag>
            </LegalSection>

            <LegalSection title="Treatment safety">
              <p>
                Treatment is delivered by a qualified Veterinary
                Physiotherapist. Please inform us of any changes in your
                dog&apos;s condition, medication or veterinary advice between
                appointments.
              </p>
            </LegalSection>
          </div>
        </Container>
      </section>
    </>
  );
}
