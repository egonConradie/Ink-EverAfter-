import Link from "next/link";
import type { ButtonHTMLAttributes, MouseEventHandler, ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost";
type Size = "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 font-body font-medium tracking-wide rounded-pill transition-colors duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-3 disabled:opacity-60 disabled:cursor-not-allowed";

const variants: Record<Variant, string> = {
  // Filled gold CTA. Charcoal text on gold clears AA at button sizes.
  primary:
    "bg-gold text-charcoal hover:bg-gold-ink hover:text-ivory focus-visible:outline-gold-ink",
  // Outlined, for secondary actions on light surfaces.
  secondary:
    "border border-charcoal/25 text-charcoal hover:border-charcoal hover:bg-charcoal hover:text-ivory focus-visible:outline-charcoal",
  // Minimal text link styled as a button.
  ghost:
    "text-gold-ink hover:text-charcoal underline-offset-4 hover:underline focus-visible:outline-gold-ink",
};

const sizes: Record<Size, string> = {
  md: "px-6 py-2.5 text-sm",
  lg: "px-8 py-3.5 text-base",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  onClick?: MouseEventHandler<HTMLElement>;
}

type ButtonProps = BaseProps & {
  href?: string;
} & Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick" | "className">;

/** Renders an anchor when `href` is given, otherwise a native button. */
export function Button({
  href,
  variant = "primary",
  size = "md",
  className,
  children,
  onClick,
  ...rest
}: ButtonProps) {
  const classes = cn(base, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} onClick={onClick}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} onClick={onClick} {...rest}>
      {children}
    </button>
  );
}
