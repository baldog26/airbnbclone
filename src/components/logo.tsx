import Link from "next/link";
import { site } from "@/config/site";
import { cn } from "@/lib/cn";

// A doorway: two jambs and a lintel, with the threshold drawn in marigold.
export function Logo({ tone = "ink" }: { tone?: "ink" | "light" }) {
  return (
    <Link
      href="/"
      className={cn(
        "inline-flex items-center gap-2 font-extrabold tracking-tight",
        tone === "light" ? "text-on-pine" : "text-pine",
      )}
    >
      <svg width="22" height="24" viewBox="0 0 22 24" aria-hidden="true" fill="none">
        <path d="M3 23V3h16v20" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <path d="M0 23h22" stroke="var(--color-marigold)" strokeWidth="3" />
      </svg>
      <span className="text-lg">{site.name}</span>
    </Link>
  );
}
