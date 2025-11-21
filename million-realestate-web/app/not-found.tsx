import Link from "next/link";

export default function NotFoundPage() {
  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-white border border-slate-200 shadow-sm p-6 space-y-4 text-center">
        <h1 className="text-2xl font-semibold text-slate-900">
          We couldn't find this property
        </h1>
        <p className="text-sm text-slate-600">
          The identifier may be invalid or the record may have been deleted.
          deleted
        </p>
        <Link
          href="/"
          className="inline-flex mt-2 px-4 py-2 text-xs rounded-full bg-slate-900 text-white hover:bg-slate-800"
        >
          ← Back
        </Link>
      </div>
    </main>
  );
}
