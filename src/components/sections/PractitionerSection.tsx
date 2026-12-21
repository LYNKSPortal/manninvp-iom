import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { StatCard } from "@/components/ui/StatCard";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/siteConfig";

export function PractitionerSection() {
  const { practitioner } = siteConfig;

  return (
    <section className="bg-[#f0f9fc] py-16 sm:py-20 lg:py-24">
      <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-center lg:gap-16">
        <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[24px] lg:max-w-none">
          <Image
            src="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/02/gi-031.jpg"
            alt={`${practitioner.name}, Veterinary Physiotherapist`}
            fill
            sizes="(min-width: 1024px) 45vw, 90vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#37a1b2]">
            Meet your practitioner
          </p>
          <h2 className="text-[clamp(1.6rem,1.1rem+2vw,2.5rem)] font-bold leading-tight text-[#55565d]">
            {practitioner.name}
          </h2>
          <p className="mt-1 text-sm font-medium text-[#808080]">
            {practitioner.qualifications}
          </p>

          <div className="mt-5 flex flex-col gap-3 text-[15px] leading-relaxed text-[#808080]">
            {practitioner.bio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <StatCard value={`${practitioner.yearsExperience}+ years`} label="Veterinary-sector experience" />
            <StatCard value="Canine & Equine" label="Physiotherapy across the Isle of Man" />
          </div>

          <div className="mt-8">
            <Button href="/about" variant="secondary">
              More about Gemma
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
