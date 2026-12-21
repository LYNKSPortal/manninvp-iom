import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { PageHero } from "@/components/sections/PageHero";
import { PillList } from "@/components/sections/PillList";
import { TreatmentCard } from "@/components/ui/TreatmentCard";
import { NumberedSteps } from "@/components/sections/NumberedSteps";
import { Button } from "@/components/ui/Button";
import { Hand, Zap, Activity } from "lucide-react";

export const metadata: Metadata = {
  title: "Equine Physiotherapy Isle of Man",
  description:
    "Horse physiotherapy on the Isle of Man — supporting leisure horses, competition horses and elite athletes with tailored equine physiotherapy assessments and treatment at the yard or stable.",
  alternates: { canonical: "/equine-physiotherapy" },
};

const signs = [
  "Change in performance",
  "Change in behaviour",
  "Schooling resistance",
  "Jumping difficulties",
  "Stiffness",
  "Incorrect canter lead",
  "Hollowing",
  "Lack of engagement",
  "Lack of straightness",
  "Head tilting",
  "Cold-backed behaviour",
  "Bucking",
  "Rearing",
  "Napping",
  "Lameness",
  "Uneven shoe wear",
];

const assessmentSteps = [
  "Detailed history",
  "Standing assessment",
  "Straight-line movement",
  "Lunging",
  "Tight turning",
  "Rein-back",
  "Ridden assessment where appropriate",
  "Physical examination",
  "Muscle / soft tissue palpation",
  "Joint range-of-motion assessment",
  "Treatment plan",
  "Appropriate treatment",
  "Post-treatment exercise programme",
  "Follow-up recommendations",
];

export default function EquinePhysiotherapyPage() {
  return (
    <>
      <PageHero
        breadcrumbItems={[{ label: "Equine Physiotherapy" }]}
        eyebrow="Horse Physiotherapy · Isle of Man"
        title="Equine Physiotherapy"
        description="Equine physiotherapy can support horses with specific conditions while also helping maintain performance and reduce the risk of future problems. Suitable for horses and ponies at all levels — leisure, hacking, schooling, competition and elite athletes."
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button href="/equine-registration" size="lg" fullWidthOnMobile>
            Book an Equine Physiotherapy Assessment
          </Button>
          <Button href="/equine-terms" variant="secondary" size="lg" fullWidthOnMobile>
            Equine Terms &amp; Pricing
          </Button>
        </div>
      </PageHero>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading
            eyebrow="Look out for"
            title="Signs your horse may benefit from physiotherapy"
          />
          <div className="mt-8">
            <PillList items={signs} />
          </div>
        </Container>
      </section>

      <section className="bg-[#f0f9fc] py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading eyebrow="How we can help" title="Conditions we commonly support" />
          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            <TreatmentCard icon={Activity} title="Back problems" />
            <TreatmentCard icon={Activity} title="Neck problems" />
            <TreatmentCard icon={Activity} title="Pelvic problems" />
            <TreatmentCard icon={Zap} title="Soft tissue injuries" />
            <TreatmentCard icon={Zap} title="Joint stiffness" />
            <TreatmentCard icon={Zap} title="Nerve injuries" />
            <TreatmentCard icon={Hand} title="Wounds & scar tissue" />
            <TreatmentCard icon={Hand} title="Splints" />
            <TreatmentCard icon={Hand} title="Swellings" />
          </div>
          <p className="mt-8 max-w-2xl text-[15px] leading-relaxed text-[#808080]">
            Back, neck and pelvic problems can arise from a number of
            causes, including trauma, falls, becoming cast, poor saddle fit,
            weakness related to age or schooling, rider asymmetry,
            compensatory gait, lameness, or underlying pathology.
          </p>
        </Container>
      </section>

      <section className="py-14 sm:py-16 lg:py-20">
        <Container>
          <SectionHeading eyebrow="Our approach" title="Treatment techniques" />
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            <TreatmentCard
              icon={Hand}
              title="Manual therapies"
              items={["Deep tissue massage", "Trigger point release", "Myofascial release", "Range-of-motion exercises", "Stretching", "Joint mobilisation"]}
            />
            <TreatmentCard
              icon={Zap}
              title="Electrotherapy"
              items={["Therapeutic ultrasound", "Laser therapy", "PEME", "Neuromuscular stimulation"]}
            />
            <TreatmentCard
              icon={Activity}
              title="Rehabilitation"
              items={["Core stability exercises", "Strengthening", "Proprioceptive exercises", "Mobility & stability work", "Recovery programmes"]}
            />
          </div>
        </Container>
      </section>

      <section className="bg-[#f0f9fc] py-14 sm:py-16 lg:py-20">
        <Container className="grid gap-10 lg:grid-cols-[1fr_1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="What to expect"
              title="What happens during an equine assessment?"
              description="Veterinary approval must be obtained prior to treatment. An initial assessment typically takes around 1.5 hours."
            />
            <div className="mt-8">
              <NumberedSteps steps={assessmentSteps} />
            </div>
          </div>
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[24px] lg:mt-12">
            <Image
              src="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/03/eqine-03.jpeg"
              alt="A horse being assessed during an equine physiotherapy session"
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
            Book an Equine Physiotherapy Assessment
          </h2>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Button href="/equine-registration" size="lg" fullWidthOnMobile>
              Start equine registration
            </Button>
            <Button href="/equine-terms" variant="secondary" size="lg" fullWidthOnMobile>
              Equine Terms &amp; Pricing
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
