import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { PricingSummary } from "@/components/sections/PricingSummary";
import { LegalSection } from "@/components/sections/LegalSection";
import { ReviewFlag } from "@/components/ui/ReviewFlag";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Equine Terms & Pricing",
  description:
    "Pricing and terms and conditions for equine physiotherapy with Mannin Veterinary Physiotherapy on the Isle of Man.",
  alternates: { canonical: "/equine-terms" },
};

export default function EquineTermsPage() {
  const { equinePricing, paymentOptions } = siteConfig;

  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Equine Terms & Pricing" }]}
        eyebrow="Equine Physiotherapy"
        title="Equine Terms & Pricing"
        description="A summary of equine physiotherapy pricing, followed by full terms and conditions."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-3xl">
          <PricingSummary
            rows={[
              equinePricing.initial,
              equinePricing.followUp,
              { label: equinePricing.cancellation.label, price: equinePricing.cancellation.price },
              equinePricing.noShow,
            ]}
          />
          <div className="mt-4">
            <ReviewFlag>{equinePricing.cancellation.note}</ReviewFlag>
          </div>
          <p className="mt-4 text-sm text-[#808080]">{equinePricing.multiHorseNote}</p>
          <p className="mt-2 text-sm text-[#808080]">
            Payment accepted: {paymentOptions.join(", ")}.
          </p>

          <div className="mt-4">
            <Button href="/equine-registration">Start equine registration</Button>
          </div>

          <div className="mt-14">
            <LegalSection title="Client confidentiality">
              <p>
                All information provided about you and your horse is treated
                as confidential and is used solely for the purpose of
                providing physiotherapy treatment, including any necessary
                liaison with your veterinary practice.
              </p>
            </LegalSection>

            <LegalSection title="Veterinary consent">
              <p>
                In line with the Veterinary Surgeons Act, physiotherapy
                treatment can only be provided with the prior consent of
                your veterinary surgeon, who confirms your horse is suitable
                to receive treatment.
              </p>
            </LegalSection>

            <LegalSection title="Liability">
              <p>
                While physiotherapy aims to support performance, recovery
                and comfort, no specific outcome can be guaranteed.
                Treatment is provided with reasonable skill and care in line
                with professional standards.
              </p>
            </LegalSection>

            <LegalSection title="Manx law">
              <p>These terms are governed by the law of the Isle of Man.</p>
            </LegalSection>

            <LegalSection title="Insurance">
              <p>
                Mannin Veterinary Physiotherapy holds appropriate
                professional insurance. Please let us know if your horse is
                insured so that invoices can be provided for any claim.
              </p>
            </LegalSection>

            <LegalSection title="Health">
              <p>
                Please let us know before your appointment of any changes to
                your horse&apos;s health, or signs of infectious illness, so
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
                Discounted pricing may be available when two or more horses
                are booked for the same date. Fees may be reviewed from
                time to time.
              </p>
            </LegalSection>

            <LegalSection title="Payments">
              <p>Payment is accepted by {paymentOptions.join(", ").toLowerCase()}.</p>
            </LegalSection>

            <LegalSection title="Cancellation policy">
              <ReviewFlag>{equinePricing.cancellation.note}</ReviewFlag>
            </LegalSection>

            <LegalSection title="Treatment safety">
              <p>
                Treatment is delivered by a qualified Veterinary
                Physiotherapist, at the horse&apos;s own yard or stable.
                Please ensure a suitable, safe area is available for
                assessment and treatment.
              </p>
            </LegalSection>
          </div>
        </Container>
      </section>
    </>
  );
}
