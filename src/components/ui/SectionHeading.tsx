type Align = "left" | "center";

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  align?: Align;
  className?: string;
}) {
  return (
    <div
      className={`${align === "center" ? "text-center mx-auto" : "text-left"} max-w-2xl ${className}`}
    >
      {eyebrow && (
        <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#37a1b2]">
          {eyebrow}
        </p>
      )}
      <h2 className="text-[clamp(1.6rem,1.1rem+2vw,2.5rem)] font-bold leading-tight text-[#55565d]">
        {title}
      </h2>
      {description && (
        <p className="mt-4 text-base leading-relaxed text-[#808080] sm:text-lg">
          {description}
        </p>
      )}
    </div>
  );
}
