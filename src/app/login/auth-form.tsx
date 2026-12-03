"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import { signIn, signUp, type AuthState } from "@/app/auth/actions";
import { Alert } from "@/components/ui/alert";
import { Button } from "@/components/ui/button";
import { Field, Input } from "@/components/ui/field";
import { cn } from "@/lib/cn";

export type AuthMode = "signin" | "signup";

const MODES: { mode: AuthMode; label: string }[] = [
  { mode: "signin", label: "Log in" },
  { mode: "signup", label: "Create account" },
];

export function AuthForm({ next, linkError, initialMode }: { next: string; linkError: boolean; initialMode: AuthMode }) {
  const [mode, setMode] = useState<AuthMode>(initialMode);
  const [signInState, signInAction, signingIn] = useActionState<AuthState, FormData>(signIn, {});
  const [signUpState, signUpAction, signingUp] = useActionState<AuthState, FormData>(signUp, {});
  const state = mode === "signin" ? signInState : signUpState;
  const pending = signingIn || signingUp;
  const signingUpMode = mode === "signup";
  const formRef = useRef<HTMLFormElement>(null);

  // After a failed submit, move focus to the first field with a problem.
  useEffect(() => {
    if (state.fieldErrors) formRef.current?.querySelector<HTMLElement>("[aria-invalid=true]")?.focus();
  }, [state]);

  return (
    <div>
      {/* A two-way switch between the forms; aria-pressed says which one is showing. */}
      <div role="group" aria-label="Choose a form" className="grid grid-cols-2 rounded-full border border-fog bg-surface p-1">
        {MODES.map(({ mode: m, label }) => (
          <button
            key={m}
            type="button"
            aria-pressed={mode === m}
            onClick={() => setMode(m)}
            className={cn(
              "min-h-10 rounded-full text-ui font-semibold transition-colors",
              mode === m ? "bg-pine text-on-pine" : "text-moss hover:text-ink",
            )}
          >
            {label}
          </button>
        ))}
      </div>

      {linkError && !signingUpMode && !state.error && (
        <Alert tone="note" className="mt-6">
          That confirmation link has expired or was already used. Log in, or create your account again.
        </Alert>
      )}

      <form
        key={mode}
        ref={formRef}
        action={signingUpMode ? signUpAction : signInAction}
        aria-label={signingUpMode ? "Create account" : "Log in"}
        className="mt-6 space-y-5"
        noValidate
      >
        <input type="hidden" name="next" value={next} />
        {signingUpMode && (
          <Field label="Full name" error={state.fieldErrors?.full_name}>
            {(control) => (
              <Input {...control} name="full_name" autoComplete="name" defaultValue={state.values?.full_name} />
            )}
          </Field>
        )}
        <Field label="Email" error={state.fieldErrors?.email}>
          {(control) => (
            <Input
              {...control}
              name="email"
              type="email"
              autoComplete="email"
              required
              defaultValue={state.values?.email}
            />
          )}
        </Field>
        <Field
          label="Password"
          hint={signingUpMode ? "At least 8 characters." : undefined}
          error={state.fieldErrors?.password}
        >
          {(control) => (
            <Input
              {...control}
              name="password"
              type="password"
              required
              minLength={signingUpMode ? 8 : undefined}
              autoComplete={signingUpMode ? "new-password" : "current-password"}
            />
          )}
        </Field>

        {state.error && <Alert tone="danger">{state.error}</Alert>}
        {state.message && <Alert tone="success">{state.message}</Alert>}

        <Button type="submit" variant="primary" fullWidth loading={pending}>
          {signingUpMode ? "Create account" : "Log in"}
        </Button>
      </form>
    </div>
  );
}
