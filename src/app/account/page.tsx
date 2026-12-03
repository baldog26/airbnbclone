import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { ListingGrid } from "@/components/listing-card";
import { ButtonLink } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { EmptyState } from "@/components/ui/empty-state";
import { Heading } from "@/components/ui/heading";
import type { Listing } from "@/types/database";

export const metadata: Metadata = { title: "Your account" };

export default async function AccountPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect("/login?next=/account");

  const [{ data: profile }, { data: favorites }] = await Promise.all([
    supabase.from("profiles").select("full_name").eq("id", user.id).maybeSingle(),
    supabase
      .from("favorites")
      .select("created_at, listings(*)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false }),
  ]);

  const saved = (favorites ?? []).map((f) => f.listings).filter((l): l is Listing => !!l);
  const name = profile?.full_name || user.email;

  return (
    <Container className="pb-24 pt-12">
      <Heading as="h1" size="title">
        Hello, {name}
      </Heading>
      <p className="mt-2 text-moss">Signed in as {user.email}</p>

      <section aria-labelledby="saved" className="mt-14">
        <Heading id="saved" size="heading" className="mb-8">
          Saved homes
        </Heading>
        {saved.length > 0 ? (
          <ListingGrid listings={saved} />
        ) : (
          <EmptyState
            title="You haven't saved any homes yet"
            action={
              <ButtonLink href="/listings" variant="secondary" size="sm">
                Browse homes
              </ButtonLink>
            }
          >
            Open a home and choose Save home to keep it here.
          </EmptyState>
        )}
      </section>
    </Container>
  );
}
