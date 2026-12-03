import Link from "next/link";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * Buttons and button-styled links.
 *
 * Variants, by intent:
 * - primary:   the one main action on a screen (search, book, submit). Marigold.
 * - secondary: a strong action that isn't the screen's main one (Log in, List your home). Pine.
 * - outline:   a quiet action next to content (Save home, Log out).
 * - inverse:   a filled action on a pine field.
 */
export type ButtonVariant = "primary" | "secondary" | "outline" | "inverse";
export type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex shrink-0 items-center justify-center gap-2 rounded-full font-semibold whitespace-nowrap " +
  "transition-[background-color,border-color,color,transform] duration-150 active:translate-y-px " +
  "disabled:pointer-events-none disabled:opacity-60 aria-disabled:pointer-events-none aria-disabled:opacity-60 " +
  "motion-reduce:transition-none motion-reduce:active:translate-y-0";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-marigold text-ink hover:bg-marigold-deep",
  secondary: "bg-pine text-on-pine hover:bg-pine-deep",
  outline: "border border-ink/20 bg-transparent text-ink hover:border-ink",
  inverse: "bg-on-pine text-pine hover:bg-surface",
};

// Every size keeps a touch target of at least 40px tall.
const sizes: Record<ButtonSize, string> = {
  sm: "min-h-10 px-4 text-ui",
  md: "min-h-12 px-6 text-base",
  lg: "min-h-13 px-7 text-base",
};

export type ButtonStyleProps = { variant?: ButtonVariant; size?: ButtonSize; fullWidth?: boolean };

export function buttonStyles({ variant = "primary", size = "md", fullWidth }: ButtonStyleProps = {}) {
  return cn(base, variants[variant], sizes[size], fullWidth && "w-full");
}

type ButtonProps = ComponentProps<"button"> & ButtonStyleProps & { loading?: boolean; loadingText?: string };

export function Button({
  variant,
  size,
  fullWidth,
  loading,
  loadingText = "One moment…",
  className,
  children,
  disabled,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={cn(buttonStyles({ variant, size, fullWidth }), className)}
      {...props}
    >
      {loading ? loadingText : children}
    </button>
  );
}

type ButtonLinkProps = ComponentProps<typeof Link> & ButtonStyleProps;

export function ButtonLink({ variant, size, fullWidth, className, ...props }: ButtonLinkProps) {
  return <Link className={cn(buttonStyles({ variant, size, fullWidth }), className)} {...props} />;
}
