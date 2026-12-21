import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { PillList } from "@/components/sections/PillList";
import { TreatmentCard } from "@/components/ui/TreatmentCard";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { Button } from "@/components/ui/Button";
import {
  Hand,
  Zap,
  Activity,
  Clock,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Canine Physiotherapy Isle of Man",
  description:
    "Dog physiotherapy on the Isle of Man — supporting family pets, agility dogs, show dogs and working dogs with tailored canine physiotherapy assessments and treatment.",
  alternates: { canonical: "/canine-physiotherapy" },
};

const signs = [
  "Reluctance to play or exercise",
  "Lameness",
  "Difficulty jumping onto furniture",
  "Morning stiffness",
  "Stiffness after rest",
  "Behaviour changes",
  "Becoming withdrawn",
  "Becoming unusually reactive",
  "Reluctance to be touched or stroked",
];

const assessmentSteps = [
  "Detailed history",
  "Standing and movement observation",
  "Physical examination",
  "Muscle and soft-tissue palpation",
  "Joint range-of-motion assessment",
  "Appropriate treatment",
  "Home exercise / rehabilitation plan",
  "Follow-up recommendations",
];

export default function CaninePhysiotherapyPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Canine Physiotherapy" }]}
        eyebrow="Dog Physiotherapy · Isle of Man"
        title="Canine Physiotherapy"
        description="Canine physiotherapy can benefit family pets, agility dogs, show dogs and working dogs. Physiotherapy techniques may help reduce pain, improve movement, restore muscle control and support better function and performance."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/canine-registration" size="lg" fullWidthOnMobile>
            Book a Canine Physiotherapy Assessment
          </Button>
          <Button href="/canine-terms" variant="secondary" size="lg" fullWidthOnMobile>
            Canine Terms &amp; Pricing
          </Button>
        </div>
      </PageHero>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Look out for"
            title="Signs your dog may need support"
            description="Every dog is different, but these changes can be an early indication that physiotherapy may help."
          />
          <div className="mt-8">
            <PillList items={signs} />
          </div>
        </Container>
      </section>

      <section className="bg-[#f0f9fc] py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="How we can help"
            title="Conditions we commonly support"
          />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <TreatmentCard
              icon={Activity}
              title="Post-operative rehabilitation"
              items={["Stifle surgery", "Hip replacement", "Femoral head excision", "Fracture repair"]}
            />
            <TreatmentCard
              icon={Zap}
              title="Joint conditions"
              items={["Hip dysplasia", "Elbow dysplasia", "Arthritis"]}
            />
            <TreatmentCard icon={Hand} title="Spinal rehabilitation" description="Supporting recovery and mobility following spinal issues." />
            <TreatmentCard
              icon={Activity}
              title="Soft tissue injuries"
              items={["Tendon", "Ligament", "Muscle"]}
            />
            <TreatmentCard
              icon={Zap}
              title="Neurological conditions"
              items={["Spinal / disc injuries", "Nerve injuries", "FCE myelopathy", "CDRM", "Neuropathy"]}
            />
            <TreatmentCard icon={Clock} title="Sports & performance injuries" description="Supporting agility, working and sporting dogs." />
          </div>
          <div className="mt-5">
            <TreatmentCard
              icon={Hand}
              title="Maintenance & mobility support for elderly dogs"
              description="Ongoing support to help maintain comfort, strength and mobility in later life."
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading eyebrow="Our approach" title="Treatment techniques" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <TreatmentCard
              icon={Hand}
              title="Manual therapies"
              items={["Massage", "Trigger point release", "Myofascial release", "Range-of-motion exercises", "Stretching", "Joint mobilisation"]}
            />
            <TreatmentCard
              icon={Zap}
              title="Electrotherapy"
              description="Modalities may be used to support healing, reduce swelling and provide pain relief."
              items={["Therapeutic ultrasound", "Laser therapy", "TENS", "Muscle stimulation", "PEME (pulsed electromagnetic energy)", "Neuromuscular stimulation"]}
            />
          </div>
          <div className="mt-8 rounded-[20px] border border-[#e7f0f2] bg-[#f7fbfc] p-6 sm:p-8">
            <h3 className="text-lg font-semibold text-[#55565d]">Rehabilitation</h3>
            <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-[#808080]">
              Tailored exercise programmes focus on mobility, stability,
              strength, proprioception and recovery — aiming to reduce the
              risk of future injury.
            </p>
          </div>
        </Container>
      </section>

      <section className="bg-[#f0f9fc] py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="What to expect"
              title="What happens during an assessment?"
              description="Veterinary approval is obtained before treatment begins. An initial assessment and treatment typically takes 1–2 hours."
            />
            <div className="mt-8">
              <NumberedSteps steps={assessmentSteps} />
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] lg:mt-12">
            <Image
              src="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/02/gi-029.jpg"
              alt="A dog being assessed during a canine physiotherapy session"
              fill
              sizes="(min-width: 1024px) 45vw, 90vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container className="text-center">
          <h2 className="mx-auto max-w-xl text-2xl font-bold text-[#55565d] sm:text-3xl">
            Book a Canine Physiotherapy Assessment
          </h2>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/canine-registration" size="lg" fullWidthOnMobile>
              Start canine registration
            </Button>
            <Button href="/canine-terms" variant="secondary" size="lg" fullWidthOnMobile>
              Canine Terms &amp; Pricing
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
