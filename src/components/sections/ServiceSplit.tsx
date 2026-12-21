import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";

export function ServiceSplit() {
  return (
    <section id="services" className="bg-[#f0f9fc] py-16 sm:py-20 lg:py-24">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our services"
          title="Physiotherapy for dogs and horses across the Isle of Man"
          description="Whichever animal you care for, treatment is tailored to their individual needs — always alongside veterinary approval."
          className="mx-auto"
        />
        <div className="mt-12 grid gap-6 lg:grid-cols-2">
          <ServiceCard
            title="Canine Physiotherapy"
            description="Supporting family pets, agility dogs, show dogs and working dogs — helping to reduce pain, improve movement and restore muscle control and function."
            imageSrc="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/02/gi-029.jpg"
            imageAlt="A dog being assessed during a canine physiotherapy session"
            learnMoreHref="/canine-physiotherapy"
            bookHref="/canine-registration"
          />
          <ServiceCard
            title="Equine Physiotherapy"
            description="Supporting leisure horses, competition horses and elite athletes alike — helping to maintain performance and reduce the risk of future problems."
            imageSrc="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/03/eqine-02.jpeg"
            imageAlt="A horse being assessed during an equine physiotherapy session"
            learnMoreHref="/equine-physiotherapy"
            bookHref="/equine-registration"
          />
        </div>
      </Container>
    </section>
  );
}
