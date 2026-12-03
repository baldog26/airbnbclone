import Image from "next/image";
import Link from "next/link";
import type { Listing } from "@/types/database";
import { photo, placeName } from "@/lib/listings";
import { formatPrice, plural } from "@/lib/format";

export function ListingCard({
  listing,
  priority = false,
  headingLevel = "h3",
}: {
  listing: Listing;
  priority?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const Title = headingLevel;
  return (
    <Link href={`/listings/${listing.slug}`} className="group block rounded-card">
      <div className="photo-frame relative aspect-[4/3] overflow-hidden rounded-card bg-fog">
        <Image
          src={photo(listing.images[0], 900)}
          alt=""
          fill
          priority={priority}
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="mt-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <Title className="font-semibold leading-snug group-hover:underline">{listing.title}</Title>
          <p className="mt-0.5 truncate text-ui text-moss">{placeName(listing)}</p>
          <p className="mt-0.5 text-ui text-moss">
            Sleeps {listing.guests}, {plural(listing.bedrooms, "bedroom")}
          </p>
        </div>
        <p className="tnum shrink-0 text-right">
          <span className="font-semibold">{formatPrice(listing.price_per_night)}</span>
          <span className="block text-sm text-moss">a night</span>
        </p>
      </div>
    </Link>
  );
}

export function ListingGrid({ listings, headingLevel }: { listings: Listing[]; headingLevel?: "h2" | "h3" }) {
  return (
    <ul className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {listings.map((l, i) => (
        <li key={l.id}>
          <ListingCard listing={l} priority={i < 3} headingLevel={headingLevel} />
        </li>
      ))}
    </ul>
  );
}

/** Placeholder grid shown while homes load. */
export function ListingGridSkeleton({ count = 6 }: { count?: number }) {
  return (
    <ul aria-hidden className="grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
      {Array.from({ length: count }, (_, i) => (
        <li key={i}>
          <div className="skeleton aspect-[4/3] rounded-card" />
          <div className="skeleton mt-3 h-4 w-2/3 rounded" />
          <div className="skeleton mt-2 h-3.5 w-1/2 rounded" />
        </li>
      ))}
    </ul>
  );
}
