"use client";

import { useRouter, useSearchParams } from "next/navigation";

type PaginationProps = {
  hasNextPage: boolean;
};

export function Pagination({ hasNextPage }: PaginationProps) {
  const router = useRouter();
  const searchParams = useSearchParams();

  const currentPage = Number(searchParams.get("page") ?? "1");

  function goToPage(page: number) {
    const params = new URLSearchParams(searchParams.toString());

    if (page <= 1) {
      params.delete("page");
    } else {
      params.set("page", String(page));
    }

    router.push(`/?${params.toString()}`);
  }

  const canGoPrev = currentPage > 1;

  return (
    <div className="flex justify-end  items-center gap-2 mt-6">
      <button
        disabled={!canGoPrev}
        onClick={() => goToPage(currentPage - 1)}
        className="px-3 py-2 rounded-full text-xs  text-slate-600 border border-slate-200"
      >
        Previous
      </button>

      <span className="text-xs text-slate-600">Page {currentPage}</span>

      <button
        disabled={!hasNextPage}
        onClick={() => goToPage(currentPage + 1)}
        className="px-3 py-2 rounded-full text-xs  text-slate-600 border border-slate-200"
      >
        Next
      </button>
    </div>
  );
}
