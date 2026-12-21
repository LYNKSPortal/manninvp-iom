import Link from "next/link";
import { ChevronRight } from "lucide-react";

export function Breadcrumbs({
  items,
  className = "",
}: {
  items: { label: string; href?: string }[];
  className?: string;
}) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-1.5 text-sm text-[#55565d]/80">
        <li>
          <Link href="/" className="hover:text-[#37a1b2]">
            Home
          </Link>
        </li>
        {items.map((item, i) => (
          <li key={item.label} className="flex items-center gap-1.5">
            <ChevronRight size={14} aria-hidden="true" />
            {item.href && i !== items.length - 1 ? (
              <Link href={item.href} className="hover:text-[#37a1b2]">
                {item.label}
              </Link>
            ) : (
              <span className="font-medium text-[#55565d]" aria-current="page">
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
