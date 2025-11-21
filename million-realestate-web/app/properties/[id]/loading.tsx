export default function PropertyDetailLoading() {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="max-w-6xl mx-auto px-4 py-8">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="space-y-2">
            <div className="h-3 w-32 bg-slate-200 rounded-full animate-pulse" />
            <div className="h-7 w-64 bg-slate-200 rounded-full animate-pulse" />
            <div className="h-3 w-48 bg-slate-100 rounded-full animate-pulse" />
          </div>
          <div className="h-8 w-28 bg-slate-200 rounded-full animate-pulse" />
        </div>

        {/* Layout  */}
        <section className="grid gap-6 md:grid-cols-[3fr,2fr]">
          <div className="aspect-[4/3] rounded-3xl bg-slate-200 animate-pulse" />

          <div className="space-y-4">
            <div className="rounded-3xl bg-white border border-slate-200 p-5 space-y-3">
              <div className="h-3 w-24 bg-slate-100 rounded-full animate-pulse" />
              <div className="h-8 w-40 bg-slate-200 rounded-full animate-pulse" />
              <div className="h-3 w-32 bg-slate-100 rounded-full animate-pulse" />
            </div>

            <div className="grid grid-cols-2 gap-3">
              {Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="rounded-2xl bg-white border border-slate-200 p-3 space-y-2"
                >
                  <div className="h-3 w-20 bg-slate-100 rounded-full animate-pulse" />
                  <div className="h-4 w-24 bg-slate-200 rounded-full animate-pulse" />
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
