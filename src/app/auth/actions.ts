"use server";

import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";

export type AuthField = "full_name" | "email" | "password";

export type AuthState = {
  /** A problem with the whole form (e.g. wrong email and password together). */
  error?: string;
  /** A problem with one field; shown on that field and read out with it. */
  fieldErrors?: Partial<Record<AuthField, string>>;
  message?: string;
  /** What was typed, so a failed submit doesn't clear the form. Never includes the password. */
  values?: { email?: string; full_name?: string };
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(email: string, password: string, minLength?: number) {
  const fieldErrors: AuthState["fieldErrors"] = {};
  if (!email) fieldErrors.email = "Enter your email address.";
  else if (!EMAIL_PATTERN.test(email)) fieldErrors.email = "Enter an email address like name@example.com.";
  if (!password) fieldErrors.password = "Enter a password.";
  else if (minLength && password.length < minLength) fieldErrors.password = `Use at least ${minLength} characters.`;
  return Object.keys(fieldErrors).length ? fieldErrors : undefined;
}

function safeNext(value: FormDataEntryValue | null) {
  const next = typeof value === "string" ? value : "";
  return next.startsWith("/") && !next.startsWith("//") ? next : "/account";
}

export async function signIn(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const values = { email };
  const fieldErrors = validate(email, password);
  if (fieldErrors) return { fieldErrors, values };

  const supabase = await createClient();
  const { error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) {
    if (error.message.toLowerCase().includes("email not confirmed")) {
      return { error: "Confirm your email first. Check your inbox for the link we sent.", values };
    }
    return { error: "That email and password don't match. Try again or create an account.", values };
  }

  revalidatePath("/", "layout");
  redirect(safeNext(formData.get("next")));
}

export async function signUp(_prev: AuthState, formData: FormData): Promise<AuthState> {
  const fullName = String(formData.get("full_name") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();
  const password = String(formData.get("password") ?? "");
  const values = { email, full_name: fullName };
  const fieldErrors = validate(email, password, 8);
  if (fieldErrors) return { fieldErrors, values };

  const origin = (await headers()).get("origin") ?? "";
  const next = safeNext(formData.get("next"));
  const supabase = await createClient();
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName || null },
      emailRedirectTo: `${origin}/auth/callback?next=${encodeURIComponent(next)}`,
    },
  });
  if (error) return { error: error.message, values };

  if (!data.session) {
    return { message: `Check ${email} for a link to confirm your account, then log in.` };
  }
  revalidatePath("/", "layout");
  redirect(next);
}

export async function signOut() {
  const supabase = await createClient();
  await supabase.auth.signOut();
  revalidatePath("/", "layout");
  redirect("/");
}

export async function toggleFavorite(listingId: string, slug: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) redirect(`/login?next=${encodeURIComponent(`/listings/${slug}`)}`);

  const { data: existing } = await supabase
    .from("favorites")
    .select("listing_id")
    .eq("user_id", user.id)
    .eq("listing_id", listingId)
    .maybeSingle();

  if (existing) {
    await supabase.from("favorites").delete().eq("user_id", user.id).eq("listing_id", listingId);
  } else {
    await supabase.from("favorites").insert({ user_id: user.id, listing_id: listingId });
  }
  revalidatePath(`/listings/${slug}`);
  revalidatePath("/account");
}
