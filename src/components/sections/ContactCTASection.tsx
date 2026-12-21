import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Dog, Mail } from "lucide-react";
import { HorseIcon } from "@/components/icons/HorseIcon";

export function ContactCTASection() {
  return (
    <section className="bg-[#37a1b2] py-16 sm:py-20 lg:py-24">
      <Container className="text-center">
        <h2 className="mx-auto max-w-2xl text-[clamp(1.6rem,1.1rem+2vw,2.5rem)] font-bold leading-tight text-white">
          Ready to discuss your animal&apos;s needs?
        </h2>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
          Get in touch and we&apos;ll talk you through how physiotherapy could
          help, and what happens next.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button
            href="/canine-registration"
            variant="secondary"
            className="!bg-white !text-[#37a1b2] !border-white hover:!bg-[#f0f9fc]"
            fullWidthOnMobile
          >
            <Dog size={18} aria-hidden="true" /> Book for my dog
          </Button>
          <Button
            href="/equine-registration"
            variant="secondary"
            className="!bg-white !text-[#37a1b2] !border-white hover:!bg-[#f0f9fc]"
            fullWidthOnMobile
          >
            <HorseIcon size={18} aria-hidden="true" /> Book for my horse
          </Button>
          <Button
            href="/contact"
            variant="ghost"
            className="!text-white hover:!bg-white/10"
            fullWidthOnMobile
          >
            <Mail size={18} aria-hidden="true" /> Contact us
          </Button>
        </div>
      </Container>
    </section>
  );
}
