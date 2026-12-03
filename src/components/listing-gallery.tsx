import Image from "next/image";
import { photo } from "@/lib/listings";
import { cn } from "@/lib/cn";

/**
 * One set of photos, two layouts:
 * - phones: a swipeable row, one photo at a time (scroll-snap)
 * - sm and up: the lead photo large, with the next two stacked beside it
 *
 * Each photo is rendered once, so only the lead is preloaded whatever the screen size.
 * Photos past the third are hidden from sm up; they're lazy, so they aren't downloaded there.
 */
export function ListingGallery({ title, images }: { title: string; images: string[] }) {
  return (
    // Focusable so keyboard users can scroll the phone strip with the arrow keys.
    <ul
      aria-label={`Photos of ${title}`}
      tabIndex={0}
      className={cn(
        "-mx-4 mt-6 flex snap-x snap-mandatory gap-2 overflow-x-auto px-4",
        "sm:mx-0 sm:mt-8 sm:grid sm:h-[420px] sm:grid-cols-4 sm:grid-rows-2 sm:gap-3 sm:overflow-hidden sm:rounded-panel sm:px-0 md:h-[520px]",
      )}
    >
      {images.map((src, i) => {
        const lead = i === 0;
        return (
          <li
            key={src}
            className={cn(
              "photo-frame relative aspect-[4/3] w-[88%] shrink-0 snap-center overflow-hidden rounded-card bg-fog",
              "sm:aspect-auto sm:w-auto sm:rounded-none",
              lead && "sm:col-span-3 sm:row-span-2",
              i > 2 && "sm:hidden",
            )}
          >
            <Image
              src={photo(src, lead ? 1800 : 900)}
              alt={`${title}, photo ${i + 1} of ${images.length}`}
              fill
              priority={lead}
              sizes={lead ? "(min-width: 640px) 75vw, 88vw" : "(min-width: 640px) 25vw, 88vw"}
              className="object-cover"
            />
          </li>
        );
      })}
    </ul>
  );
}
