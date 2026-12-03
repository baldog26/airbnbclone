import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  Bath,
  BedDouble,
  Car,
  Coffee,
  DoorOpen,
  Flame,
  Laptop,
  Mountain,
  PawPrint,
  Snowflake,
  Trees,
  Users,
  UtensilsCrossed,
  Waves,
  WashingMachine,
  Wifi,
  type LucideIcon,
} from "lucide-react";
import { getFavoriteIds, getListing, photo, placeName } from "@/lib/listings";
import { createClient } from "@/lib/supabase/server";
import { FavoriteButton } from "@/components/favorite-button";
import { PriceCard } from "@/components/price-card";
import { ButtonLink, buttonStyles } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";
import { formatPrice, plural } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

const amenityIcon: [RegExp, LucideIcon][] = [
  [/wifi/i, Wifi],
  [/pool|lake|pond|boat|sea/i, Waves],
  [/kitchen/i, UtensilsCrossed],
  [/fire|stove/i, Flame],
  [/parking/i, Car],
  [/air conditioning/i, Snowflake],
  [/hot tub/i, Bath],
  [/washer/i, WashingMachine],
  [/workspace/i, Laptop],
  [/pets/i, PawPrint],
  [/garden|yard|porch|terrace/i, Trees],
  [/coffee/i, Coffee],
  [/ski|view/i, Mountain],
];
const iconFor = (a: string) => amenityIcon.find(([re]) => re.test(a))?.[1] ?? DoorOpen;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) return { title: "Home not found" };
  return {
    title: listing.title,
    description: listing.summary,
    openGraph: { images: [photo(listing.images[0], 1200)] },
  };
}

export default async function ListingPage({ params }: Props) {
  const { slug } = await params;
  const listing = await getListing(slug);
  if (!listing) notFound();

  const supabase = await createClient();
  const [
    {
      data: { user },
    },
    favoriteIds,
  ] = await Promise.all([supabase.auth.getUser(), getFavoriteIds()]);

  const [lead, ...rest] = listing.images;
  const facts = [
    { icon: Users, text: `Sleeps ${listing.guests}` },
    { icon: DoorOpen, text: plural(listing.bedrooms, "bedroom") },
    { icon: BedDouble, text: plural(listing.beds, "bed") },
    { icon: Bath, text: plural(Number(listing.baths), "bathroom") },
  ];

  return (
    <Container as="article" className="pb-32 pt-8 lg:pb-24">
      <Link href="/listings" className="inline-flex min-h-10 items-center text-ui font-semibold text-moss hover:text-ink hover:underline">
        Back to all homes
      </Link>

      <header className="mt-2 flex flex-wrap items-end justify-between gap-4">
        <div>
          <Heading as="h1" size="title">
            {listing.title}
          </Heading>
          <p className="mt-2 text-lg text-moss">{placeName(listing)}</p>
        </div>
        {user ? (
          <FavoriteButton listingId={listing.id} slug={listing.slug} saved={favoriteIds.has(listing.id)} />
        ) : (
          <ButtonLink
            href={`/login?next=${encodeURIComponent(`/listings/${listing.slug}`)}`}
            variant="outline"
            size="sm"
          >
            Log in to save
          </ButtonLink>
        )}
      </header>

      {/* Phones: swipe through every photo. */}
      {/* Focusable so keyboard users can scroll the strip with the arrow keys. */}
      <ul
        aria-label={`Photos of ${listing.title}`}
        tabIndex={0}
        className="-mx-4 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4 sm:hidden"
      >
        {listing.images.map((src, i) => (
          <li key={src} className="relative aspect-[4/3] w-[88%] shrink-0 snap-center overflow-hidden rounded-card bg-fog">
            <Image
              src={photo(src, 900)}
              alt={`${listing.title}, photo ${i + 1} of ${listing.images.length}`}
              fill
              priority={i === 0}
              sizes="88vw"
              className="object-cover"
            />
          </li>
        ))}
      </ul>

      <div className="mt-8 hidden gap-3 overflow-hidden rounded-panel sm:grid sm:h-[420px] sm:grid-cols-4 sm:grid-rows-2 md:h-[520px]">
        <div className="photo-frame relative col-span-3 row-span-2 overflow-hidden">
          <Image
            src={photo(lead, 1800)}
            alt={`${listing.title}, photo 1 of ${listing.images.length}`}
            fill
            priority
            sizes="75vw"
            className="object-cover"
          />
        </div>
        {rest.slice(0, 2).map((src, i) => (
          <div key={src} className="photo-frame relative overflow-hidden bg-fog">
            <Image
              src={photo(src, 800)}
              alt={`${listing.title}, photo ${i + 2} of ${listing.images.length}`}
              fill
              sizes="25vw"
              className="object-cover"
            />
          </div>
        ))}
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="min-w-0">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 border-b border-fog pb-8">
            {facts.map(({ icon: Icon, text }) => (
              <li key={text} className="flex items-center gap-2 font-semibold">
                <Icon size={20} aria-hidden className="text-pine" />
                {text}
              </li>
            ))}
          </ul>

          <section aria-label="About this home" className="border-b border-fog py-8">
            <p className="text-xl font-semibold leading-snug">{listing.summary}</p>
            <p className="mt-4 max-w-[68ch] text-lg leading-relaxed text-moss">{listing.description}</p>
          </section>

          <section aria-labelledby="amenities" className="border-b border-fog py-8">
            <Heading id="amenities" size="heading">
              What&apos;s in the home
            </Heading>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {listing.amenities.map((a) => {
                const Icon = iconFor(a);
                return (
                  <li key={a} className="flex items-center gap-3">
                    <Icon size={22} aria-hidden className="text-pine" />
                    {a}
                  </li>
                );
              })}
            </ul>
          </section>

          <section aria-labelledby="host" className="py-8">
            <Heading id="host" size="heading">
              Your host
            </Heading>
            <div className="mt-5 flex items-center gap-4">
              <span
                aria-hidden
                className="grid size-14 place-items-center rounded-full bg-pine text-xl font-extrabold text-on-pine"
              >
                {listing.host_name.charAt(0)}
              </span>
              <div>
                <p className="text-lg font-semibold">{listing.host_name}</p>
                <p className="text-moss">Hosts this home in {listing.city}</p>
              </div>
            </div>
          </section>
        </div>

        <aside id="book" aria-label="Price and dates" className="scroll-mt-6 lg:sticky lg:top-8 lg:self-start">
          <PriceCard price={listing.price_per_night} maxGuests={listing.guests} />
        </aside>
      </div>

      {/* Phones and tablets: keep the price in reach while reading. */}
      <div id="mobile-book-bar" className="fixed inset-x-0 bottom-0 z-30 border-t border-fog bg-paper py-3 shadow-bar lg:hidden">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-8">
          <p className="tnum">
            <span className="text-lg font-extrabold">{formatPrice(listing.price_per_night)}</span>{" "}
            <span className="text-moss">a night</span>
          </p>
          <a href="#book" className={buttonStyles({ variant: "primary" })}>
            Choose dates
          </a>
        </div>
      </div>
    </Container>
  );
}
