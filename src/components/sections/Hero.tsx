import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden">
      <Image
        src="/hero-background-image.jpg"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover object-[72%_center] sm:object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/45 to-black/10 sm:from-black/80 sm:via-black/50 sm:to-black/10" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent" />

      <Container className="relative py-16 sm:py-20 lg:py-28">
        <div className="max-w-2xl animate-fade-up">
          <p className="mb-4 inline-flex items-center rounded-full border border-white/40 bg-white/10 px-4 py-1.5 text-sm font-semibold text-white backdrop-blur-sm">
            Veterinary Physiotherapy · Isle of Man
          </p>
          <h1 className="text-[clamp(2rem,1.3rem+3.2vw,3.4rem)] font-bold leading-[1.1] text-white">
            Helping animals move better, recover stronger and live more
            comfortably
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-white/85 sm:text-lg">
            Mannin Veterinary Physiotherapy provides professional
            physiotherapy services for animals large and small across the
            Isle of Man. For small animals, home visits are available. For
            larger animals, predominantly horses, treatments are provided at
            the stable or farm.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button href="/contact" size="lg" fullWidthOnMobile>
              Book a Session
            </Button>
            <Button
              href="#services"
              variant="secondary"
              size="lg"
              fullWidthOnMobile
              className="!border-white !bg-transparent !text-white hover:!bg-white hover:!text-[#37a1b2]"
            >
              Explore Our Services
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}
