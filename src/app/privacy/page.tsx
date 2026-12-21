import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { LegalSection } from "@/components/sections/LegalSection";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "How Mannin Veterinary Physiotherapy collects, uses and protects personal information.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Privacy" }]}
        eyebrow="Privacy"
        title="Privacy policy"
        description="How we collect, use and protect the personal information you share with us."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="max-w-3xl">
          <LegalSection title="What information we collect">
            <p>
              When you use our registration, referral or contact forms, we
              collect information such as your name, address, contact
              details, and details about your animal, its medical history
              and veterinary practice, so that we can safely arrange and
              provide physiotherapy treatment.
            </p>
          </LegalSection>

          <LegalSection title="How we use your information">
            <p>
              Information you provide is used only to assess suitability for
              treatment, liaise with your veterinary practice where
              required, arrange appointments, and maintain accurate clinical
              records.
            </p>
          </LegalSection>

          <LegalSection title="Confidentiality">
            <p>
              Your information is treated as confidential and is not shared
              with third parties other than your named veterinary practice,
              or where we are required to do so by law.
            </p>
          </LegalSection>

          <LegalSection title="Data storage & security">
            <p>
              Form submissions are transmitted securely and are not exposed
              in page URLs. We do not store form contents in your browser&apos;s
              local storage. Access to submitted information is limited to
              those directly involved in providing your animal&apos;s care.
            </p>
          </LegalSection>

          <LegalSection title="Media / photography consent">
            <p>
              Where you have given consent, photographs or videos taken
              during treatment may be used on our website or social media.
              You may withdraw this consent at any time by contacting us.
            </p>
          </LegalSection>

          <LegalSection title="Your rights">
            <p>
              You can ask us what personal information we hold about you or
              your animal, request a correction, or ask us to delete it,
              subject to our professional record-keeping obligations. To do
              so, contact us at{" "}
              <a href={siteConfig.emailHref} className="font-semibold text-[#37a1b2] underline">
                {siteConfig.email}
              </a>
              .
            </p>
          </LegalSection>

          <LegalSection title="Contact">
            <p>
              If you have any questions about this privacy policy, please
              contact us at {siteConfig.email} or {siteConfig.phone}.
            </p>
          </LegalSection>
        </Container>
      </section>
    </>
  );
}
