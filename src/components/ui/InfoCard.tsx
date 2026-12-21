import { LucideIcon } from "lucide-react";
import { ReactNode } from "react";

export function InfoCard({
  icon: Icon,
  title,
  children,
  className = "",
}: {
  icon: LucideIcon;
  title: string;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <div
      className={`group rounded-[16px] border border-[#e7f0f2] bg-white p-6 transition-all duration-200 hover:border-[#37a1b2]/40 hover:shadow-[0_8px_24px_-12px_rgba(55,161,178,0.35)] ${className}`}
    >
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#f0f9fc] text-[#37a1b2] transition-colors group-hover:bg-[#37a1b2] group-hover:text-white">
        <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <h3 className="text-lg font-semibold text-[#55565d]">{title}</h3>
      {children && (
        <div className="mt-2 text-[15px] leading-relaxed text-[#808080]">
          {children}
        </div>
      )}
    </div>
  );
}
