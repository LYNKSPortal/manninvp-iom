import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";

const steps = [
  {
    number: "1",
    title: "Register your animal",
    body: "Complete the relevant canine or equine registration form with details about your dog or horse.",
  },
  {
    number: "2",
    title: "Veterinary approval",
    body: "We contact your veterinary surgeon where required before treatment begins, in line with veterinary consent requirements.",
  },
  {
    number: "3",
    title: "Arrange your appointment",
    body: "Once everything is in place, we contact you to arrange a home visit or yard/stable visit.",
  },
];

export function BookingStepsSection() {
  return (
    <section className="py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="How booking works"
          title="A clear, straightforward path to treatment"
          className="mx-auto"
        />
        <div className="mt-12 grid gap-8 sm:grid-cols-3">
          {steps.map((step) => (
            <div key={step.number} className="text-center sm:text-left">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#37a1b2] text-lg font-bold text-white sm:mx-0">
                {step.number}
              </div>
              <h3 className="mt-4 text-lg font-semibold text-[#55565d]">
                {step.title}
              </h3>
              <p className="mt-2 text-[15px] leading-relaxed text-[#808080]">
                {step.body}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
