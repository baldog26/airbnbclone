"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Header navigation link that marks the section you are in. */
export function NavLink({ href, children }: { href: string; children: ReactNode }) {
  const pathname = usePathname();
  const active = pathname === href || pathname.startsWith(`${href}/`);
  return (
    <Link
      href={href}
      aria-current={active ? "page" : undefined}
      className={cn(
        "inline-flex min-h-10 items-center text-ui font-semibold decoration-2 underline-offset-[0.45em] hover:underline",
        active ? "text-pine underline" : "text-ink",
      )}
    >
      {children}
    </Link>
  );
}
