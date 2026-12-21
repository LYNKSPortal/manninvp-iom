import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { PageHero } from "@/components/sections/PageHero";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

export const metadata: Metadata = {
  title: "About",
  description:
    "Meet the practitioner behind Mannin Veterinary Physiotherapy — a qualified Veterinary Physiotherapist providing canine and equine physiotherapy across the Isle of Man.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { practitioner } = siteConfig;

  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "About" }]}
        eyebrow="About Mannin Veterinary Physiotherapy"
        title="Professional veterinary physiotherapy across the Isle of Man"
        description="Mannin Veterinary Physiotherapy is run by a qualified Veterinary Physiotherapist, providing tailored canine and equine physiotherapy across the Island."
      />

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start lg:gap-16">
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[24px] lg:sticky lg:top-28 lg:max-w-none">
            <Image
              src="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/02/gi-031.jpg"
              alt={`${practitioner.name}, Veterinary Physiotherapist`}
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>

          <div>
            <h2 className="text-2xl font-bold text-[#55565d] sm:text-3xl">
              {practitioner.name}
            </h2>
            <p className="mt-1 text-sm font-medium text-[#808080]">
              {practitioner.qualifications}
            </p>

            <div className="prose-copy mt-5 flex flex-col gap-4 text-[15px] leading-relaxed text-[#808080] sm:text-base">
              {practitioner.bio.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>

            <h3 className="mt-8 text-lg font-semibold text-[#55565d]">
              Experience across the veterinary sector
            </h3>
            <ul className="mt-4 grid gap-2.5 sm:grid-cols-2">
              {practitioner.experienceHighlights.map((item) => (
                <li
                  key={item}
                  className="rounded-[10px] border border-[#e7f0f2] bg-[#f7fbfc] px-4 py-3 text-[15px] font-medium text-[#55565d]"
                >
                  {item}
                </li>
              ))}
            </ul>

            <h3 className="mt-8 text-lg font-semibold text-[#55565d]">
              Registrations &amp; memberships
            </h3>
            <ul className="mt-4 flex flex-col gap-2">
              {[...practitioner.registrations, ...practitioner.memberships].map((item) => (
                <li key={item} className="text-[15px] text-[#808080]">
                  • {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <StatCard value={`${practitioner.yearsExperience}+ years`} label="Veterinary-sector experience" />
              <StatCard value="Canine & Equine" label="Physiotherapy provided" />
              <StatCard value="Isle of Man" label="Home & yard visits" />
              <StatCard value="Registered" label="& insured practitioner" />
            </div>

            <div className="mt-9 flex flex-col gap-3 sm:flex-row">
              <Button href="/canine-physiotherapy" variant="secondary" fullWidthOnMobile>
                Canine Physiotherapy
              </Button>
              <Button href="/equine-physiotherapy" variant="secondary" fullWidthOnMobile>
                Equine Physiotherapy
              </Button>
              <Button href="/contact" fullWidthOnMobile>
                Contact Gemma
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
