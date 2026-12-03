"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { site } from "@/config/site";
import { signOut } from "@/app/auth/actions";
import { Button, ButtonLink } from "@/components/ui/button";

const itemStyles = "flex min-h-14 items-center border-b border-fog text-lg font-semibold";

export function MobileNav({ signedIn }: { signedIn: boolean }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const toggleRef = useRef<HTMLButtonElement>(null);
  const menuRef = useRef<HTMLDivElement>(null);

  // Close when the route changes (a link was followed).
  useEffect(() => setOpen(false), [pathname]);

  // Escape closes the menu and returns focus to the button that opened it.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    // A tap or click anywhere outside the menu and its button closes it.
    const onPointerDown = (e: PointerEvent) => {
      const target = e.target as Node;
      if (!menuRef.current?.contains(target) && !toggleRef.current?.contains(target)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointerDown);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [open]);

  return (
    <div className="md:hidden">
      <button
        ref={toggleRef}
        type="button"
        aria-expanded={open}
        aria-controls="mobile-menu"
        onClick={() => setOpen((o) => !o)}
        className="-mr-2 grid size-11 place-items-center rounded-full hover:bg-fog/60"
      >
        {open ? <X size={22} aria-hidden /> : <Menu size={22} aria-hidden />}
        <span className="sr-only">{open ? "Close menu" : "Open menu"}</span>
      </button>
      <div
        ref={menuRef}
        id="mobile-menu"
        hidden={!open}
        className="absolute inset-x-0 top-full z-40 border-b border-fog bg-paper px-4 pb-6 shadow-menu"
      >
        <nav aria-label="Mobile">
          {site.nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={pathname === item.href ? "page" : undefined}
              className={itemStyles}
            >
              {item.label}
            </Link>
          ))}
          {signedIn && (
            <Link href="/account" aria-current={pathname === "/account" ? "page" : undefined} className={itemStyles}>
              Your account
            </Link>
          )}
        </nav>
        <div className="pt-4">
          {signedIn ? (
            <form action={signOut}>
              <Button type="submit" variant="outline" fullWidth>
                Log out
              </Button>
            </form>
          ) : (
            <ButtonLink href="/login" variant="secondary" fullWidth>
              Log in
            </ButtonLink>
          )}
        </div>
      </div>
    </div>
  );
}
