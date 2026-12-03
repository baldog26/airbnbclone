import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Heading, Lead } from "@/components/ui/heading";

export default function NotFound() {
  return (
    <Container className="py-24">
      <Heading as="h1" size="title">
        This page isn&apos;t here
      </Heading>
      <Lead className="mt-4 max-w-[52ch]">
        The home may have been removed, or the link has a typo. Browse what&apos;s available instead.
      </Lead>
      <ButtonLink href="/listings" variant="secondary" className="mt-8">
        Browse homes
      </ButtonLink>
    </Container>
  );
}
