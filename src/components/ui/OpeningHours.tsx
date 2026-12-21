import { siteConfig } from "@/lib/siteConfig";

export function OpeningHours({ className = "" }: { className?: string }) {
  return (
    <div className={`rounded-[16px] border border-[#e7f0f2] bg-white ${className}`}>
      <ul className="divide-y divide-[#eef4f6]">
        {siteConfig.openingHours.map((row) => (
          <li
            key={row.day}
            className="flex items-center justify-between gap-4 px-5 py-3.5 text-[15px] first:rounded-t-[16px] last:rounded-b-[16px]"
          >
            <span className="font-semibold text-[#55565d]">{row.day}</span>
            <span
              className={
                row.hours === "Closed" ? "text-[#808080]" : "text-[#37a1b2] font-medium"
              }
            >
              {row.hours}
            </span>
          </li>
        ))}
      </ul>
      <p className="border-t border-[#eef4f6] px-5 py-3.5 text-sm text-[#808080]">
        {siteConfig.manxHolidaysNote}
      </p>
    </div>
  );
}
