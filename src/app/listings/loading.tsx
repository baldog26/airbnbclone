import { ListingGridSkeleton } from "@/components/listing-card";
import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="pb-24 pt-10" aria-busy="true">
      <p className="sr-only" role="status">
        Loading homes…
      </p>
      <div className="skeleton h-[72px] rounded-panel sm:rounded-full" />
      <div className="mt-6 flex gap-2">
        {Array.from({ length: 5 }, (_, i) => (
          <div key={i} className="skeleton h-10 w-24 rounded-full" />
        ))}
      </div>
      <div className="skeleton mb-8 mt-10 h-10 w-56 rounded" />
      <ListingGridSkeleton />
    </Container>
  );
}
