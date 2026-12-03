import { Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/cn";

type Props = { q?: string; guests?: string; type?: string; variant?: "hero" | "page" };

const GUEST_OPTIONS = [1, 2, 3, 4, 5, 6, 8, 10];

// A segment of the pill: a label above a borderless control, highlighted while focused.
const segment =
  "flex flex-col rounded-full px-5 py-2.5 transition-colors focus-within:bg-paper focus-within:ring-2 focus-within:ring-pine";

export function SearchBar({ q = "", guests = "", type, variant = "page" }: Props) {
  return (
    <form
      action="/listings"
      role="search"
      aria-label="Search homes"
      className={cn(
        "surface-raised grid gap-2 rounded-panel p-2 sm:grid-cols-[1fr_180px_auto] sm:rounded-full",
        variant === "hero" ? "shadow-float" : "border border-line-control",
      )}
    >
      {type && <input type="hidden" name="type" value={type} />}
      <label className={segment}>
        <span className="text-sm font-semibold">Where</span>
        <input
          name="q"
          type="search"
          defaultValue={q}
          placeholder="City, region or country"
          autoComplete="off"
          className="min-h-7 bg-transparent text-base text-ink placeholder:text-moss focus:outline-none [&::-webkit-search-cancel-button]:hidden"
        />
      </label>
      <label className={cn(segment, "sm:border-l sm:border-fog")}>
        <span className="text-sm font-semibold">Guests</span>
        <select name="guests" defaultValue={guests} className="min-h-7 bg-transparent text-base text-ink focus:outline-none">
          <option value="">Any number</option>
          {GUEST_OPTIONS.map((n) => (
            <option key={n} value={n}>
              {n}+ {n === 1 ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>
      <Button type="submit" variant="primary" size="lg">
        <Search size={18} aria-hidden strokeWidth={2.5} />
        Search homes
      </Button>
    </form>
  );
}
