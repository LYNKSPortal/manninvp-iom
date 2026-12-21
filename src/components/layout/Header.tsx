"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { siteConfig } from "@/lib/siteConfig";
import { MobileNav } from "./MobileNav";
import { BookingChoice } from "./BookingChoice";
import { ServiceNavBar } from "./ServiceNavBar";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    function onScroll() {
      setScrolled(window.scrollY > 8);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 bg-white/95 backdrop-blur transition-shadow ${
        scrolled ? "shadow-[0_1px_0_0_#e7f0f2]" : ""
      }`}
    >
      <div className="container-page flex h-28 items-center justify-between gap-4 sm:h-32">
        <Link href="/" className="flex items-center gap-2" aria-label={`${siteConfig.businessName} — Home`}>
          <Image
            src="/logo/new-logo.png"
            alt={siteConfig.businessName}
            width={300}
            height={70}
            priority
            className="h-14 w-auto object-contain sm:h-16"
          />
        </Link>

        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {siteConfig.navigation.map((item) => {
              const isActive = pathname === item.href;
              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={isActive ? "page" : undefined}
                    className={`rounded-[10px] px-3.5 py-2 text-[15px] font-semibold transition-colors ${
                      isActive
                        ? "text-[#37a1b2]"
                        : "text-[#55565d] hover:text-[#37a1b2]"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="hidden lg:block">
          <BookingChoice
            triggerClassName="inline-flex min-h-[44px] items-center justify-center rounded-[12px] bg-[#37a1b2] px-5 text-[15px] font-semibold text-white transition-colors hover:bg-[#2c8494]"
            label="Book a Session"
          />
        </div>

        <MobileNav />
      </div>

      <ServiceNavBar />
    </header>
  );
}
