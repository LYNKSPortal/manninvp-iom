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
              src="https://manninvp-com.lhr.stackstaging.com/wp-content/uploads/2022/02/mvp-white-logo.png"
              alt={siteConfig.businessName}
              width={190}
              height={58}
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
