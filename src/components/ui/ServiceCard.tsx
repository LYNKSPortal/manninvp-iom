import Image from "next/image";
import { Button } from "./Button";

export function ServiceCard({
  title,
  description,
  imageSrc,
  imageAlt,
  learnMoreHref,
  bookHref,
}: {
  title: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  learnMoreHref: string;
  bookHref: string;
}) {
  return (
    <div className="flex flex-col overflow-hidden rounded-[20px] border border-[#e7f0f2] bg-white">
      <div className="relative aspect-[4/3] w-full overflow-hidden">
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </div>
      <div className="flex flex-1 flex-col p-6 sm:p-8">
        <h3 className="text-xl font-bold text-[#55565d] sm:text-2xl">
          {title}
        </h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-[#808080]">
          {description}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button href={learnMoreHref} variant="secondary" fullWidthOnMobile>
            Learn more
          </Button>
          <Button href={bookHref} variant="primary" fullWidthOnMobile>
            Book an assessment
          </Button>
        </div>
      </div>
    </div>
  );
}
