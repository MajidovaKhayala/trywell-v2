import { LoadingCard } from "@/components/shared/loading-card";

export default function Loading() {
  return (
    <main className="container-shell section-space">
      <div className="grid gap-6 lg:grid-cols-3">
        <LoadingCard />
        <LoadingCard />
        <LoadingCard />
      </div>
    </main>
  );
}
