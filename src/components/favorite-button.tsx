"use client";

import { useOptimistic, useState, useTransition } from "react";
import { Heart } from "lucide-react";
import { toggleFavorite } from "@/app/auth/actions";
import { buttonStyles } from "@/components/ui/button";
import { cn } from "@/lib/cn";

export function FavoriteButton({ listingId, slug, saved }: { listingId: string; slug: string; saved: boolean }) {
  const [optimisticSaved, setOptimistic] = useOptimistic(saved);
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  return (
    <div className="flex flex-col items-end gap-1">
      <button
        type="button"
        aria-pressed={optimisticSaved}
        aria-busy={pending || undefined}
        disabled={pending}
        onClick={() =>
          startTransition(async () => {
            setFailed(false);
            setOptimistic(!optimisticSaved);
            try {
              await toggleFavorite(listingId, slug);
            } catch {
              setFailed(true);
            }
          })
        }
        className={buttonStyles({ variant: "outline", size: "sm" })}
      >
        <Heart
          size={18}
          aria-hidden
          className={cn("transition-colors", optimisticSaved ? "fill-marigold-deep text-marigold-deep" : "text-ink")}
        />
        {optimisticSaved ? "Saved" : "Save home"}
      </button>
      {failed && (
        <p role="alert" className="text-sm font-semibold text-danger">
          Couldn&apos;t save. Try again.
        </p>
      )}
    </div>
  );
}
