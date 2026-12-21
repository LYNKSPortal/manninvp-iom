import { ReactNode } from "react";

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <div className="animate-fade-up">
      <h2 className="text-xl font-bold text-[#55565d] sm:text-2xl">{title}</h2>
      {description && (
        <p className="mt-1.5 text-[15px] leading-relaxed text-[#808080]">
          {description}
        </p>
      )}
      <div className="mt-6 flex flex-col gap-6">{children}</div>
    </div>
  );
}
