import { Activity, HeartPulse, ShieldCheck, TrendingUp } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { InfoCard } from "@/components/ui/InfoCard";

const points = [
  {
    icon: TrendingUp,
    title: "Enhancing performance",
    body: "Supporting fitness, mobility and comfort so animals can perform at their best.",
  },
  {
    icon: HeartPulse,
    title: "Supporting recovery",
    body: "Aiding recovery from injury, illness and surgery with tailored treatment plans.",
  },
  {
    icon: Activity,
    title: "Improving mobility & function",
    body: "Helping to improve movement, joint range and everyday comfort.",
  },
  {
    icon: ShieldCheck,
    title: "Reducing discomfort",
    body: "Working alongside your vet to help reduce pain and support post-operative rehabilitation.",
  },
];

export function TrustSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Why veterinary physiotherapy"
          title="A recognised, evidence-informed part of animal care"
          description="Veterinary physiotherapy is widely recognised for its role in supporting animals through injury, surgery and everyday life — always working alongside veterinary guidance."
          className="mx-auto"
        />
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {points.map((point) => (
            <InfoCard key={point.title} icon={point.icon} title={point.title}>
              {point.body}
            </InfoCard>
          ))}
        </div>
      </Container>
    </section>
  );
}
