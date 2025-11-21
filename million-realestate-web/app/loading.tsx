import { PropertyCardSkeleton } from "@/components/ui/PropertyCardSkeleton";

export default function RootLoading() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header skeleton */}
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-6">
          <div className="space-y-2">
            <div className="h-3 w-40 bg-slate-200 rounded-full animate-pulse" />
            <div className="h-7 w-64 bg-slate-200 rounded-full animate-pulse" />
            <div className="h-3 w-80 bg-slate-200 rounded-full animate-pulse" />
          </div>
          <div className="h-3 w-32 bg-slate-200 rounded-full animate-pulse" />
        </div>

        {/* Cards skeleton */}
        <section className="grid gap-6 md:grid-cols-2">
          {Array.from({ length: 4 }).map((_, index) => (
            <PropertyCardSkeleton key={index} />
          ))}
        </section>

      </div>
    </main>
  );
}
