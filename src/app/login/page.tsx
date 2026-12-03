import type { Metadata } from "next";
import Image from "next/image";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { photo } from "@/lib/listings";
import { Container } from "@/components/ui/container";
import { Heading, Lead } from "@/components/ui/heading";
import { AuthForm } from "./auth-form";

export const metadata: Metadata = { title: "Log in" };

type Params = { next?: string; error?: string; mode?: string };

export default async function LoginPage({ searchParams }: { searchParams: Promise<Params> }) {
  const { next: nextParam, error, mode } = await searchParams;
  const next = nextParam?.startsWith("/") && !nextParam.startsWith("//") ? nextParam : "/account";

  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (user) redirect(next);

  return (
    <Container className="grid gap-12 py-12 md:grid-cols-2 md:py-20">
      <div className="max-w-md">
        <Heading as="h1" size="title">
          Log in to save homes
        </Heading>
        <Lead className="mt-4">Keep a shortlist of places for your next trip and come back to it on any device.</Lead>
        <div className="mt-10">
          <AuthForm next={next} linkError={error === "link"} initialMode={mode === "signup" ? "signup" : "signin"} />
        </div>
      </div>
      <div className="photo-frame relative hidden min-h-[520px] overflow-hidden rounded-panel md:block">
        <Image
          src={photo("https://images.unsplash.com/photo-1518780664697-55e3ad937233", 1400)}
          alt="A small red-roofed hut alone on a grassy hillside"
          fill
          sizes="50vw"
          className="object-cover"
        />
      </div>
    </Container>
  );
}
