import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CircleCheck } from "lucide-react";

const reasons = [
  "Back and spinal issues",
  "Pre- and post-surgical rehabilitation",
  "Lameness and associated injuries",
  "Joint and mobility challenges",
  "Wound and trauma recovery",
  "Musculoskeletal disorders",
  "Neurological conditions",
  "Performance maintenance",
];

export function ConditionsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          eyebrow="How we can help"
          title="Common reasons physiotherapy may help"
          description="Physiotherapy can support animals in many situations, always working alongside your veterinary surgeon."
        />
        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {reasons.map((reason) => (
            <li
              key={reason}
              className="flex items-start gap-3 rounded-[14px] border border-[#e7f0f2] bg-white p-4"
            >
              <CircleCheck
                size={20}
                strokeWidth={1.75}
                className="mt-0.5 shrink-0 text-[#37a1b2]"
                aria-hidden="true"
              />
              <span className="text-[15px] font-medium text-[#55565d]">
                {reason}
              </span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
