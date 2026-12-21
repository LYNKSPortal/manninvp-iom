import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { siteConfig } from "@/lib/siteConfig";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#37a1b2] text-white">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <Image
              src="/images/logo-white.png"
              alt={siteConfig.businessName}
              width={300}
              height={70}
              className="h-12 w-auto object-contain"
            />
            <p className="mt-5 max-w-sm text-[15px] leading-relaxed text-white/85">
              {siteConfig.businessName} provides physiotherapy services for
              animals large and small across the Isle of Man. Small animals
              can be treated through home visits, while large animals,
              predominantly horses, are treated at their stable or farm.
            </p>
            {siteConfig.socialLinks.facebook && (
              <a
                href={siteConfig.socialLinks.facebook}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Mannin Veterinary Physiotherapy on Facebook"
                className="mt-5 inline-flex h-11 w-11 items-center justify-center rounded-[10px] bg-white/15 transition-colors hover:bg-white/25"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M13.5 21v-7.02h2.36l.36-2.73h-2.72V9.53c0-.79.22-1.33 1.35-1.33h1.44V5.76c-.25-.03-1.1-.11-2.1-.11-2.08 0-3.5 1.27-3.5 3.6v2h-2.35v2.73h2.35V21h2.81Z" />
                </svg>
              </a>
            )}
          </div>

          <FooterColumn title="Services" links={siteConfig.footerLinks.services} />
          <FooterColumn title="Information" links={siteConfig.footerLinks.information} />

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wide text-white/70">
              Contact
            </h3>
            <ul className="mt-4 flex flex-col gap-3 text-[15px]">
              <li>
                <a href={siteConfig.emailHref} className="flex items-center gap-2.5 hover:text-white/80">
                  <Mail size={17} aria-hidden="true" className="shrink-0" />
                  <span className="break-all">{siteConfig.email}</span>
                </a>
              </li>
              <li>
                <a href={siteConfig.phoneHref} className="flex items-center gap-2.5 hover:text-white/80">
                  <Phone size={17} aria-hidden="true" className="shrink-0" />
                  {siteConfig.phone}
                </a>
              </li>
              <li>
                <a
                  href={siteConfig.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2.5 hover:text-white/80"
                >
                  <svg
                    width="17"
                    height="17"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                    className="shrink-0"
                  >
                    <path d="M17.47 14.38c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.64.07-.3-.15-1.26-.46-2.39-1.47-.88-.79-1.48-1.76-1.65-2.06-.17-.3-.02-.46.13-.6.13-.14.3-.35.44-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.5 0 1.47 1.07 2.9 1.22 3.1.15.2 2.1 3.2 5.1 4.49.71.3 1.27.49 1.7.63.72.23 1.37.2 1.88.12.58-.09 1.76-.72 2-1.42.25-.7.25-1.29.18-1.42-.08-.13-.28-.2-.57-.35Zm-5.42 7.4h-.01a9.87 9.87 0 0 1-5.03-1.38l-.36-.21-3.74.98 1-3.65-.24-.37a9.85 9.85 0 0 1-1.51-5.26c0-5.45 4.44-9.88 9.9-9.88a9.83 9.83 0 0 1 9.88 9.89c0 5.45-4.44 9.88-9.89 9.88Zm8.42-18.3A11.82 11.82 0 0 0 12.05 0C5.5 0 .16 5.34.16 11.89c0 2.1.55 4.14 1.59 5.95L.06 24l6.3-1.65a11.88 11.88 0 0 0 5.68 1.45h.01c6.55 0 11.89-5.34 11.89-11.89 0-3.18-1.24-6.16-3.48-8.41Z" />
                  </svg>
                  WhatsApp {siteConfig.phone}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin size={17} aria-hidden="true" className="shrink-0" />
                {siteConfig.location.name}
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-4 border-t border-white/20 pt-6 text-sm text-white/75 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {siteConfig.businessName}. All rights reserved.
          </p>
          <Link href="/contact" className="font-medium hover:text-white">
            Full opening hours &amp; contact details
          </Link>
        </div>
      </Container>
    </footer>
  );
}

function FooterColumn({
  title,
  links,
}: {
  title: string;
  links: readonly { label: string; href: string }[];
}) {
  return (
    <div>
      <h3 className="text-sm font-semibold uppercase tracking-wide text-white/70">
        {title}
      </h3>
      <ul className="mt-4 flex flex-col gap-3 text-[15px]">
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href} className="hover:text-white/80">
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
