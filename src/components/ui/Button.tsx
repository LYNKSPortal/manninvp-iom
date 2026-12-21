import Link from "next/link";
import { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-[12px] font-semibold transition-all duration-200 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#37a1b2] disabled:opacity-50 disabled:pointer-events-none select-none";

const sizes: Record<Size, string> = {
  md: "px-5 py-3 text-[15px] min-h-[44px]",
  lg: "px-7 py-4 text-base min-h-[52px]",
};

const variants: Record<Variant, string> = {
  primary:
    "bg-[#37a1b2] text-white hover:bg-[#2c8494] active:bg-[#276f7c] shadow-sm",
  secondary:
    "bg-white text-[#37a1b2] border-2 border-[#37a1b2] hover:bg-[#37a1b2] hover:text-white",
  ghost:
    "bg-transparent text-[#55565d] hover:bg-[#f0f9fc] border border-transparent",
};

type CommonProps = {
  children: ReactNode;
  variant?: Variant;
  size?: Size;
  className?: string;
  fullWidthOnMobile?: boolean;
};

type ButtonAsLink = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
};

type ButtonAsButton = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className">;

export function Button(props: ButtonAsLink | ButtonAsButton) {
  const {
    children,
    variant = "primary",
    size = "md",
    className = "",
    fullWidthOnMobile = false,
    ...rest
  } = props;

  const classes = `${base} ${sizes[size]} ${variants[variant]} ${
    fullWidthOnMobile ? "w-full sm:w-auto" : ""
  } ${className}`;

  if ("href" in rest && rest.href) {
    const { href, target, rel } = rest as ButtonAsLink;
    return (
      <Link href={href} target={target} rel={rel} className={classes}>
        {children}
      </Link>
    );
  }

  const buttonRest = rest as Omit<
    ButtonHTMLAttributes<HTMLButtonElement>,
    "className"
  >;

  return (
    <button className={classes} {...buttonRest}>
      {children}
    </button>
  );
}
