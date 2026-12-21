"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { PawPrint, Stethoscope } from "lucide-react";
import { HorseIcon } from "@/components/icons/HorseIcon";
import { siteConfig } from "@/lib/siteConfig";

const ICONS = { canine: PawPrint, equine: HorseIcon, referral: Stethoscope } as const;

export function ServiceNavBar() {
  const pathname = usePathname();

  return (
    <div className="h-12 border-t border-[#eef4f6] bg-[#f0f9fc] sm:h-14">
      <div className="mx-auto grid h-full max-w-[1760px] grid-cols-3 divide-x divide-[#dbe9ec]">
        {siteConfig.serviceNavigation.map((item) => {
          const Icon = ICONS[item.species];
          const isActive = pathname === item.href;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={`flex items-center justify-center gap-1.5 px-1.5 text-[13px] font-semibold transition-colors sm:gap-2 sm:px-3 sm:text-[15px] ${
                isActive
                  ? "bg-white text-[#37a1b2]"
                  : "text-[#55565d] hover:bg-white/60 hover:text-[#37a1b2]"
              }`}
            >
              <Icon size={16} strokeWidth={1.9} className="shrink-0 sm:size-[17px]" aria-hidden="true" />
              <span className="truncate sm:hidden">{item.shortLabel}</span>
              <span className="hidden truncate sm:inline">{item.label}</span>
            </Link>
          );
        })}
      </div>
    </div>
  );
}
