"use client";

type ErrorProps = {
  error: Error & { digest?: string };
  reset: () => void;
};

export default function GlobalError({ error, reset }: ErrorProps) {
  console.error(error);

  return (
    <main className="min-h-screen bg-slate-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl bg-white border border-red-100 shadow-sm p-6 space-y-4">
        <h1 className="text-lg font-semibold text-red-700">
          Something went wrong.
        </h1>
        <p className="text-sm text-slate-600">
          An unexpected error occurred while loading the page. You can try
          reloading the view.
        </p>
        {error.message && (
          <p className="text-xs text-slate-400">
            Details: : {error.message}
          </p>
        )}

        <div className="flex justify-end gap-2">
          <button
            onClick={() => reset()}
            className="px-4 py-2 text-xs rounded-full bg-slate-900 text-white hover:bg-slate-800"
          >
            Retry
          </button>
        </div>
      </div>
    </main>
  );
}
