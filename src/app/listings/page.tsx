import type { Metadata } from "next";
import Link from "next/link";
import { getListings, PROPERTY_TYPES } from "@/lib/listings";
import { plural } from "@/lib/format";
import { cn } from "@/lib/cn";
import { ListingGrid } from "@/components/listing-card";
import { SearchBar } from "@/components/search-bar";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/heading";

export const metadata: Metadata = { title: "Homes" };

type Params = { q?: string; type?: string; guests?: string };

const typeLabel: Record<string, string> = {
  cabin: "Cabins",
  house: "Houses",
  villa: "Villas",
  cottage: "Cottages",
  apartment: "Apartments",
};

export default async function ListingsPage({ searchParams }: { searchParams: Promise<Params> }) {
  const params = await searchParams;
  const guests = Number(params.guests) || undefined;
  const listings = await getListings({ q: params.q, type: params.type, guests });

  const hrefFor = (type?: string) => {
    const sp = new URLSearchParams();
    if (params.q) sp.set("q", params.q);
    if (params.guests) sp.set("guests", params.guests);
    if (type) sp.set("type", type);
    const s = sp.toString();
    return s ? `/listings?${s}` : "/listings";
  };

  const heading = params.q ? `Homes matching “${params.q}”` : "All homes";
  const filtered = Boolean(params.q || params.type || params.guests);

  return (
    <Container className="pb-24 pt-10">
      <SearchBar q={params.q} guests={params.guests} type={params.type} />

      <nav aria-label="Home type" className="-mx-4 mt-6 overflow-x-auto px-4 pb-1 sm:mx-0 sm:px-0">
        <ul className="flex gap-2">
          {[undefined, ...PROPERTY_TYPES].map((t) => {
            const active = (params.type ?? undefined) === t;
            return (
              <li key={t ?? "all"} className="shrink-0">
                <Link
                  href={hrefFor(t)}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "inline-flex min-h-10 items-center rounded-full border px-4 text-ui font-semibold transition-colors",
                    active ? "border-pine bg-pine text-on-pine" : "border-fog bg-surface text-ink hover:border-ink",
                  )}
                >
                  {t ? typeLabel[t] : "All types"}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      <div className="mb-8 mt-10 flex flex-wrap items-baseline justify-between gap-2">
        <Heading as="h1" size="section">
          {heading}
        </Heading>
        <p className="tnum text-moss" aria-live="polite">
          {plural(listings.length, "home")}
        </p>
      </div>

      {listings.length > 0 ? (
        <ListingGrid listings={listings} headingLevel="h2" />
      ) : (
        <EmptyState
          title="No homes match these filters"
          action={
            filtered && (
              <ButtonLink href="/listings" variant="outline" size="sm">
                Clear filters
              </ButtonLink>
            )
          }
        >
          Try a nearby region, fewer guests, or a different home type.
        </EmptyState>
      )}
    </Container>
  );
}
