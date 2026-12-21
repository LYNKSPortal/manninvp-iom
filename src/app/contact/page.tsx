import type { Metadata } from "next";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { ContactMethods } from "@/components/ui/ContactMethods";
import { OpeningHours } from "@/components/ui/OpeningHours";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";
import { Dog, House, Tent } from "lucide-react";
import { HorseIcon } from "@/components/icons/HorseIcon";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Contact Mannin Veterinary Physiotherapy on the Isle of Man by phone, email or Facebook. Home visits for small animals, yard visits for horses.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Contact" }]}
        eyebrow="Get in touch"
        title="Contact Mannin Veterinary Physiotherapy"
        description="Have a question, or want to talk through your animal's needs before booking? Get in touch — we're happy to help."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <ContactMethods />

          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            <div className="flex items-start gap-4 rounded-[16px] border border-[#e7f0f2] bg-white p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#f0f9fc] text-[#37a1b2]">
                <House size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-base font-semibold text-[#55565d]">
                  <Dog size={16} aria-hidden="true" /> Small animals
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#808080]">
                  Home visits are available for dogs and other small animals
                  across the Isle of Man.
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4 rounded-[16px] border border-[#e7f0f2] bg-white p-6">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] bg-[#f0f9fc] text-[#37a1b2]">
                <Tent size={20} aria-hidden="true" />
              </div>
              <div>
                <h3 className="flex items-center gap-2 text-base font-semibold text-[#55565d]">
                  <HorseIcon size={16} aria-hidden="true" /> Large animals
                </h3>
                <p className="mt-1 text-[15px] leading-relaxed text-[#808080]">
                  Large animals, predominantly horses, are treated at their
                  own stable or farm.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-14 grid gap-10 lg:grid-cols-[1fr_1fr]">
            <div>
              <h2 className="text-xl font-bold text-[#55565d] sm:text-2xl">
                Opening hours
              </h2>
              <div className="mt-5">
                <OpeningHours />
              </div>
            </div>

            <div>
              <h2 className="text-xl font-bold text-[#55565d] sm:text-2xl">
                Ready to book?
              </h2>
              <p className="mt-3 text-[15px] leading-relaxed text-[#808080]">
                Complete the relevant registration form and we&apos;ll be in
                touch to arrange your appointment, liaising with your
                veterinary surgeon where required.
              </p>
              <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                <Button href="/canine-registration" fullWidthOnMobile>
                  <Dog size={18} aria-hidden="true" /> Book for my dog
                </Button>
                <Button href="/equine-registration" variant="secondary" fullWidthOnMobile>
                  <HorseIcon size={18} aria-hidden="true" /> Book for my horse
                </Button>
              </div>
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-6 inline-block text-[15px] font-semibold text-[#37a1b2] underline"
              >
                Follow us on Facebook
              </a>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
