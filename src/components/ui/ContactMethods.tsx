import { Mail, MapPin, Phone } from "lucide-react";
import { siteConfig } from "@/lib/siteConfig";

export function ContactMethods({ className = "" }: { className?: string }) {
  const items = [
    {
      icon: Phone,
      label: "Call",
      value: siteConfig.phone,
      href: siteConfig.phoneHref,
    },
    {
      icon: Mail,
      label: "Email",
      value: siteConfig.email,
      href: siteConfig.emailHref,
    },
    {
      icon: MapPin,
      label: "Location",
      value: siteConfig.location.name,
      href: undefined,
    },
  ];

  return (
    <div className={`grid gap-4 sm:grid-cols-3 ${className}`}>
      {items.map(({ icon: Icon, label, value, href }) => {
        const content = (
          <>
            <div className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[#f0f9fc] text-[#37a1b2]">
              <Icon size={22} strokeWidth={1.75} aria-hidden="true" />
            </div>
            <div>
              <p className="text-sm font-medium text-[#808080]">{label}</p>
              <p className="text-base font-semibold text-[#55565d] break-words">
                {value}
              </p>
            </div>
          </>
        );
        const classes =
          "flex items-center gap-4 rounded-[16px] border border-[#e7f0f2] bg-white p-5 min-h-[44px] transition-colors hover:border-[#37a1b2]/50";
        return href ? (
          <a key={label} href={href} className={classes}>
            {content}
          </a>
        ) : (
          <div key={label} className={classes}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
