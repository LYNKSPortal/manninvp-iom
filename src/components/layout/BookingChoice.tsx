"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Dog } from "lucide-react";
import { HorseIcon } from "@/components/icons/HorseIcon";

const OPTIONS = [
  { label: "Book for my dog", href: "/canine-registration", icon: Dog },
  { label: "Book for my horse", href: "/equine-registration", icon: HorseIcon },
];

export function BookingChoice({
  triggerClassName,
  label = "Book a Session",
  align = "right",
  direction = "down",
}: {
  triggerClassName: string;
  label?: string;
  align?: "left" | "right";
  direction?: "up" | "down";
}) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (rootRef.current && !rootRef.current.contains(e.target as Node)) {
        setOpen(false);
      }
    }
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") setOpen(false);
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKey);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKey);
    };
  }, []);

  return (
    <div className="relative" ref={rootRef}>
      <button
        type="button"
        className={triggerClassName}
        aria-haspopup="menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        {label}
      </button>
      {open && (
        <div
          role="menu"
          className={`absolute z-50 w-64 rounded-[14px] border border-[#e7f0f2] bg-white p-2 shadow-[0_16px_40px_-16px_rgba(0,0,0,0.18)] ${
            direction === "up" ? "bottom-[calc(100%+10px)]" : "top-[calc(100%+10px)]"
          } ${align === "right" ? "right-0" : "left-0"}`}
        >
          {OPTIONS.map(({ label: optLabel, href, icon: Icon }) => (
            <Link
              key={href}
              href={href}
              role="menuitem"
              onClick={() => setOpen(false)}
              className="flex min-h-[44px] items-center gap-3 rounded-[10px] px-3 py-2.5 text-[15px] font-medium text-[#55565d] transition-colors hover:bg-[#f0f9fc] hover:text-[#37a1b2]"
            >
              <Icon size={19} strokeWidth={1.75} aria-hidden="true" />
              {optLabel}
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
