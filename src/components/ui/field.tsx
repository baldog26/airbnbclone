import { useId, type ComponentProps, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** Shared look for text inputs and selects. */
export const controlStyles =
  "mt-1.5 block w-full min-h-12 rounded-lg border border-line-control bg-surface px-3.5 text-base text-ink " +
  "placeholder:text-moss transition-colors hover:border-ink " +
  "focus:border-pine focus:outline-none focus:ring-2 focus:ring-pine/20 " +
  "aria-invalid:border-danger aria-invalid:ring-danger/15 disabled:opacity-60";

type FieldProps = {
  label: string;
  hint?: string;
  error?: string;
  className?: string;
  children: (control: { id: string; "aria-describedby"?: string; "aria-invalid"?: true }) => ReactNode;
};

/**
 * Label, control, hint and error wired together: the control gets an id the label points
 * at, and its hint or error is read out with it.
 */
export function Field({ label, hint, error, className, children }: FieldProps) {
  const id = useId();
  // The hint gives way to the error, so only point at the one that is on screen.
  const hintId = hint && !error ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

  return (
    <div className={className}>
      <label htmlFor={id} className="block text-ui font-semibold">
        {label}
      </label>
      {children({ id, "aria-describedby": describedBy, "aria-invalid": error ? true : undefined })}
      {hint && !error && (
        <p id={hintId} className="mt-1.5 text-sm text-moss">
          {hint}
        </p>
      )}
      {error && (
        <p id={errorId} className="mt-1.5 text-sm font-semibold text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlStyles, className)} {...props} />;
}

export function Select({ className, ...props }: ComponentProps<"select">) {
  return <select className={cn(controlStyles, "pr-8", className)} {...props} />;
}
