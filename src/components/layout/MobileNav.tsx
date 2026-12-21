"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, Dog } from "lucide-react";
import { HorseIcon } from "@/components/icons/HorseIcon";
import { siteConfig } from "@/lib/siteConfig";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <div className="lg:hidden">
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="mobile-nav-panel"
        onClick={() => setOpen((v) => !v)}
        className="flex h-11 w-11 items-center justify-center rounded-[10px] text-[#55565d] hover:bg-[#f0f9fc] hover:text-[#37a1b2]"
      >
        {open ? <X size={26} aria-hidden="true" /> : <Menu size={26} aria-hidden="true" />}
      </button>

      {open && (
        <div
          id="mobile-nav-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site navigation"
          className="fixed inset-0 z-50 flex flex-col bg-white"
        >
          <div className="flex items-center justify-between border-b border-[#eef4f6] px-5 py-4">
            <span className="text-[17px] font-bold text-[#55565d]">Menu</span>
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="flex h-11 w-11 items-center justify-center rounded-[10px] text-[#55565d] hover:bg-[#f0f9fc] hover:text-[#37a1b2]"
            >
              <X size={26} aria-hidden="true" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 pt-4 pb-6">
            <ul className="flex flex-col gap-1">
              {siteConfig.navigation.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      onClick={() => setOpen(false)}
                      className={`flex min-h-[52px] items-center rounded-[12px] px-4 text-[17px] font-semibold transition-colors ${
                        isActive
                          ? "bg-[#f0f9fc] text-[#37a1b2]"
                          : "text-[#55565d] hover:bg-[#f0f9fc] hover:text-[#37a1b2]"
                      }`}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="border-t border-[#eef4f6] px-5 py-5">
            <p className="mb-3 text-sm font-semibold uppercase tracking-wide text-[#808080]">
              Book a Session
            </p>
            <div className="flex flex-col gap-3">
              <Link
                href="/canine-registration"
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] bg-[#37a1b2] px-5 text-[15px] font-semibold text-white"
              >
                <Dog size={19} aria-hidden="true" /> Book for my dog
              </Link>
              <Link
                href="/equine-registration"
                onClick={() => setOpen(false)}
                className="flex min-h-[52px] items-center justify-center gap-2 rounded-[12px] border-2 border-[#37a1b2] px-5 text-[15px] font-semibold text-[#37a1b2]"
              >
                <HorseIcon size={19} aria-hidden="true" /> Book for my horse
              </Link>
            </div>
            <a
              href={siteConfig.phoneHref}
              className="mt-4 block text-center text-[15px] font-semibold text-[#55565d]"
            >
              Or call {siteConfig.phone}
            </a>
          </div>
        </div>
      )}
    </div>
  );
}
