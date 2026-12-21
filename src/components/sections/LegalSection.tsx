import { ReactNode } from "react";

export function LegalSection({
  title,
  children,
}: {
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-[#eef4f6] py-8 first:border-t-0 first:pt-0">
      <h2 className="text-lg font-semibold text-[#55565d] sm:text-xl">{title}</h2>
      <div className="prose-copy mt-3 flex flex-col gap-3 text-[15px] leading-relaxed text-[#808080]">
        {children}
      </div>
    </section>
  );
}
