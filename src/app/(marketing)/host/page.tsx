import type { Metadata } from "next";
import Image from "next/image";
import { photo } from "@/lib/listings";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, Lead } from "@/components/ui/heading";

export const metadata: Metadata = { title: "List your home" };

const points = [
  { title: "You set the price", body: "Choose a nightly rate and change it whenever you like." },
  { title: "You choose who stays", body: "Every stay starts as a request. Nothing is booked until you say yes." },
  { title: "You keep your calendar", body: "Block the weeks you're home. Guests only see the nights you open." },
];

export default function HostPage() {
  return (
    <>
      <section className="surface-pine">
        <Container className="grid items-center gap-10 py-16 md:grid-cols-2 md:py-24">
          <div>
            <Heading as="h1" size="display">
              Rent out your home while you&apos;re away
            </Heading>
            <Lead tone="on-pine" className="mt-6">
              Cabins, cottages, villas and city flats. If guests can have the whole place, it belongs here.
            </Lead>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-panel">
            <Image
              src={photo("https://images.unsplash.com/photo-1475855581690-80accde3ae2b", 1400)}
              alt="A half-timbered house with a red tiled roof and a green lawn"
              fill
              priority
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          </div>
        </Container>
      </section>

      <Container as="section" aria-label="How hosting works" className="py-24">
        <ul className="grid gap-10 md:grid-cols-3">
          {points.map((p) => (
            <li key={p.title} className="border-t-2 border-pine pt-6">
              <Heading size="item">{p.title}</Heading>
              <p className="mt-2 text-moss">{p.body}</p>
            </li>
          ))}
        </ul>

        <div className="mt-20 rounded-panel bg-surface px-6 py-12 sm:px-12">
          <Heading size="heading" className="sm:text-3xl">
            Host sign-up opens soon
          </Heading>
          <p className="mt-3 max-w-[56ch] text-moss">
            We&apos;re adding homes by hand while the listing tools are built. Create an account now and you&apos;ll be
            able to add your home from it once hosting opens.
          </p>
          <ButtonLink href="/login?mode=signup" variant="primary" className="mt-8">
            Create an account
          </ButtonLink>
        </div>
      </Container>
    </>
  );
}
