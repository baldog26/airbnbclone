import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

/** A place with nothing in it yet: what's missing, and the action that fills it. */
export function EmptyState({
  title,
  children,
  action,
  className,
}: {
  title: string;
  children?: ReactNode;
  action?: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("rounded-panel border border-dashed border-line-strong bg-surface px-6 py-16 text-center", className)}>
      <p className="text-xl font-semibold">{title}</p>
      {children && <p className="mx-auto mt-2 max-w-md text-moss">{children}</p>}
      {action && <div className="mt-6 flex justify-center">{action}</div>}
    </div>
  );
}
