import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

/**
 * The type scale for headings. Pick `size` for how it should look and `as` for where it
 * sits in the outline, so the visual scale never breaks the heading hierarchy.
 *
 * - display: marketing page titles (h1 on pine or paper)
 * - title:   app page titles (listings, account, a home)
 * - section: section headings on marketing pages
 * - heading: section headings inside app pages
 * - item:    card and list-item titles
 */
export type HeadingSize = "display" | "title" | "section" | "heading" | "item";

const sizes: Record<HeadingSize, string> = {
  display: "text-4xl font-extrabold leading-[1.04] tracking-display sm:text-6xl",
  title: "text-3xl font-extrabold leading-tight tracking-title sm:text-5xl",
  section: "text-3xl font-extrabold leading-tight tracking-title sm:text-4xl",
  heading: "text-2xl font-extrabold leading-snug tracking-heading",
  item: "text-xl font-semibold leading-snug",
};

type HeadingProps = ComponentProps<"h1"> & { as?: "h1" | "h2" | "h3"; size: HeadingSize };

export function Heading({ as: Tag = "h2", size, className, ...props }: HeadingProps) {
  return <Tag className={cn(sizes[size], className)} {...props} />;
}

/** Lead paragraph under a heading. */
export function Lead({ className, tone = "default", ...props }: ComponentProps<"p"> & { tone?: "default" | "on-pine" }) {
  return (
    <p
      className={cn("max-w-[42ch] text-lg", tone === "on-pine" ? "text-on-pine-muted" : "text-moss", className)}
      {...props}
    />
  );
}
