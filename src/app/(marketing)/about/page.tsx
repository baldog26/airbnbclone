import type { Metadata } from "next";
import { site } from "@/config/site";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading } from "@/components/ui/heading";

export const metadata: Metadata = { title: "About" };

export default function AboutPage() {
  return (
    <Container className="py-16 md:py-24">
      <div className="max-w-[68ch]">
        <Heading as="h1" size="display">
          A place to rent whole homes, nothing shared
        </Heading>
        <div className="mt-10 space-y-6 text-lg leading-relaxed text-moss">
          <p>
            {site.name} lists homes that guests get to themselves: a cabin with its own stove, a farmhouse with a long
            kitchen table, a flat with the morning light. No rooms in someone else&apos;s house, no shared bathrooms.
          </p>
          <p>
            Every listing shows the full nightly price, how many people it sleeps, and what&apos;s in the home, so you
            can compare places without opening a dozen tabs.
          </p>
          <p>
            We&apos;re starting small, with a short list of homes in a handful of countries. More will follow as hosts
            join.
          </p>
        </div>
        <ButtonLink href="/listings" variant="secondary" className="mt-10">
          Browse homes
        </ButtonLink>
      </div>
    </Container>
  );
}
