import { LucideIcon } from "lucide-react";

export function TreatmentCard({
  icon: Icon,
  title,
  items,
  description,
}: {
  icon: LucideIcon;
  title: string;
  items?: string[];
  description?: string;
}) {
  return (
    <div className="rounded-[16px] border border-[#e7f0f2] bg-white p-6">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#f0f9fc] text-[#37a1b2]">
        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#55565d]">{title}</h3>
      {description && (
        <p className="mt-2 text-[15px] leading-relaxed text-[#808080]">
          {description}
        </p>
      )}
      {items && items.length > 0 && (
        <ul className="mt-3 flex flex-col gap-1.5">
          {items.map((item) => (
            <li key={item} className="flex items-start gap-2 text-[15px] text-[#808080]">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#37a1b2]" />
              {item}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
