"use client";

import { useEffect } from "react";
import { Button, ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, Lead } from "@/components/ui/heading";

// Shown when a page fails on the server, e.g. when the database can't be reached.
export default function ErrorPage({ error, reset }: { error: Error & { digest?: string }; reset: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Container className="py-24">
      {/* React hoists this into <head>: keep outage pages out of search results. */}
      <meta name="robots" content="noindex" />
      <Heading as="h1" size="title">
        We couldn&apos;t load this page
      </Heading>
      <Lead className="mt-4 max-w-[52ch]">
        Something went wrong on our side while loading it. This is usually brief, so try again in a moment.
      </Lead>
      <div className="mt-8 flex flex-wrap gap-3">
        <Button variant="secondary" onClick={reset}>
          Try again
        </Button>
        <ButtonLink href="/about" variant="outline">
          About us
        </ButtonLink>
      </div>
      {error.digest && <p className="mt-8 text-sm text-moss">Reference: {error.digest}</p>}
    </Container>
  );
}
