import Link from "next/link";
import { site } from "@/config/site";
import { Container } from "@/components/ui/container";
import { Logo } from "./logo";

const linkStyles = "text-on-pine-muted hover:text-on-pine hover:underline";

export function SiteFooter() {
  return (
    <footer className="surface-pine">
      <Container className="grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div className="max-w-sm">
          <Logo tone="light" />
          <p className="mt-4 text-on-pine-muted">{site.description}</p>
        </div>
        <nav aria-labelledby="footer-explore">
          <h2 id="footer-explore" className="font-semibold">
            Explore
          </h2>
          <ul className="mt-3 space-y-3">
            {site.nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className={linkStyles}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <nav aria-labelledby="footer-trips">
          <h2 id="footer-trips" className="font-semibold">
            Your trips
          </h2>
          <ul className="mt-3 space-y-3">
            <li>
              <Link href="/login" className={linkStyles}>
                Log in
              </Link>
            </li>
            <li>
              <Link href="/account" className={linkStyles}>
                Saved homes
              </Link>
            </li>
          </ul>
        </nav>
      </Container>
      <Container>
        <p className="border-t border-on-pine/15 py-6 text-sm text-on-pine-muted">
          Photos from Unsplash. Listings shown are sample data.
        </p>
      </Container>
    </footer>
  );
}
