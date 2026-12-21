import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { ReactNode } from "react";

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbItems,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  breadcrumbItems?: { label: string; href?: string }[];
  children?: ReactNode;
}) {
  return (
    <section className="bg-[#f0f9fc] py-14 sm:py-16 lg:py-20">
      <Container>
        {breadcrumbItems && (
          <Breadcrumbs items={breadcrumbItems} className="mb-5" />
        )}
        {eyebrow && (
          <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#37a1b2]">
            {eyebrow}
          </p>
        )}
        <h1 className="max-w-3xl text-[clamp(1.9rem,1.3rem+2.5vw,3rem)] font-bold leading-[1.1] text-[#55565d]">
          {title}
        </h1>
        {description && (
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#808080] sm:text-lg">
            {description}
          </p>
        )}
        {children && <div className="mt-7">{children}</div>}
      </Container>
    </section>
  );
}
