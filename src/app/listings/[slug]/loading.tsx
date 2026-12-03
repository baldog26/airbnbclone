import { Container } from "@/components/ui/container";

export default function Loading() {
  return (
    <Container className="pb-24 pt-8" aria-busy="true">
      <p className="sr-only" role="status">
        Loading this home…
      </p>
      <div className="skeleton h-4 w-32 rounded" />
      <div className="skeleton mt-6 h-12 w-3/4 max-w-xl rounded" />
      <div className="skeleton mt-3 h-5 w-64 rounded" />
      <div className="skeleton mt-8 aspect-[4/3] rounded-panel sm:aspect-auto sm:h-[420px] md:h-[520px]" />
      <div className="mt-12 grid gap-12 lg:grid-cols-[minmax(0,1fr)_380px]">
        <div className="space-y-3">
          <div className="skeleton h-6 w-2/3 rounded" />
          <div className="skeleton h-4 w-full rounded" />
          <div className="skeleton h-4 w-5/6 rounded" />
        </div>
        <div className="skeleton h-80 rounded-panel" />
      </div>
    </Container>
  );
}
